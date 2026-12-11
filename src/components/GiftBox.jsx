
import giftBoxImage from "../icon/box_12903196.png";

export default function GiftBox({ onOpen }) {
  return (
    <section className="scene gift-scene">
      <div className="inner">
        <div className="eyebrow">
          ✦ a little surprise, just for you ✦
        </div>

        <h1>
          มีของขวัญ
          <br />
          <span>อยากส่งให้เธอ</span>
        </h1>

        <p className="lead">
          ถึงแม้เราจะไม่ได้อยู่ข้าง ๆ กันในคืนข้ามปี
          <br />
          แต่อยากส่งช่วงเวลาพิเศษเล็ก ๆ ไปหาเธอนะ
        </p>

        <button
          className="gift-wrap"
          onClick={onOpen}
          aria-label="เปิดกล่องของขวัญ"
        >
          <img
            className="gift-image"
            src={giftBoxImage}
            alt="กล่องของขวัญ"
          />
        </button>

        <button className="primary" onClick={onOpen}>
          กดเปิดของขวัญ ♡
        </button>

        <div className="note">
          แตะกล่องของขวัญหรือปุ่มด้านบนได้เลย
        </div>
      </div>
    </section>
  );
}
