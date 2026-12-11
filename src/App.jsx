
import { useEffect, useState } from "react";
import GiftBox from "./components/GiftBox";
import Countdown from "./components/Countdown";
import Fireworks from "./components/Fireworks";
import "./App.css";

const message = `ถึงแม้ปีนี้เราจะไม่ได้อยู่ข้าง ๆ กัน
ในช่วงเวลาที่กำลังเริ่มต้นปีใหม่

แต่อยากให้รู้ว่า...
มีคนคนหนึ่งกำลังคิดถึงเธอ
และส่งความสุขไปหาเธอจากตรงนี้

ขอให้ปีใหม่นี้ใจดีกับเธอมาก ๆ
ขอให้มีรอยยิ้มในทุกวัน
ได้ทำสิ่งที่ตั้งใจ และเจอแต่เรื่องดี ๆ

ไม่ว่าจะอยู่ไกลกันแค่ไหน
เราก็ยังเป็นกำลังใจให้เธอเสมอนะ`;

export default function App() {
  const [stage, setStage] = useState("gift");
  const [number, setNumber] = useState(3);
  const [typed, setTyped] = useState("");
  const [finished, setFinished] = useState(false);
  const [stars] = useState(() =>
    Array.from({ length: 125 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 4,
      opacity: Math.random() * 0.8
    }))
  );

  function openGift() {
    if (stage !== "gift") return;
    setStage("countdown");
    setNumber(3);
  }

  useEffect(() => {
    if (stage !== "countdown") return;

    const timer = setInterval(() => {
      setNumber(current => {
        if (current <= 1) {
          clearInterval(timer);
          setStage("celebration");
          return 1;
        }
        return current - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [stage]);

  useEffect(() => {
    if (stage !== "celebration") return;

    let index = 0;
    setTyped("");
    setFinished(false);

    const timer = setInterval(() => {
      index++;
      setTyped(message.slice(0, index));

      if (index >= message.length) {
        clearInterval(timer);
        setFinished(true);
      }
    }, 45);

    return () => clearInterval(timer);
  }, [stage]);

  function replayMessage() {
    setTyped("");
    setFinished(false);

    let index = 0;
    const timer = setInterval(() => {
      index++;
      setTyped(message.slice(0, index));

      if (index >= message.length) {
        clearInterval(timer);
        setFinished(true);
      }
    }, 45);
  }

  useEffect(() => {
    const timer = setInterval(() => {
      const heart = document.createElement("span");
      heart.className = "heart";
      heart.textContent = ["♡", "♥", "✦", "✧"][
        Math.floor(Math.random() * 4)
      ];
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = 12 + Math.random() * 20 + "px";

      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 5100);
    }, 1200);

    return () => clearInterval(timer);
  }, []);

  return (
    <main>
      <div className="sky">
        {stars.map(star => (
          <i
            key={star.id}
            className="star"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              animationDelay: `${star.delay}s`,
              opacity: star.opacity
            }}
          />
        ))}
      </div>

      <div className="glow" />
      <div className="glow two" />

      {stage === "gift" && <GiftBox onOpen={openGift} />}

      {stage === "countdown" && (
        <Countdown number={number} />
      )}

      {stage === "celebration" && (
        <section className="celebration">
          <Fireworks />

          <div className="message-wrap">
            <div className="eyebrow">
              ✦ a new chapter begins ✦
            </div>

            <h1>
              HAPPY NEW
              <br />
              <span>YEAR 2027</span>
            </h1>

            <div className="typed-message">
              {typed}
            </div>

            <div className={`signature ${finished ? "show" : ""}`}>
              คิดถึงนะ ♡
            </div>

            <button
              className={`primary again ${finished ? "show" : ""}`}
              onClick={replayMessage}
            >
              ดูข้อความอีกครั้ง ♡
            </button>

            <div className="scroll-hint">
              เลื่อนลงเพื่ออ่านข้อความให้จบนะ ♡
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
