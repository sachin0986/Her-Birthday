import { useState, useRef, useEffect, useCallback } from "react";
import "./App.css";

/* ✏️ EDIT HERE: her name, and each section's title, text and photo.
   For a photo: put the image in /src/assets, import it, and set img to it
   (or use a URL). Leave img as "" to show the emoji instead. */
const NAME = "Rashi ❣️";
const SECTIONS = [
  {
    title: "Where it began",
    color: "#f6b8c8",
    img: "https://res.cloudinary.com/ee9ltade/image/upload/v1796645003/first.jpg",
    text: "The first time my camera captured your smile, it fell a little in love. Now it can’t help coming back for more. And in that cozy white sweater, you look so effortlessly adorable like you’ve made every photo a favorite.",
  },
 {
    title: "Little Kid",
    emoji: "🎁",
    color: "#d9c3ee",
    img: "https://res.cloudinary.com/ee9ltade/image/upload/v1796645003/kidd.jpg",
    text: "There’s a little kid in you that I adore, the way you talk, the faces you make, and how easily you get irritated. Even as you grow, I can still see that younger you, and I hope you never feel you have to hide that part of yourself. I’ll always want to protect that softness and make sure it feels safe, cared for, and loved.",
  },
  {
    title: "Our first Date",
    emoji: "🌅",
    color: "#f7d28a",
    img: "https://res.cloudinary.com/ee9ltade/image/upload/v1796645016/date.jpg",
    text: "I can still picture how lovely you looked on our first date. Your cheeks turned pink when I gave you your first gift, and I could see in your eyes how much you loved it. The moment you hid your face behind it, I captured a photo, and it’s still one of my favorites because it holds such a lovely memory of us,  I’ve never been a fan of traffic, but that day changed my mind. Sitting at red lights didn’t feel like a waste of time when I was with you. It made me realize that even traffic can feel sweet when you’re beside the right person.",
  },
  {
    title: "Her smile",
    emoji: "😊",
    color: "#a9dccd",
    img: "https://res.cloudinary.com/ee9ltade/image/upload/v1796645013/2.jpg",
    text: "Every time I see you, your smile is the first thing I notice. It comes so naturally, and when you laugh, it feels like the whole room gets a little brighter. Your smile has this lovely way of making ordinary moments feel special, and I can’t help smiling right along with you.",
  },
   {
    title: "The True You",
    emoji: "🎁",
    color: "#d9c3ee",
    img: "https://res.cloudinary.com/ee9ltade/image/upload/v1796645003/chai.jpg",
    text: "The true you is wonderfully old school in the way you care for everyone around you. You give so much of yourself that you sometimes forget to save a little care for your own heart, too. You deserve the same kindness and attention you so freely give to others, You love your chai, carry dreams bigger than you sometimes let on, and have so much potential within you. I hope you always believe in what you can do, because with your determination and the person you are, those dreams feel closer than you think. ",
  },
  {
    title: "Little things",
    emoji: "🧸",
    color: "#b7d3f0",
    img: "https://res.cloudinary.com/ee9ltade/image/upload/v1796645016/little.png",
    text: "You do so many little things that you probably think I don’t notice, but I do. I notice the thoughtful gestures, the small ways you show you care, and all the tiny details that make you who you are. Maybe I don’t always say it in the moment, but I see them, and they mean more to me than you know. It’s those little things, often quiet and unnoticed by everyone else, that make me appreciate you even more.",
  },
  {
    title: "First Trip",
    emoji: "🎁",
    color: "#d9c3ee",
    img: "https://res.cloudinary.com/ee9ltade/image/upload/v1796645022/trip.jpg",
    text: "On our first trip, I got to see a side of you that made me smile so much. You were excited about everything, letting yourself enjoy each moment and be completely free. I loved watching you dance without a care in the world, laugh, and have fun. Seeing you so happy and full of life made the trip even more special, and gave me memories I’ll always keep close.",
  },
  {
    title: "My wish for you",
    emoji: "🎁",
    color: "#d9c3ee",
    img: "https://res.cloudinary.com/ee9ltade/image/upload/v1796649072/gift.jpg",
    text: "My wish for you is that 2027 brings you closer to every dream you’ve been working so hard for, and maybe even brings you your first car! I hope you make your parents’ dreams come true while chasing the dreams that are yours, too. I know some days have been difficult, and I meant it when I promised you wouldn’t have to face every struggle alone; I’ll be right beside you, cheering you on and reminding you how much you’re capable of. Most of all, I hope your beautiful smile never changes. Every time you smile, I find myself smiling too, wanting to capture that moment and keep it close. You deserve a year full of reasons to laugh, dreams coming true, and all the love and happiness you bring to everyone around you. Happy birthday, my favorite person. ❤️",
  },

];
const COLORS = ["#e0607e", "#f2b84b", "#8fd3c0", "#9cc7ee", "#c9a7e8"];

function Cake({ size }) {
  return (
    <svg
      width={size}
      height={size * 1.15}
      viewBox="0 0 60 70"
      aria-hidden="true"
    >
      <rect x="28" y="8" width="4" height="14" rx="2" fill="#9cc7ee" />
      <ellipse cx="30" cy="6" rx="4" ry="6" fill="#f2b84b" />
      <rect x="12" y="22" width="36" height="16" rx="5" fill="#fff1c9" />
      <path
        d="M12 30c4 5 7-3 12 2s8-4 12 1 8-3 12 1V27a5 5 0 0 0-5-5H17a5 5 0 0 0-5 5z"
        fill="#e0607e"
      />
      <rect x="5" y="38" width="50" height="20" rx="6" fill="#f6b8c8" />
      <path d="M5 47c6 5 9-3 15 2s10-4 15 1 10-3 15 1v-9H5z" fill="#fff7f8" />
      <ellipse cx="30" cy="62" rx="28" ry="5" fill="#8fd3c0" />
    </svg>
  );
}

function Choc({ size, kind }) {
  if (kind === "bar") {
    const sq = [
      [12, 10],
      [31, 10],
      [12, 24],
      [31, 24],
    ];
    return (
      <svg width={size} height={size} viewBox="0 0 60 60" aria-hidden="true">
        <g transform="rotate(-18 30 30)">
          <rect x="8" y="6" width="44" height="48" rx="6" fill="#5b3425" />
          {sq.map((p, i) => (
            <rect
              key={i}
              x={p[0]}
              y={p[1]}
              width="17"
              height="11"
              rx="2.5"
              fill="#7a4a37"
            />
          ))}
          <rect x="8" y="37" width="44" height="17" rx="6" fill="#f2b84b" />
          <path
            d="M8 45h44"
            stroke="#fff7f8"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
        </g>
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" aria-hidden="true">
      <path d="M14 34h32l-4 16H18z" fill="#e0607e" />
      <path
        d="M22 34l1 16M30 34v16M38 34l-1 16"
        stroke="#fff7f8"
        strokeWidth="1"
        opacity=".6"
      />
      <circle cx="30" cy="26" r="16" fill="#4a2a1e" />
      <path d="M18 30q12 7 24 0" stroke="#f6b8c8" strokeWidth="2" fill="none" />
      <ellipse
        cx="24"
        cy="19"
        rx="5"
        ry="3"
        fill="#fff"
        opacity=".28"
        transform="rotate(-30 24 19)"
      />
    </svg>
  );
}

// [left %, top %, size, duration s, delay s]
const CAKES = [
  [3, 20, 100, 5, 0],
  [84, 14, 116, 6, 1],
  [5, 64, 124, 7, 2],
  [83, 58, 96, 5.5, 0.5],
  [44, 84, 84, 6.5, 1.5],
];
// same, plus kind: "bar" | "truffle"
const CHOCS = [
  [21, 10, 62, 6, 0.3, "bar"],
  [68, 6, 58, 5.5, 1.2, "truffle"],
  [24, 46, 54, 7, 0.8, "truffle"],
  [72, 38, 66, 6.2, 0.2, "bar"],
  [28, 80, 60, 5.8, 1.8, "bar"],
  [66, 80, 56, 6.8, 0.6, "truffle"],
];
const SPARKS = Array.from({ length: 22 }, (_, i) => ({
  l: (i * 47 + 11) % 97,
  t: (i * 31 + 7) % 94,
  s: 10 + ((i * 5) % 16),
  d: 2.4 + (i % 5) * 0.7,
  dl: (i % 7) * 0.45,
}));

function Background() {
  return (
    <div className="bg" aria-hidden="true">
      {CAKES.map((c, i) => (
        <div
          key={"c" + i}
          className="cake"
          style={{
            left: c[0] + "%",
            top: c[1] + "%",
            "--d": c[3] + "s",
            "--dl": c[4] + "s",
          }}
        >
          <Cake size={c[2]} />
        </div>
      ))}
      {CHOCS.map((c, i) => (
        <div
          key={"k" + i}
          className="cake"
          style={{
            left: c[0] + "%",
            top: c[1] + "%",
            "--d": c[3] + "s",
            "--dl": c[4] + "s",
          }}
        >
          <Choc size={c[2]} kind={c[5]} />
        </div>
      ))}
      {SPARKS.map((s, i) => (
        <span
          key={"s" + i}
          className="spark"
          style={{
            left: s.l + "%",
            top: s.t + "%",
            fontSize: s.s,
            "--d": s.d + "s",
            "--dl": s.dl + "s",
          }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}

function Bunting() {
  const n = 12,
    w = 100 / n;
  return (
    <svg
      className="bunting"
      viewBox="0 0 100 90"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 20 Q50 76 100 20"
        stroke="#7d5a79"
        strokeWidth=".5"
        fill="none"
        vectorEffect="non-scaling-stroke"
      />
      {Array.from({ length: n }, (_, i) => {
        const x = i * w,
          y = 20 + Math.sin((i / n) * Math.PI) * 26;
        return (
          <polygon
            key={i}
            points={`${x + 1},${y - 4} ${x + w - 1},${y - 4} ${x + w / 2},${y + 36}`}
            fill={COLORS[i % 5]}
          />
        );
      })}
    </svg>
  );
}

function Confetti({ burst }) {
  if (!burst) return null;
  return (
    <div className="conf" aria-hidden="true">
      {Array.from({ length: 80 }, (_, i) => {
        const a = Math.random() * Math.PI * 2,
          p = 120 + Math.random() * 360;
        return (
          <i
            key={burst + "-" + i}
            className="piece"
            style={{
              background: COLORS[i % 5],
              borderRadius: i % 3 ? "2px" : "50%",
              width: i % 4 === 0 ? 14 : 8,
              height: i % 4 === 0 ? 4 : 14,
              "--dx": Math.cos(a) * p + "px",
              "--up": -(80 + Math.random() * 260) + "px",
              "--fall": 260 + Math.random() * 420 + "px",
              "--r": Math.random() * 900 - 450 + "deg",
              "--dl": Math.random() * 0.12 + "s",
            }}
          />
        );
      })}
    </div>
  );
}

function Panel({ s }) {
  return (
    <div className="box">
      <div className="pic" style={s.img ? undefined : { background: s.color }}>
        {s.img ? (
          <>
            {/* blurred copy fills the empty space, sharp copy is shown whole */}
            <div className="pic-bg" style={{ backgroundImage: `url(${s.img})` }} />
            <img className="pic-img" src={s.img} alt={s.title} />
          </>
        ) : (
          <span>{s.emoji}</span>
        )}
      </div>
      <div className="txt">
        <h2>{s.title}</h2>
        <p>{s.text}</p>
      </div>
    </div>
  );
}

export default function App() {
  const [shown, setShown] = useState(0); // section currently drawn
  const [target, setTarget] = useState(0); // section selected in the bar
  const [phase, setPhase] = useState("idle"); // idle | closing | opening
  const [burst, setBurst] = useState(0);
  const busy = useRef(false);
  const chipRefs = useRef([]);

  const pop = useCallback(() => setBurst((b) => b + 1), []);
  useEffect(() => {
    const t = setTimeout(pop, 500);
    return () => clearTimeout(t);
  }, [pop]);

  const go = useCallback(
    (n) => {
      const next = (n + SECTIONS.length) % SECTIONS.length;
      if (busy.current || next === target) return;
      busy.current = true;
      setTarget(next);
      setPhase("closing"); // fold shut
      setTimeout(() => {
        setShown(next);
        setPhase("opening");
        pop();
      }, 380); // swap, unfold
      setTimeout(() => {
        setPhase("idle");
        busy.current = false;
      }, 960);
      chipRefs.current[next]?.scrollIntoView({
        inline: "center",
        block: "nearest",
        behavior: "smooth",
      });
    },
    [target, pop],
  );

  // arrow keys + swipe
  const touchX = useRef(0);
  useEffect(() => {
    const k = (e) => {
      if (e.key === "ArrowRight") go(target + 1);
      if (e.key === "ArrowLeft") go(target - 1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [go, target]);

  const s = SECTIONS[shown];
  return (
    <>
      <Background />
      <Bunting />
      <Confetti burst={burst} />

      <header className="hero">
        <h1>To My {NAME}, Happy Birthday.</h1>
        <p>A few little things straight from my heart to your screen.</p>
        <button className="pop" onClick={pop}>
          Pop the confetti 🎉
        </button>
      </header>

      <main
        className="stage"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const d = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(d) > 50) go(target + (d < 0 ? 1 : -1));
        }}
      >
        <nav
          className="bar"
          aria-label="Sections"
          style={{ "--p": ((target + 1) / SECTIONS.length) * 100 + "%" }}
        >
          <button
            className="arrow"
            onClick={() => go(target - 1)}
            aria-label="Previous section"
          >
            ‹
          </button>
          <div className="chips">
            {SECTIONS.map((x, i) => (
              <button
                key={i}
                ref={(el) => (chipRefs.current[i] = el)}
                className={"chip" + (i === target ? " on" : "")}
                onClick={() => go(i)}
                aria-current={i === target}
              >
                {x.title}
              </button>
            ))}
          </div>
          <button
            className="arrow"
            onClick={() => go(target + 1)}
            aria-label="Next section"
          >
            ›
          </button>
        </nav>

        {/* The same card is drawn twice, each clipped to one half, so the two halves can hinge at the centre */}
        <div className={"fold " + phase} aria-live="polite">
          <div className="half L">
            <Panel s={s} />
          </div>
          <div className="half R">
            <Panel s={s} />
          </div>
          {phase !== "idle" && <div className="crease" />}
        </div>

        <div className="dots">
          {SECTIONS.map((_, i) => (
            <span key={i} className={"dot" + (i === target ? " on" : "")} />
          ))}
        </div>
      </main>
    </>
  );
}