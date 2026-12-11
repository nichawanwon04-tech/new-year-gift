
export default function Countdown({ number }) {
  return (
    <section className="scene countdown-scene">
      <div className="inner">
        <div className="eyebrow">✦ make a wish ✦</div>
        <div className="count" key={number}>
          {number}
        </div>
        <div className="count-label">
          A NEW YEAR IS WAITING FOR YOU
        </div>
      </div>
    </section>
  );
}
