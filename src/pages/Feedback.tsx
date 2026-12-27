import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mic, Square } from 'lucide-react';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import { usePageTitle } from '@/lib/usePageTitle';

// Seven short questions and a text box. "How often" shows only to people who use
// the app, "what made it hard" only to people who do not. The microphone uses
// the browser's own speech recognition; /api/grammar then fixes punctuation.
// Answers go to /api/feedback. Keep the option values in step with that file.

type FieldKey =
  | 'using_app' | 'frequency' | 'food_logging' | 'lift_tracking'
  | 'favorite_feature' | 'would_recommend' | 'friction' | 'open_feedback';

interface FormState {
  using_app: string;
  frequency: string;
  food_logging: string;
  lift_tracking: string;
  favorite_feature: string;
  would_recommend: string;
  friction: string;
  open_feedback: string;
}

const EMPTY: FormState = {
  using_app: '', frequency: '', food_logging: '', lift_tracking: '',
  favorite_feature: '', would_recommend: '', friction: '', open_feedback: '',
};

// Option lists per question. Order matches the prototype.
const OPTIONS: Record<Exclude<FieldKey, 'open_feedback'>, Array<{ value: string; label: string }>> = {
  using_app: [
    { value: 'yes_regularly', label: 'Yes, regularly' },
    { value: 'yes_sometimes', label: 'Yes, sometimes' },
    { value: 'tried_once',    label: 'I tried it once or twice' },
    { value: 'not_yet',       label: 'Not yet' },
  ],
  frequency: [
    { value: 'daily',     label: 'Every day' },
    { value: 'few_week',  label: 'A few times a week' },
    { value: 'once_week', label: 'About once a week' },
    { value: 'rarely',    label: 'Rarely' },
  ],
  food_logging: [
    { value: 'yes_consistently', label: 'Yes, most days' },
    { value: 'yes_sometimes',    label: 'Sometimes' },
    { value: 'tried_stopped',    label: 'I tried but stopped' },
    { value: 'never',            label: 'Never have' },
  ],
  lift_tracking: [
    { value: 'yes_every',  label: 'Yes, every workout' },
    { value: 'sometimes',  label: 'Sometimes' },
    { value: 'tried_once', label: 'Tried it once or twice' },
    { value: 'never',      label: 'Never have' },
  ],
  favorite_feature: [
    { value: 'calorie_engine',    label: 'Counting calories' },
    { value: 'workout_tracking',  label: 'Tracking workouts' },
    { value: 'food_logging',      label: 'Logging food' },
    { value: 'apple_watch',       label: 'Apple Watch' },
    { value: 'nfc',               label: 'RYZN Tags on machines' },
    { value: 'design',            label: 'How it looks and feels' },
    { value: 'nothing_yet',       label: 'Nothing yet' },
  ],
  would_recommend: [
    { value: 'definitely', label: 'Yes, I already have' },
    { value: 'probably',   label: 'Probably' },
    { value: 'maybe',      label: 'Maybe' },
    { value: 'not_yet',    label: 'Not yet' },
    { value: 'no',         label: 'No' },
  ],
  friction: [
    { value: 'forget',           label: 'I forget to open it' },
    { value: 'confusing',        label: 'It is confusing' },
    { value: 'too_much_input',   label: 'Logging takes too long' },
    { value: 'missing_features', label: 'Something I need is missing' },
    { value: 'bugs',             label: 'Bugs or crashes' },
    { value: 'other_app',        label: 'I use a different app' },
    { value: 'not_my_priority',  label: 'Tracking is not important to me' },
  ],
};

// Web Speech API types live in lib.dom but TS strict configs sometimes
// miss the constructor. Re-declare just what we use.
type SpeechResult = { transcript: string; isFinal?: boolean };
interface SpeechRecLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onstart: ((e: unknown) => void) | null;
  onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<SpeechResult> & { isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: ((e: unknown) => void) | null;
}

function getSpeechCtor(): null | (new () => SpeechRecLike) {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecLike;
    webkitSpeechRecognition?: new () => SpeechRecLike;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

const Feedback = () => {
  usePageTitle('Feedback');
  const [form, setForm] = useState<FormState>(EMPTY);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  // Voice input state
  const [isRecording, setIsRecording] = useState(false);
  const [micStatus, setMicStatus] = useState<'idle' | 'listening' | 'processing' | 'done' | 'error'>('idle');
  const [micStatusText, setMicStatusText] = useState('Tap to speak');
  const speechCtor = useMemo(() => getSpeechCtor(), []);
  const recognitionRef = useRef<SpeechRecLike | null>(null);
  const sessionStartRef = useRef<string>('');
  const finalTranscriptRef = useRef<string>('');
  const statusTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const usesApp = form.using_app === 'yes_regularly' || form.using_app === 'yes_sometimes';

  // ── Conditional field clearing ──────────────────────────────────
  // Wipe the hidden branch's value whenever using_app flips so a
  // user toggling between answers doesn't leave stale data in the
  // hidden field that then gets submitted.
  useEffect(() => {
    if (!form.using_app) return;
    setForm((prev) => ({
      ...prev,
      frequency: usesApp ? prev.frequency : '',
      friction:  usesApp ? '' : prev.friction,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.using_app]);

  // ── Speech recognition setup ─────────────────────────────────────
  useEffect(() => {
    if (!speechCtor) return;
    const r = new speechCtor();
    r.continuous = true;
    r.interimResults = true;
    r.lang = 'en-US';

    r.onstart = () => {
      setIsRecording(true);
      setMicStatus('listening');
      setMicStatusText('Listening');
      sessionStartRef.current = form.open_feedback.trim();
      finalTranscriptRef.current = '';
    };

    r.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        const transcript = res[0]?.transcript ?? '';
        if (res.isFinal) {
          finalTranscriptRef.current += transcript + ' ';
        } else {
          interim += transcript;
        }
      }
      const combined =
        (sessionStartRef.current ? sessionStartRef.current + ' ' : '') +
        finalTranscriptRef.current +
        interim;
      setForm((prev) => ({ ...prev, open_feedback: combined }));
    };

    r.onerror = (event) => {
      setIsRecording(false);
      setMicStatus('error');
      if (event.error === 'no-speech') setMicStatusText('We did not hear anything.');
      else if (event.error === 'not-allowed' || event.error === 'service-not-allowed')
        setMicStatusText('The microphone is blocked in your browser.');
      else setMicStatusText('The microphone did not work.');
      scheduleStatusReset();
    };

    r.onend = async () => {
      setIsRecording(false);
      const raw = (
        (sessionStartRef.current ? sessionStartRef.current + ' ' : '') +
        finalTranscriptRef.current
      ).trim();
      // Nothing new captured? Just reset.
      if (!raw || raw === sessionStartRef.current) {
        setMicStatus('idle');
        setMicStatusText('Tap to speak');
        return;
      }
      // Run grammar cleanup. On failure, keep the raw transcript.
      setMicStatus('processing');
      setMicStatusText('Fixing punctuation');
      try {
        const resp = await fetch('/api/grammar', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ text: raw }),
        });
        if (!resp.ok) throw new Error('Grammar failed: ' + resp.status);
        const data = (await resp.json()) as { text?: string };
        if (!data.text) throw new Error('Empty grammar response');
        setForm((prev) => ({ ...prev, open_feedback: data.text! }));
        setMicStatus('done');
        setMicStatusText('Added. Tap to say more.');
      } catch (err) {
        console.error('[feedback] grammar cleanup failed', err);
        // Keep the user's raw transcript exactly as captured — never
        // wipe content on failure.
        setMicStatus('error');
        setMicStatusText('Added as you said it.');
      }
      scheduleStatusReset();
    };

    recognitionRef.current = r;
    return () => {
      try { r.stop(); } catch {/* ignore */}
      recognitionRef.current = null;
      if (statusTimeoutRef.current) clearTimeout(statusTimeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speechCtor]);

  const scheduleStatusReset = () => {
    if (statusTimeoutRef.current) clearTimeout(statusTimeoutRef.current);
    statusTimeoutRef.current = setTimeout(() => {
      setMicStatus('idle');
      setMicStatusText('Tap to speak');
    }, 2500);
  };

  const toggleMic = () => {
    if (!recognitionRef.current) return;
    if (isRecording) {
      try { recognitionRef.current.stop(); } catch {/* ignore */}
    } else {
      try { recognitionRef.current.start(); } catch {/* ignore */}
    }
  };

  // ── Submit ──────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Required fields
    const requiredKeys: Exclude<FieldKey, 'frequency' | 'friction' | 'open_feedback'>[] = [
      'using_app', 'food_logging', 'lift_tracking', 'favorite_feature', 'would_recommend',
    ];
    for (const k of requiredKeys) {
      if (!form[k]) {
        document.querySelector<HTMLInputElement>(`input[name="${k}"]`)?.focus();
        setErrorMsg('Please answer every question above. The last box is optional.');
        return;
      }
    }
    if (usesApp && !form.frequency) {
      setErrorMsg('Please say how often you open the app.');
      return;
    }
    if (!usesApp && !form.friction) {
      setErrorMsg('Please say what made it hard to use.');
      return;
    }

    setSubmitting(true);
    try {
      const resp = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          using_app:        form.using_app,
          frequency:        usesApp ? form.frequency : null,
          food_logging:     form.food_logging,
          lift_tracking:    form.lift_tracking,
          favorite_feature: form.favorite_feature,
          would_recommend:  form.would_recommend,
          friction:         usesApp ? null : form.friction,
          open_feedback:    form.open_feedback.trim() || null,
        }),
      });
      if (!resp.ok) {
        const err = await resp.json().catch(() => ({ error: 'Save failed' }));
        throw new Error(err.error ?? 'Save failed');
      }
      setSubmitted(true);
      window.scrollTo(0, 0);
    } catch (err) {
      console.error('[feedback] submit failed', err);
      setErrorMsg('Your answers were not saved. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // ── Render ──────────────────────────────────────────────────────
  const set = (field: FieldKey) => (v: string) => setForm((p) => ({ ...p, [field]: v }));

  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto min-h-[80vh] max-w-2xl px-6 pb-16 pt-28">
        {submitted ? (
          <div role="status">
            <h1 className="h-section">Thank you.</h1>
            <p className="lede mt-4">Your answers are saved. We read every one.</p>
            <Link to="/" className="btn btn-blue mt-8">
              Back to the home page
            </Link>
          </div>
        ) : (
          <>
            <h1 className="h-section">Help us make RYZN better</h1>
            <p className="lede mt-4">It takes about two minutes. Tell us what is good and what is not.</p>

            <form onSubmit={handleSubmit} noValidate className="mt-10">
              <Question text="Do you use the app?" field="using_app" value={form.using_app} onChange={set('using_app')} />
              {usesApp && (
                <Question text="How often do you open it?" field="frequency" value={form.frequency} onChange={set('frequency')} />
              )}
              <Question text="Do you log your food?" field="food_logging" value={form.food_logging} onChange={set('food_logging')} />
              <Question text="Do you track your workouts with it?" field="lift_tracking" value={form.lift_tracking} onChange={set('lift_tracking')} />
              <Question text="What helps you most?" field="favorite_feature" value={form.favorite_feature} onChange={set('favorite_feature')} />
              <Question text="Would you recommend RYZN to a friend?" field="would_recommend" value={form.would_recommend} onChange={set('would_recommend')} />
              {form.using_app && !usesApp && (
                <Question text="What made it hard to use? Pick the biggest one." field="friction" value={form.friction} onChange={set('friction')} />
              )}

              <div className="border-t py-8">
                <label htmlFor="open_feedback" className="font-display text-xl font-semibold">
                  Anything else?
                </label>
                <p id="open-hint" className="mt-1 text-muted-foreground">
                  A bug, a wish, whatever is on your mind. This one is optional.
                </p>
                <textarea
                  id="open_feedback"
                  name="open_feedback"
                  aria-describedby="open-hint"
                  rows={5}
                  maxLength={5000}
                  value={form.open_feedback}
                  onChange={(e) => set('open_feedback')(e.target.value)}
                  className="field mt-4 min-h-[140px] resize-y"
                />
                {speechCtor && (
                  <div className="mt-3 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={toggleMic}
                      disabled={micStatus === 'processing'}
                      aria-label={isRecording ? 'Stop recording' : 'Speak instead of typing'}
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full transition-colors ${
                        isRecording ? 'bg-primary text-white' : 'bg-secondary hover:bg-muted'
                      }`}
                    >
                      {isRecording ? <Square size={16} fill="currentColor" aria-hidden /> : <Mic size={20} aria-hidden />}
                    </button>
                    <p role="status" className="text-muted-foreground">
                      {micStatusText}
                    </p>
                  </div>
                )}
              </div>

              <div className="border-t pt-8">
                {errorMsg && (
                  <p role="alert" className="mb-4 text-[#FF8A84]">
                    {errorMsg}
                  </p>
                )}
                <button type="submit" className="btn btn-blue" disabled={submitting}>
                  {submitting ? 'Sending' : 'Send feedback'}
                </button>
              </div>
            </form>
          </>
        )}
      </main>
      <Footer />
    </>
  );
};

interface QuestionProps {
  text: string;
  field: Exclude<FieldKey, 'open_feedback'>;
  value: string;
  onChange: (v: string) => void;
}

const Question = ({ text, field, value, onChange }: QuestionProps) => (
  <fieldset className="border-t py-8">
    <legend className="float-left mb-4 w-full font-display text-xl font-semibold">{text}</legend>
    <div className="clear-both flex flex-wrap gap-2.5">
      {OPTIONS[field].map((o) => (
        <label
          key={o.value}
          className="flex min-h-[46px] cursor-pointer items-center rounded-full bg-secondary px-5 text-[0.9375rem] font-medium transition-colors hover:bg-muted has-[:checked]:bg-primary has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-white"
        >
          <input
            type="radio"
            name={field}
            value={o.value}
            checked={value === o.value}
            onChange={() => onChange(o.value)}
            className="sr-only"
          />
          {o.label}
        </label>
      ))}
    </div>
  </fieldset>
);

export default Feedback;
