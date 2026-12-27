import { Link } from 'react-router-dom';
import RyznWordLogo from '@/components/RyznWordLogo';
import { APP_STORE_URL, MIN_IOS, SUPPORT_EMAIL } from '@/lib/site';

const link = 'inline-block py-1.5 text-muted-foreground transition-colors hover:text-foreground';

const Footer = () => (
  <footer className="mx-auto w-full max-w-[1200px] px-6 pb-24 pt-8 md:pb-16 md:pt-16">
    <div className="flex flex-col gap-6 border-t pt-8 md:pt-10 md:flex-row md:justify-between">
      <div>
        <RyznWordLogo height={24} />
        <p className="mt-4 text-[0.9375rem] text-muted-foreground">
          For iPhone and Apple Watch. Needs {MIN_IOS} or later.
        </p>
        <p className="mt-1 text-[0.9375rem] text-muted-foreground">© 2026 RYZN</p>
        <p className="mt-1 text-[0.8125rem] text-muted-foreground">
          iPhone 3D model by{' '}
          <a href="https://sketchfab.com/Polyman_3D" className="hover:text-foreground">polyman</a>,{' '}
          <a href="https://creativecommons.org/licenses/by/4.0/" className="hover:text-foreground">CC BY 4.0</a>, simplified
        </p>
      </div>
      <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 text-[0.9375rem]">
        <ul>
          <li><a href={APP_STORE_URL} className={link}>App Store</a></li>
          <li><Link to="/exercises" className={link}>Exercises</Link></li>
          <li><Link to="/validation" className={link}>How calories work</Link></li>
        </ul>
        <ul>
          <li><Link to="/privacy" className={link}>Privacy</Link></li>
          <li><Link to="/feedback" className={link}>Feedback</Link></li>
          <li><a href={`mailto:${SUPPORT_EMAIL}`} className={link}>Email us</a></li>
        </ul>
      </nav>
    </div>
  </footer>
);

export default Footer;
