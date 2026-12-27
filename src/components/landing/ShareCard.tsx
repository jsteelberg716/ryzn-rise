/** The picture RYZN makes after a workout. */
const ShareCard = () => (
  <section className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 py-20 lg:grid-cols-[1fr_auto] lg:gap-24 lg:py-28">
    <div>
      <h2 className="h-section max-w-[16ch]">Finish a workout, get a card to share.</h2>
      <p className="lede mt-5 max-w-[34rem]">
        It shows your time, weight lifted, exercises, sets and the muscles you trained. Send it to a
        friend or put it in your story.
      </p>
    </div>
    <img
      src="/share-card.webp"
      alt="A RYZN workout card: 1 hour 8 minutes, 20.1 thousand pounds, 10 exercises, 33 sets, with shoulders and arms brightest on the body"
      width={810}
      height={1080}
      loading="lazy"
      decoding="async"
      className="mx-auto w-full max-w-[340px] rounded-[28px] lg:mr-10"
    />
  </section>
);

export default ShareCard;
