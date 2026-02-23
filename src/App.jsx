import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const scenes = [
`Когда я был маленьким,
я ещё не знал,
кого жду всю жизнь...
💖🥰😍🥰💖`,
  
`Но где-то глубоко внутри
я всегда чувствовал -
она существует - моя миленькая 😍`,
  
`Я рос. 
Я менялся.
Но ожидание оставалось 💖`,
  
`В этой жизни я даже не знал,
что встречу человека,
который станет моим миром...
💗💗💗`,

`Я понял одну простую вещь...
Дом - это не стены.
Дом - это ты.
Ты - моё все ❤️ ты - мой мир ❤️`,

`Мы смеялись 😍
Мы молчали 😘
Мы просто были рядом моё солнышко 🥰`,

`Даже самые холодные ночи
стали тёплыми,
потому что ты рядом - мой смысл жизни 💗`,

`Спасибо тебе за то,
что ты есть в моей жизни.
Я хочу идти вперёд
только с тобой.
Я люблю тебя больше всего на свете ❤️`
];

// 👇 ДОБАВИЛИ МАССИВ КАРТИНОК
const images = [
  "/photo1.jpg",
  "/photo2.jpg",
  "/photo3.jpg",
  "/photo4.jpg",
  "/photo5.jpg",
  "/photo6.jpg",
  "/photo7.jpg",
  "/photo8.jpg"
];

function Typewriter({ text }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let i = 0;
    setDisplayed("");
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 45);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <div style={{
      whiteSpace: "pre-line",
      fontSize: "26px",
      lineHeight: "1.6"
    }}>
      {displayed}
    </div>
  );
}

function Snow() {
  useEffect(() => {
    const interval = setInterval(() => {
      const snow = document.createElement("div");
      snow.innerText = "💗";
      snow.style.position = "fixed";
      snow.style.left = Math.random() * 100 + "vw";
      snow.style.top = "-10px";
      snow.style.fontSize = "16px";
      snow.style.opacity = Math.random();
      snow.style.animation = "fall 6s linear forwards";
      document.body.appendChild(snow);

      setTimeout(() => snow.remove(), 6000);
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return null;
}

function HeartsExplosion() {
  useEffect(() => {
    const colors = ["#ff6b81", "#ff4d6d", "#ff85a2"]; // нежные розово-красные оттенки
    const symbols = ["💖", "🥰", "💗"];

    for (let i = 0; i < 40; i++) {
      const heart = document.createElement("div");
      const color = colors[Math.floor(Math.random() * colors.length)];
      const symbol = symbols[Math.floor(Math.random() * symbols.length)];
      const size = Math.random() * 10 + 20; // 20-30px

      heart.innerText = symbol;
      heart.style.position = "fixed";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.bottom = "0";
      heart.style.fontSize = size + "px";
      heart.style.color = color;
      heart.style.opacity = Math.random() * 0.5 + 0.5; // 0.5-1
      heart.style.pointerEvents = "none";
      heart.style.zIndex = 9999;
      heart.style.animation = `float ${2 + Math.random()}s linear forwards`; // 2-3 сек

      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), (2 + Math.random()) * 1000);
    }
  }, []);

  return null;
}
export default function App() {
  const [scene, setScene] = useState(0);
  const [explode, setExplode] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio(
      "/music.mp3"
    );
    audioRef.current.loop = true;
  }, []);

  const toggleMusic = () => {
    if (!musicOn) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
    setMusicOn(!musicOn);
  };

  const nextScene = () => {
    if (scene === scenes.length - 1) {
      setExplode(true);
    } else {
      setScene(scene + 1);
    }
  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      padding: "20px",
      background: "linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)",
      color: "white",
      overflow: "hidden"
    }}>

      <style>{`
        @keyframes fall {
          to { transform: translateY(110vh); }
        }

        @keyframes float {
          from { transform: translateY(0) scale(1); opacity:1;}
          to { transform: translateY(-200px) scale(1.5); opacity:0;}
        }

        button {
          padding: 12px 30px;
          border: none;
          border-radius: 30px;
          background: #ff4d6d;
          color: white;
          font-size: 18px;
          cursor: pointer;
          transition: 0.3s;
        }

        button:hover {
          transform: scale(1.05);
          background: #ff2e63;
        }
      `}</style>

      <Snow />
      {explode && <HeartsExplosion />}

      <button
        onClick={toggleMusic}
        style={{ position: "absolute", top: 20, right: 20 }}
      >
        {musicOn ? "🎵 Музыка" : "🔇 Музыка"}
      </button>

      <AnimatePresence mode="wait">
        <motion.div
          key={scene}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          {/* 👇 ВСТАВИЛИ КАРТИНКУ */}
          <img
            src={images[scene]}
            alt=""
            style={{
              width: "320px",
              height: "420px",
              objectFit: "cover",
              borderRadius: "20px",
              marginBottom: "30px",
              boxShadow: "0 10px 40px rgba(0,0,0,0.5)"
            }}
          />

          <Typewriter text={scenes[scene]} />
          <br /><br />

          <button onClick={nextScene}>
            {scene === scenes.length - 1 ? "Навсегда ❤️" : "Дальше"}
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}