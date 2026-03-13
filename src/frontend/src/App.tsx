import { useCallback, useEffect, useRef, useState } from "react";

/* ─── Types ────────────────────────────────────────────────────────────────── */
interface Firework {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  delay: number;
}

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

/* ─── Constants ────────────────────────────────────────────────────────────── */
const HULKU_IMG =
  "/assets/uploads/1730357301012_b9856fdd3582411aba38c6207b1d6e42-1.jpg";
const DADI_IMG = "/assets/uploads/ai-dadi-9-1731824443-2.jpg";

const FIREWORK_COLORS = [
  "#FFD700",
  "#FF6B00",
  "#FF3D00",
  "#FFB800",
  "#FF8C00",
  "#FFED4A",
  "#FF4500",
  "#FFA500",
  "#FF69B4",
  "#00CED1",
];

const TOTAL_PANELS = 7;

/* ─── Background Fireworks ─────────────────────────────────────────────────── */
function BackgroundFireworks({ active }: { active: boolean }) {
  const [fireworks, setFireworks] = useState<Firework[]>([]);
  const counterRef = useRef(0);

  useEffect(() => {
    if (!active) {
      setFireworks([]);
      return;
    }

    const initial: Firework[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 70,
      color:
        FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)],
      size: 40 + Math.random() * 60,
      delay: Math.random() * 2,
    }));
    setFireworks(initial);
    counterRef.current = 8;

    const interval = setInterval(() => {
      counterRef.current += 1;
      const id = counterRef.current;
      setFireworks((prev) => [
        ...prev.slice(-12),
        {
          id,
          x: Math.random() * 100,
          y: Math.random() * 65,
          color:
            FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)],
          size: 40 + Math.random() * 70,
          delay: 0,
        },
      ]);
    }, 1800);

    return () => clearInterval(interval);
  }, [active]);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {fireworks.map((fw) => (
        <div
          key={fw.id}
          className="absolute animate-firework"
          style={{
            left: `${fw.x}%`,
            top: `${fw.y}%`,
            animationDelay: `${fw.delay}s`,
          }}
        >
          {/* Burst rays */}
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={`ray-${fw.id}-${i}`}
              className="absolute origin-left"
              style={{
                width: `${fw.size}px`,
                height: "3px",
                background: `radial-gradient(ellipse at left, ${fw.color}, transparent)`,
                transform: `rotate(${i * 30}deg)`,
                left: "50%",
                top: "50%",
                marginTop: "-1.5px",
                borderRadius: "999px",
              }}
            />
          ))}
          {/* Center dot */}
          <div
            className="absolute rounded-full"
            style={{
              width: "10px",
              height: "10px",
              background: fw.color,
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              boxShadow: `0 0 10px 5px ${fw.color}80`,
            }}
          />
        </div>
      ))}
    </div>
  );
}

/* ─── Floating Diyas ───────────────────────────────────────────────────────── */
function FloatingDiyas() {
  const diyas = Array.from({ length: 7 }, (_, i) => i);
  return (
    <div className="pointer-events-none fixed bottom-0 left-0 right-0 flex justify-around items-end px-4 pb-2">
      {diyas.map((i) => (
        <div
          key={i}
          className="animate-diya-float flex flex-col items-center"
          style={{
            animationDelay: `${i * 0.4}s`,
            animationDuration: `${2.5 + i * 0.3}s`,
          }}
        >
          {/* Flame */}
          <div
            className="animate-flame"
            style={{
              width: "8px",
              height: "14px",
              background: "linear-gradient(to top, #FF6B00, #FFD700, #FFF9C4)",
              borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
              marginBottom: "-2px",
              filter: "blur(0.5px)",
              boxShadow: "0 0 8px 4px rgba(255, 180, 0, 0.4)",
            }}
          />
          {/* Diya body */}
          <div
            style={{
              width: "28px",
              height: "14px",
              background: "linear-gradient(135deg, #C4791A, #8B4513)",
              borderRadius: "0 0 50% 50% / 0 0 100% 100%",
              boxShadow:
                "0 2px 6px rgba(0,0,0,0.4), inset 0 1px 2px rgba(255,200,100,0.3)",
            }}
          />
          {/* Base plate */}
          <div
            style={{
              width: "34px",
              height: "5px",
              background:
                "linear-gradient(to right, #8B4513, #C4791A, #8B4513)",
              borderRadius: "2px",
            }}
          />
        </div>
      ))}
    </div>
  );
}

/* ─── Sparkle Field (title screen) ────────────────────────────────────────── */
function SparkleField() {
  const sparkles: Sparkle[] = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 6 + Math.random() * 14,
    delay: Math.random() * 3,
    duration: 1.5 + Math.random() * 2,
  }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="absolute animate-sparkle"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        >
          <svg
            width={s.size}
            height={s.size}
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <title>sparkle</title>
            <path
              d="M10 0 L11.5 8.5 L20 10 L11.5 11.5 L10 20 L8.5 11.5 L0 10 L8.5 8.5 Z"
              fill="#FFD700"
              opacity="0.9"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

/* ─── Rangoli Decoration ───────────────────────────────────────────────────── */
function RangoliCorner({
  className,
  style,
}: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`pointer-events-none ${className}`} style={style}>
      <svg
        width="80"
        height="80"
        viewBox="0 0 80 80"
        opacity="0.5"
        aria-hidden="true"
      >
        <title>rangoli decoration</title>
        {/* Petals */}
        <ellipse
          cx="40"
          cy="20"
          rx="5"
          ry="15"
          fill="#FFD700"
          transform="rotate(0 40 40)"
          opacity="0.8"
        />
        <ellipse
          cx="40"
          cy="20"
          rx="5"
          ry="15"
          fill="#FF6B00"
          transform="rotate(45 40 40)"
          opacity="0.8"
        />
        <ellipse
          cx="40"
          cy="20"
          rx="5"
          ry="15"
          fill="#FFD700"
          transform="rotate(90 40 40)"
          opacity="0.8"
        />
        <ellipse
          cx="40"
          cy="20"
          rx="5"
          ry="15"
          fill="#FF6B00"
          transform="rotate(135 40 40)"
          opacity="0.8"
        />
        <ellipse
          cx="40"
          cy="20"
          rx="5"
          ry="15"
          fill="#FFD700"
          transform="rotate(180 40 40)"
          opacity="0.8"
        />
        <ellipse
          cx="40"
          cy="20"
          rx="5"
          ry="15"
          fill="#FF6B00"
          transform="rotate(225 40 40)"
          opacity="0.8"
        />
        <ellipse
          cx="40"
          cy="20"
          rx="5"
          ry="15"
          fill="#FFD700"
          transform="rotate(270 40 40)"
          opacity="0.8"
        />
        <ellipse
          cx="40"
          cy="20"
          rx="5"
          ry="15"
          fill="#FF6B00"
          transform="rotate(315 40 40)"
          opacity="0.8"
        />
        {/* Inner circle */}
        <circle cx="40" cy="40" r="8" fill="#FF3D00" opacity="0.9" />
        <circle cx="40" cy="40" r="5" fill="#FFD700" opacity="1" />
        {/* Dots at 45-degree positions */}
        <circle cx={40 + 30} cy={40} r="3" fill="#FFD700" opacity="0.7" />
        <circle cx={40 + 21} cy={40 - 21} r="3" fill="#FFD700" opacity="0.7" />
        <circle cx={40} cy={40 - 30} r="3" fill="#FFD700" opacity="0.7" />
        <circle cx={40 - 21} cy={40 - 21} r="3" fill="#FFD700" opacity="0.7" />
        <circle cx={40 - 30} cy={40} r="3" fill="#FFD700" opacity="0.7" />
        <circle cx={40 - 21} cy={40 + 21} r="3" fill="#FFD700" opacity="0.7" />
        <circle cx={40} cy={40 + 30} r="3" fill="#FFD700" opacity="0.7" />
        <circle cx={40 + 21} cy={40 + 21} r="3" fill="#FFD700" opacity="0.7" />
      </svg>
    </div>
  );
}

/* ─── Speech Bubble ────────────────────────────────────────────────────────── */
function SpeechBubble({
  text,
  direction = "left",
  color = "hulku",
  className = "",
}: {
  text: string;
  direction?: "left" | "right";
  color?: "hulku" | "dadi" | "narration";
  className?: string;
}) {
  const borderColor =
    color === "hulku"
      ? "border-green-400"
      : color === "dadi"
        ? "border-orange-400"
        : "border-yellow-400";

  const bgStyle =
    color === "hulku"
      ? "bg-white/95"
      : color === "dadi"
        ? "bg-white/95"
        : "bg-yellow-900/80 border-yellow-400";

  const textStyle = color === "narration" ? "text-yellow-100" : "text-gray-900";

  return (
    <div
      className={`animate-bubble-pop relative border-2 ${borderColor} ${bgStyle} rounded-2xl p-4 shadow-xl ${className}`}
    >
      <p
        className={`font-body text-sm md:text-base leading-relaxed ${textStyle}`}
      >
        {text}
      </p>
      {/* Tail */}
      {direction === "left" && (
        <div
          className="absolute bottom-4 -left-3 w-0 h-0"
          style={{
            borderTop: "8px solid transparent",
            borderBottom: "8px solid transparent",
            borderRight: `12px solid ${color === "hulku" ? "#4ade80" : color === "dadi" ? "#fb923c" : "#ca8a04"}`,
          }}
        />
      )}
      {direction === "right" && (
        <div
          className="absolute bottom-4 -right-3 w-0 h-0"
          style={{
            borderTop: "8px solid transparent",
            borderBottom: "8px solid transparent",
            borderLeft: `12px solid ${color === "dadi" ? "#fb923c" : "#4ade80"}`,
          }}
        />
      )}
    </div>
  );
}

/* ─── Character Frame ──────────────────────────────────────────────────────── */
function CharFrame({
  src,
  alt,
  glow = "gold",
  shake = false,
  label,
  size = "md",
}: {
  src: string;
  alt: string;
  glow?: "gold" | "orange" | "red" | "green" | "none";
  shake?: boolean;
  label?: string;
  size?: "sm" | "md" | "lg";
}) {
  const glowMap = {
    gold: "0 0 20px 6px rgba(255, 215, 0, 0.5), 0 0 40px 12px rgba(255, 165, 0, 0.3)",
    orange:
      "0 0 20px 6px rgba(255, 107, 0, 0.5), 0 0 40px 12px rgba(255, 69, 0, 0.3)",
    red: "0 0 20px 6px rgba(220, 50, 50, 0.6), 0 0 40px 14px rgba(200, 0, 0, 0.4)",
    green:
      "0 0 20px 6px rgba(74, 222, 128, 0.5), 0 0 40px 12px rgba(34, 197, 94, 0.3)",
    none: "none",
  };

  const sizeMap = {
    sm: "w-24 h-24 md:w-32 md:h-32",
    md: "w-32 h-32 md:w-44 md:h-44",
    lg: "w-40 h-40 md:w-56 md:h-56",
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`relative rounded-full overflow-hidden border-4 ${sizeMap[size]} ${shake ? "animate-angry-shake" : ""} ${glow === "red" ? "animate-angry-glow" : ""}`}
        style={{
          borderColor:
            glow === "gold"
              ? "#FFD700"
              : glow === "orange"
                ? "#FF6B00"
                : glow === "red"
                  ? "#DC2626"
                  : glow === "green"
                    ? "#4ade80"
                    : "#ffffff50",
          boxShadow: glowMap[glow],
        }}
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          style={{ filter: shake ? "saturate(1.3) contrast(1.1)" : undefined }}
        />
        {shake && (
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(220,50,50,0.3) 0%, transparent 70%)",
              mixBlendMode: "multiply",
            }}
          />
        )}
      </div>
      {label && (
        <span
          className="font-body text-xs px-3 py-1 rounded-full border font-semibold"
          style={{
            background: "rgba(0,0,0,0.5)",
            borderColor: glow === "red" ? "#DC2626" : "#FFD700",
            color: glow === "red" ? "#FCA5A5" : "#FFD700",
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}

/* ─── Panel Components ─────────────────────────────────────────────────────── */

// Panel 0: Title Screen
function TitlePanel({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-full px-4 py-12 text-center gap-6">
      <SparkleField />
      <RangoliCorner className="absolute top-4 left-4 animate-rangoli-spin" />
      <RangoliCorner
        className="absolute top-4 right-4 animate-rangoli-spin"
        style={{ animationDirection: "reverse" } as React.CSSProperties}
      />
      <RangoliCorner className="absolute bottom-20 left-4 animate-rangoli-spin" />
      <RangoliCorner
        className="absolute bottom-20 right-4 animate-rangoli-spin"
        style={{ animationDirection: "reverse" } as React.CSSProperties}
      />

      {/* Diwali badge */}
      <div
        className="px-6 py-2 rounded-full text-sm font-heading font-bold tracking-widest uppercase"
        style={{
          background: "linear-gradient(135deg, #FF6B00, #FFD700)",
          color: "#1A0A2E",
          boxShadow: "0 4px 20px rgba(255, 180, 0, 0.4)",
        }}
      >
        🪔 दीवाली स्पेशल 🪔
      </div>

      {/* Main title */}
      <div className="relative">
        <h1
          className="font-display text-3xl md:text-5xl lg:text-6xl font-bold leading-tight animate-title-glow"
          style={{ color: "#FFD700" }}
        >
          Hulku aur Dadi ki
        </h1>
        <h1
          className="font-display text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mt-1"
          style={{
            background:
              "linear-gradient(135deg, #FFD700 0%, #FF6B00 50%, #FF3D00 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Diwali Shopping 🛍️
        </h1>
      </div>

      {/* Hindi subtitle */}
      <p
        className="font-body text-xl md:text-2xl"
        style={{ color: "rgba(255, 215, 0, 0.8)" }}
      >
        एक मज़ेदार कहानी ✨
      </p>

      {/* Characters */}
      <div className="flex items-end justify-center gap-6 md:gap-12 mt-2">
        <div className="flex flex-col items-center gap-2">
          <CharFrame src={HULKU_IMG} alt="Hulku" glow="green" size="lg" />
          <span className="font-heading font-bold text-green-400 text-lg">
            HULKU 💪
          </span>
        </div>
        <div
          className="font-display text-4xl font-bold"
          style={{
            color: "#FFD700",
            textShadow: "0 0 20px rgba(255,215,0,0.6)",
          }}
        >
          &
        </div>
        <div className="flex flex-col items-center gap-2">
          <CharFrame src={DADI_IMG} alt="Dadi" glow="orange" size="lg" />
          <span className="font-heading font-bold text-orange-400 text-lg">
            DADI 👵
          </span>
        </div>
      </div>

      {/* Start button */}
      <button
        type="button"
        data-ocid="story.start_button"
        onClick={onStart}
        className="relative mt-4 px-10 py-4 rounded-full font-heading font-bold text-xl tracking-wide overflow-hidden group"
        style={{
          background: "linear-gradient(135deg, #FF6B00, #FFD700, #FF3D00)",
          backgroundSize: "200% 200%",
          color: "#1A0A2E",
          boxShadow:
            "0 6px 30px rgba(255, 180, 0, 0.5), 0 2px 10px rgba(0,0,0,0.3)",
          transition: "transform 0.2s, box-shadow 0.2s",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform =
            "scale(1.05)";
          (e.currentTarget as HTMLButtonElement).style.boxShadow =
            "0 8px 40px rgba(255, 180, 0, 0.7), 0 2px 10px rgba(0,0,0,0.3)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
          (e.currentTarget as HTMLButtonElement).style.boxShadow =
            "0 6px 30px rgba(255, 180, 0, 0.5), 0 2px 10px rgba(0,0,0,0.3)";
        }}
      >
        <span className="relative z-10">🎆 शुरू करें 🎆</span>
      </button>
    </div>
  );
}

// Panel 1: Arriving at Bazaar
function Panel1() {
  return (
    <div className="flex flex-col items-center gap-6 px-4">
      {/* Narration */}
      <SpeechBubble
        text="🌙 दीवाली की रात... Hulku और Dadi बाज़ार पहुँचे। चारों तरफ रोशनी, रंग और पटाखों की महक! 🎇"
        color="narration"
        className="w-full max-w-lg"
      />

      {/* Characters in market */}
      <div className="flex items-end justify-center gap-4 md:gap-12 mt-4">
        <div className="flex flex-col items-center gap-2">
          <CharFrame
            src={HULKU_IMG}
            alt="Hulku"
            glow="green"
            size="md"
            label="उत्साहित!"
          />
        </div>

        {/* Market decoration */}
        <div className="flex flex-col items-center gap-1">
          {["🏮", "🪔", "✨", "🎆", "🛍️"].map((emoji, emojiIdx) => (
            <span
              key={emoji}
              className="text-2xl md:text-3xl animate-diya-float"
              style={{ animationDelay: `${emojiIdx * 0.3}s` }}
            >
              {emoji}
            </span>
          ))}
        </div>

        <div className="flex flex-col items-center gap-2">
          <CharFrame
            src={DADI_IMG}
            alt="Dadi"
            glow="gold"
            size="md"
            label="सतर्क!"
          />
        </div>
      </div>

      {/* Market vibe */}
      <div
        className="w-full max-w-lg rounded-2xl p-4 text-center"
        style={{
          background:
            "linear-gradient(135deg, rgba(255, 107, 0, 0.15), rgba(255, 215, 0, 0.15))",
          border: "1px solid rgba(255, 215, 0, 0.3)",
        }}
      >
        <p className="font-body text-yellow-300 text-sm md:text-base">
          🏪 दीवाली बाज़ार — रोशनी, मिठाइयाँ, पटाखे... और एक बहुत ही जिज्ञासु Hulku!
          🛒
        </p>
      </div>
    </div>
  );
}

// Panel 2: Hulku Pleads
function Panel2() {
  return (
    <div className="flex flex-col items-center gap-6 px-4">
      <div
        className="font-heading font-bold text-lg md:text-xl text-center"
        style={{ color: "rgba(255, 215, 0, 0.9)" }}
      >
        Panel 2 / Hulku ki Farmaish 🙏
      </div>

      <div className="flex items-start justify-center gap-4 md:gap-8 w-full max-w-2xl">
        {/* Hulku */}
        <div className="flex flex-col items-center gap-3 flex-shrink-0">
          <CharFrame
            src={HULKU_IMG}
            alt="Hulku"
            glow="green"
            size="md"
            label="उम्मीद भरी नज़रें! 🥺"
          />
        </div>

        {/* Hulku's speech bubble */}
        <SpeechBubble
          text="Dadi please! 🙏 Mujhe pataka kharidne do! Sirf ek baar! Main bahut accha baccha hoon!"
          color="hulku"
          direction="left"
          className="flex-1 mt-8"
        />
      </div>

      {/* Emoji emphasis */}
      <div className="text-center text-3xl space-x-2 animate-gentle-pulse">
        🎇 🙏 😇 🙏 🎇
      </div>
    </div>
  );
}

// Panel 3: Dadi Responds Sternly
function Panel3() {
  return (
    <div className="flex flex-col items-center gap-6 px-4">
      <div
        className="font-heading font-bold text-lg md:text-xl text-center"
        style={{ color: "rgba(255, 107, 0, 0.9)" }}
      >
        Panel 3 / Dadi ka Gussa 😤
      </div>

      <div className="flex items-start justify-center gap-4 md:gap-8 w-full max-w-2xl">
        {/* Dadi speech bubble */}
        <SpeechBubble
          text="Kya?! Pataka?! 😤 Bilkul NAHI! Pataka bahut khatarnak hota hai! Seedha ghar chalo! Koi baat nahi sunni!"
          color="dadi"
          direction="right"
          className="flex-1 mt-8"
        />

        {/* Dadi */}
        <div className="flex flex-col items-center gap-3 flex-shrink-0">
          <CharFrame
            src={DADI_IMG}
            alt="Dadi"
            glow="red"
            shake
            size="md"
            label="😠 GUSSA!"
          />
        </div>
      </div>

      {/* Angry effects */}
      <div className="text-center text-3xl space-x-2">💢 😤 ❌ 😤 💢</div>
    </div>
  );
}

// Panel 4: Hulku Tries Again
function Panel4() {
  return (
    <div className="flex flex-col items-center gap-6 px-4">
      <div
        className="font-heading font-bold text-lg md:text-xl text-center"
        style={{ color: "#4ade80" }}
      >
        Panel 4 / Hulku tries again... 😢
      </div>

      <div className="flex items-start justify-center gap-4 md:gap-8 w-full max-w-2xl">
        {/* Hulku */}
        <div className="flex flex-col items-center gap-3 flex-shrink-0">
          <CharFrame
            src={HULKU_IMG}
            alt="Hulku"
            glow="green"
            size="md"
            label="😢 Puppy Eyes!"
          />
        </div>

        {/* Hulku speech */}
        <SpeechBubble
          text="Pleeeeease Dadi... 😢 Sirf ek chota sa anaar pataka? Main bahut dhyan rakhonga, pakka promise! Cross my heart! 🤞"
          color="hulku"
          direction="left"
          className="flex-1 mt-8"
        />
      </div>

      {/* Emotional indicators */}
      <div className="flex justify-center gap-3 text-3xl animate-gentle-pulse">
        <span>😭</span>
        <span className="animate-diya-float" style={{ animationDelay: "0.2s" }}>
          🥺
        </span>
        <span>😢</span>
      </div>
    </div>
  );
}

// Panel 5: Dadi VERY Angry (with screen shake)
function Panel5({ isActive }: { isActive: boolean }) {
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    if (isActive) {
      setShaking(true);
      const t = setTimeout(() => setShaking(false), 600);
      return () => clearTimeout(t);
    }
  }, [isActive]);

  return (
    <div
      className={`flex flex-col items-center gap-6 px-4 ${shaking ? "animate-screen-shake" : ""}`}
    >
      <div
        className="font-heading font-bold text-xl md:text-2xl text-center animate-gentle-pulse"
        style={{ color: "#DC2626", textShadow: "0 0 20px rgba(220,38,38,0.6)" }}
      >
        ⚠️ DADI KA EXTREME GUSSA ⚠️
      </div>

      {/* Red warning border */}
      <div
        className="w-full max-w-2xl rounded-2xl p-1"
        style={{
          background: "linear-gradient(90deg, #DC2626, #FF6B00, #DC2626)",
          backgroundSize: "200% 100%",
        }}
      >
        <div
          className="rounded-xl p-4 flex items-start gap-4 md:gap-8"
          style={{ background: "rgba(26, 10, 46, 0.95)" }}
        >
          {/* Dadi speech */}
          <SpeechBubble
            text="Ek baar nahi suna?! 😤 NAHI MATLAB NAHI!! Aur agar dobara manga toh ghar pe mithai bhi nahi milegi! Samjhe?! 🫵"
            color="dadi"
            direction="right"
            className="flex-1"
          />

          {/* Dadi */}
          <div className="flex flex-col items-center gap-3 flex-shrink-0">
            <CharFrame
              src={DADI_IMG}
              alt="Dadi"
              glow="red"
              shake
              size="md"
              label="💢 KHANA BAND!"
            />
          </div>
        </div>
      </div>

      {/* Angry emojis */}
      <div className="text-center">
        <div
          className="text-4xl space-x-1 animate-angry-shake inline-block"
          style={{ display: "inline-flex", gap: "4px" }}
        >
          {(["😤", "💢", "🔥", "💢2", "😤2"] as const).map((e, i) => (
            <span key={e} style={{ animationDelay: `${i * 0.1}s` }}>
              {e.replace(/\d+$/, "")}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Panel 6: The End
function Panel6() {
  return (
    <div className="flex flex-col items-center gap-6 px-4">
      {/* Ending narration */}
      <SpeechBubble
        text="Hulku chup ho gaya... 😔 Dadi ne haath pakad ke mithai ki dukaan ki taraf le gayi... 🍬"
        color="narration"
        className="w-full max-w-lg"
      />

      {/* Characters resolved */}
      <div className="flex items-end justify-center gap-6 md:gap-10">
        <div className="flex flex-col items-center gap-2">
          <CharFrame
            src={HULKU_IMG}
            alt="Hulku"
            glow="gold"
            size="md"
            label="😔 Thoda Sad"
          />
          <SpeechBubble
            text="...Okay Dadi. 😔"
            color="hulku"
            direction="left"
            className="max-w-xs"
          />
        </div>

        {/* Mithai emoji bridge */}
        <div className="flex flex-col items-center gap-2 text-3xl">
          <span className="animate-diya-float">🍬</span>
          <span
            className="animate-diya-float"
            style={{ animationDelay: "0.5s" }}
          >
            🍭
          </span>
          <span className="animate-diya-float" style={{ animationDelay: "1s" }}>
            🪔
          </span>
        </div>

        <div className="flex flex-col items-center gap-2">
          <CharFrame
            src={DADI_IMG}
            alt="Dadi"
            glow="orange"
            size="md"
            label="💛 Pyaari Dadi"
          />
          <SpeechBubble
            text="Accha baccha! Chalo mithai khaate hain! 🍬"
            color="dadi"
            direction="right"
            className="max-w-xs"
          />
        </div>
      </div>

      {/* The End */}
      <div
        className="text-center rounded-3xl px-8 py-6 mt-2 animate-celebrate"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,107,0,0.2), rgba(255,215,0,0.2))",
          border: "2px solid rgba(255, 215, 0, 0.5)",
          boxShadow: "0 0 40px rgba(255, 215, 0, 0.2)",
        }}
      >
        <p
          className="font-display text-3xl md:text-4xl font-bold mb-2"
          style={{
            background: "linear-gradient(135deg, #FFD700, #FF6B00, #FF3D00)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          THE END 🎆
        </p>
        <p
          className="font-heading font-semibold text-xl md:text-2xl"
          style={{ color: "#FFD700" }}
        >
          Happy Diwali! 🪔✨🪔
        </p>
        <p
          className="font-body text-sm md:text-base mt-2"
          style={{ color: "rgba(255,215,0,0.7)" }}
        >
          दीपावली की हार्दिक शुभकामनाएँ! 🎇
        </p>
      </div>
    </div>
  );
}

/* ─── Progress Dots ────────────────────────────────────────────────────────── */
function ProgressDots({
  current,
  total,
  onDotClick,
}: {
  current: number;
  total: number;
  onDotClick: (i: number) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-2">
      {(["p0", "p1", "p2", "p3", "p4", "p5", "p6"] as const)
        .slice(0, total)
        .map((dotId, i) => (
          <button
            type="button"
            key={dotId}
            data-ocid="story.progress_tab"
            onClick={() => onDotClick(i)}
            className="rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
            style={{
              width: i === current ? "24px" : "10px",
              height: "10px",
              background:
                i === current
                  ? "linear-gradient(to right, #FFD700, #FF6B00)"
                  : i < current
                    ? "rgba(255, 215, 0, 0.5)"
                    : "rgba(255, 255, 255, 0.2)",
              boxShadow:
                i === current ? "0 0 10px rgba(255, 215, 0, 0.6)" : "none",
              borderRadius: i === current ? "5px" : "50%",
            }}
            aria-label={`Go to panel ${i + 1}`}
          />
        ))}
    </div>
  );
}

/* ─── Main App ─────────────────────────────────────────────────────────────── */
export default function App() {
  const [currentPanel, setCurrentPanel] = useState(0);
  const [direction, setDirection] = useState<"right" | "left">("right");
  const [animating, setAnimating] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [panelKey, setPanelKey] = useState(0);
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (targetPanel: number, dir: "right" | "left" = "right") => {
      if (animating) return;
      if (targetPanel < 0 || targetPanel >= TOTAL_PANELS) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setCurrentPanel(targetPanel);
        setPanelKey((k) => k + 1);
        setAnimating(false);
      }, 150);
    },
    [animating],
  );

  const next = useCallback(() => {
    if (currentPanel < TOTAL_PANELS - 1) goTo(currentPanel + 1, "right");
    else setAutoPlay(false);
  }, [currentPanel, goTo]);

  const prev = useCallback(() => {
    if (currentPanel > 0) goTo(currentPanel - 1, "left");
  }, [currentPanel, goTo]);

  // Auto-play
  useEffect(() => {
    if (autoPlay) {
      autoPlayRef.current = setInterval(() => {
        setCurrentPanel((p) => {
          if (p >= TOTAL_PANELS - 1) {
            setAutoPlay(false);
            return p;
          }
          setPanelKey((k) => k + 1);
          return p + 1;
        });
      }, 4000);
    }
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [autoPlay]);

  // Keyboard nav
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev]);

  const enterClass =
    direction === "right" ? "animate-panel-enter" : "animate-panel-enter-left";
  const isTitle = currentPanel === 0;
  const isAngryPanel = currentPanel === 3 || currentPanel === 5;

  const panelLabels = [
    "शीर्षक पृष्ठ",
    "बाज़ार पहुँचे",
    "Hulku की मनुहार",
    "Dadi का जवाब",
    "फिर से...",
    "Dadi का GUSSA!",
    "अंत 🎇",
  ];

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        background: isAngryPanel
          ? "radial-gradient(ellipse at center, #2d0a0a 0%, #1a0a2e 40%, #0d0520 100%)"
          : "radial-gradient(ellipse at 30% 20%, #2a0d4a 0%, #1a0a2e 50%, #0d0520 100%)",
        transition: "background 1s ease",
      }}
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background: `radial-gradient(ellipse at 20% 80%, rgba(255, 107, 0, 0.08) 0%, transparent 50%),
                       radial-gradient(ellipse at 80% 20%, rgba(255, 215, 0, 0.08) 0%, transparent 50%)`,
        }}
      />

      {/* Fireworks background (title + end) */}
      <BackgroundFireworks active={currentPanel === 0 || currentPanel === 6} />

      {/* Floating diyas at bottom */}
      <FloatingDiyas />

      {/* ── Header ── */}
      {!isTitle && (
        <header
          className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3"
          style={{
            background: "rgba(13, 5, 32, 0.85)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(255, 215, 0, 0.2)",
          }}
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">🪔</span>
            <span
              className="font-heading font-bold text-sm md:text-base hidden sm:block"
              style={{ color: "#FFD700" }}
            >
              Diwali Story
            </span>
          </div>

          <ProgressDots
            current={currentPanel}
            total={TOTAL_PANELS}
            onDotClick={(i) => goTo(i, i > currentPanel ? "right" : "left")}
          />

          <div className="flex items-center gap-2">
            <span
              className="font-body text-xs"
              style={{ color: "rgba(255,215,0,0.7)" }}
            >
              {currentPanel} / {TOTAL_PANELS - 1}
            </span>
            {/* Auto-play toggle */}
            <button
              type="button"
              data-ocid="story.autoplay_toggle"
              onClick={() => setAutoPlay((a) => !a)}
              className="px-3 py-1 rounded-full text-xs font-heading font-bold transition-all"
              style={{
                background: autoPlay
                  ? "linear-gradient(135deg, #FF6B00, #FFD700)"
                  : "rgba(255,255,255,0.1)",
                color: autoPlay ? "#1A0A2E" : "rgba(255,215,0,0.8)",
                border: "1px solid rgba(255, 215, 0, 0.3)",
              }}
              aria-label={autoPlay ? "Stop auto-play" : "Start auto-play"}
            >
              {autoPlay ? "⏸ Auto" : "▶ Auto"}
            </button>
          </div>
        </header>
      )}

      {/* ── Main Content ── */}
      <main
        className={`relative z-10 flex flex-col items-center justify-center min-h-screen ${!isTitle ? "pt-16 pb-28" : "pb-20"}`}
      >
        {/* Panel wrapper */}
        <div
          key={panelKey}
          data-ocid={`story.panel.${currentPanel + 1}`}
          className={`w-full max-w-3xl mx-auto ${enterClass}`}
          style={{ opacity: animating ? 0 : 1, transition: "opacity 0.15s" }}
        >
          {/* Panel name chip */}
          {!isTitle && (
            <div className="flex justify-center mb-6">
              <div
                className="px-5 py-1.5 rounded-full text-xs font-heading font-semibold tracking-wider"
                style={{
                  background: "rgba(255, 215, 0, 0.15)",
                  border: "1px solid rgba(255, 215, 0, 0.4)",
                  color: "#FFD700",
                }}
              >
                {panelLabels[currentPanel]}
              </div>
            </div>
          )}

          {/* Render correct panel */}
          {currentPanel === 0 && <TitlePanel onStart={() => goTo(1)} />}
          {currentPanel === 1 && <Panel1 />}
          {currentPanel === 2 && <Panel2 />}
          {currentPanel === 3 && <Panel3 />}
          {currentPanel === 4 && <Panel4 />}
          {currentPanel === 5 && <Panel5 isActive />}
          {currentPanel === 6 && <Panel6 />}
        </div>
      </main>

      {/* ── Navigation ── */}
      {!isTitle && (
        <nav
          className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between gap-4 px-6 py-4"
          style={{
            background: "rgba(13, 5, 32, 0.9)",
            backdropFilter: "blur(16px)",
            borderTop: "1px solid rgba(255, 215, 0, 0.2)",
          }}
        >
          {/* Prev */}
          <button
            type="button"
            data-ocid="story.prev_button"
            onClick={prev}
            disabled={currentPanel <= 1}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full font-heading font-bold text-sm transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            style={{
              background:
                currentPanel > 1 ? "rgba(255, 215, 0, 0.15)" : "transparent",
              border: "1px solid rgba(255, 215, 0, 0.4)",
              color: "#FFD700",
            }}
            onMouseEnter={(e) => {
              if (currentPanel > 1)
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(255, 215, 0, 0.25)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                currentPanel > 1 ? "rgba(255, 215, 0, 0.15)" : "transparent";
            }}
          >
            ← पिछला
          </button>

          {/* Panel indicator */}
          <div className="text-center">
            <div
              className="font-heading font-bold text-xs"
              style={{ color: "rgba(255,215,0,0.8)" }}
            >
              {currentPanel} / {TOTAL_PANELS - 1}
            </div>
            <div
              className="text-xs mt-0.5"
              style={{ color: "rgba(255,215,0,0.5)" }}
            >
              {panelLabels[currentPanel]}
            </div>
          </div>

          {/* Next */}
          <button
            type="button"
            data-ocid="story.next_button"
            onClick={next}
            disabled={currentPanel >= TOTAL_PANELS - 1}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full font-heading font-bold text-sm transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            style={{
              background:
                currentPanel < TOTAL_PANELS - 1
                  ? "linear-gradient(135deg, #FF6B00, #FFD700)"
                  : "transparent",
              color: currentPanel < TOTAL_PANELS - 1 ? "#1A0A2E" : "#FFD700",
              border: "1px solid rgba(255, 215, 0, 0.4)",
              boxShadow:
                currentPanel < TOTAL_PANELS - 1
                  ? "0 4px 15px rgba(255,180,0,0.3)"
                  : "none",
            }}
            onMouseEnter={(e) => {
              if (currentPanel < TOTAL_PANELS - 1) {
                (e.currentTarget as HTMLButtonElement).style.transform =
                  "scale(1.05)";
              }
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "scale(1)";
            }}
          >
            अगला →
          </button>
        </nav>
      )}

      {/* ── Footer ── */}
      <footer
        className="fixed bottom-0 right-0 z-40 text-xs px-3 py-1"
        style={{
          color: "rgba(255, 215, 0, 0.3)",
          pointerEvents: isTitle ? "auto" : "none",
          bottom: isTitle ? "0" : "72px",
        }}
      >
        © {new Date().getFullYear()}.{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noreferrer"
          style={{
            color: "rgba(255, 215, 0, 0.4)",
            textDecoration: "underline",
            pointerEvents: "auto",
          }}
        >
          Built with ❤️ using caffeine.ai
        </a>
      </footer>
    </div>
  );
}
