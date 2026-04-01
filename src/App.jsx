import { useState, useEffect, useCallback, useRef, useMemo } from "react";

import foto1 from "./assets/photos/Foto1.jpg";
import foto2 from "./assets/photos/Foto2.jpg";
import foto3 from "./assets/photos/Foto3.jpg";
import foto4 from "./assets/photos/Foto4.jpg";
import foto5 from "./assets/photos/Foto5.jpg";
import foto6 from "./assets/photos/Foto6.jpg";
import foto7 from "./assets/photos/Foto7.jpg";
import foto8 from "./assets/photos/Foto8.jpg";
import foto9 from "./assets/photos/Foto9.jpg";
import foto10 from "./assets/photos/Foto10.jpg";
import foto11 from "./assets/photos/Foto11.jpg";
import foto12 from "./assets/photos/Foto12.jpg";
import foto13 from "./assets/photos/Foto13.jpg";
import foto14 from "./assets/photos/Foto14.jpg";
import foto15 from "./assets/photos/Foto15.jpg";
import foto16 from "./assets/photos/Foto16.jpg";
import foto17 from "./assets/photos/Foto17.jpg";
import foto18 from "./assets/photos/Foto18.jpg";
import foto19 from "./assets/photos/Foto19.jpg";
import foto20 from "./assets/photos/Foto20.jpg";
import foto21 from "./assets/photos/Foto21.jpg";
import foto22 from "./assets/photos/Foto22.jpg";
import foto23 from "./assets/photos/Foto23.jpg";
import foto24 from "./assets/photos/Foto24.jpg";
import foto25 from "./assets/photos/Foto25.jpg";
import foto26 from "./assets/photos/Foto26.jpg";
import foto27 from "./assets/photos/Foto27.jpg";
import foto28 from "./assets/photos/Foto28.jpg";
import foto29 from "./assets/photos/Foto29.jpg";
import foto30 from "./assets/photos/Foto30.jpg";
import foto31 from "./assets/photos/Foto31.jpg";
import foto32 from "./assets/photos/Foto32.jpg";
import foto33 from "./assets/photos/Foto33.jpg";
import foto34 from "./assets/photos/Foto34.jpg";
import foto35 from "./assets/photos/Foto35.jpg";
import foto36 from "./assets/photos/Foto36.jpg";
import foto37 from "./assets/photos/Foto37.jpg";
import foto38 from "./assets/photos/Foto38.jpg";
import foto39 from "./assets/photos/Foto39.jpg";
import foto40 from "./assets/photos/Foto40.jpg";
import foto41 from "./assets/photos/Foto41.jpg";
import foto42 from "./assets/photos/Foto42.jpg";
import foto43 from "./assets/photos/Foto43.jpg";
import foto44 from "./assets/photos/Foto44.jpg";
import foto45 from "./assets/photos/Foto45.jpg";
import foto46 from "./assets/photos/Foto46.jpg";
import foto47 from "./assets/photos/Foto47.jpg";
import foto48 from "./assets/photos/Foto48.jpg";
import foto49 from "./assets/photos/Foto49.jpg";
import foto50 from "./assets/photos/Foto50.jpg";
import foto51 from "./assets/photos/Foto51.jpg";
import foto52 from "./assets/photos/Foto52.jpg";
import foto53 from "./assets/photos/Foto53.jpg";
import foto54 from "./assets/photos/Foto54.jpg";
import foto55 from "./assets/photos/Foto55.jpg";
import foto56 from "./assets/photos/Foto56.jpg";
import foto57 from "./assets/photos/Foto57.jpg";
import foto58 from "./assets/photos/Foto58.jpg";


/* ============================================================
   🐰💕 BUNNY DA LIV — Jogo Presente para Liv
   Um mundo interativo feito com muito carinho.

   COMO ADICIONAR FotoS DA LIV:
   ─────────────────────────────────────────────────────────────
   1. Coloque as Fotos em: /src/assets/photos/Foto1.jpg, Foto2.jpg ...
   2. No componente <CustomizeScreen>, localize os comentários:
      // 📸 Foto DA LIV #1 — substitua aqui
   3. Troque o placeholder div por:
      <img src="/assets/photos/Foto1.jpg" alt="Liv"
           style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:16}} />
   ─────────────────────────────────────────────────────────────
   COMO EDITAR TEXTOS:
   - Mensagens especiais: array MESSAGES (~linha 520)
   - Nome padrão do coelhinho: useState('Coco') no App
   - Texto intro: IntroScreen (~linha 280)
   ─────────────────────────────────────────────────────────────
   COMO RODAR LOCALMENTE:
   npm create vite@latest bunny-da-liv -- --template react
   cd bunny-da-liv && npm install
   Substitua src/App.jsx pelo conteúdo deste arquivo
   npm run dev
   ============================================================ */

// ─── Injeção de Fontes Google ───────────────────────────────
if (!document.getElementById("bunny-fonts")) {
  const l = document.createElement("link");
  l.id = "bunny-fonts";
  l.rel = "stylesheet";
  l.href =
    "https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Pacifico&family=Dancing+Script:wght@500;600;700&display=swap";
  document.head.appendChild(l);
}

// ─── CSS Global ──────────────────────────────────────────────
if (!document.getElementById("bunny-styles")) {
  const s = document.createElement("style");
  s.id = "bunny-styles";
  s.textContent = `
    *, *::before, *::after { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    html, body { margin:0; padding:0; overflow:hidden; height:100%; }

    @keyframes float {
      0%,100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-14px) rotate(1.5deg); }
    }
    @keyframes floatSlow {
      0%,100% { transform: translateY(0px) rotate(0deg); }
      33% { transform: translateY(-8px) rotate(4deg); }
      66% { transform: translateY(-4px) rotate(-3deg); }
    }
    @keyframes fadeInUp {
      from { opacity:0; transform:translateY(28px) scale(0.97); }
      to { opacity:1; transform:translateY(0) scale(1); }
    }
    @keyframes fadeIn {
      from { opacity:0; transform:scale(0.96); }
      to { opacity:1; transform:scale(1); }
    }
    @keyframes slideUp {
      from { opacity:0; transform:translateY(60px); }
      to { opacity:1; transform:translateY(0); }
    }
    @keyframes popIn {
      0% { transform:scale(0) rotate(-10deg); opacity:0; }
      65% { transform:scale(1.15) rotate(3deg); opacity:1; }
      100% { transform:scale(1) rotate(0deg); opacity:1; }
    }
    @keyframes wiggle {
      0%,100% { transform:rotate(0deg) scale(1); }
      15% { transform:rotate(-10deg) scale(1.08); }
      30% { transform:rotate(9deg) scale(1.06); }
      45% { transform:rotate(-7deg) scale(1.04); }
      60% { transform:rotate(6deg) scale(1.02); }
      75% { transform:rotate(-3deg) scale(1.01); }
    }
    @keyframes heartFloat {
      0% { transform:translateY(0) scale(0.5); opacity:0; }
      20% { opacity:1; transform:translateY(-12px) scale(1.3); }
      100% { transform:translateY(-75px) scale(0.7); opacity:0; }
    }
    @keyframes twinkle {
      0%,100% { opacity:0.2; transform:scale(0.7); }
      50% { opacity:1; transform:scale(1); }
    }
    @keyframes pulse {
      0%,100% { transform:scale(1); }
      50% { transform:scale(1.06); }
    }
    @keyframes shimmer {
      0% { background-position:-200% center; }
      100% { background-position:200% center; }
    }
    @keyframes glow {
      0%,100% { box-shadow:0 0 12px rgba(255,133,161,0.4); }
      50% { box-shadow:0 0 28px rgba(255,133,161,0.8), 0 0 50px rgba(255,183,197,0.3); }
    }
    @keyframes fallDown {
      0% { top:-70px; opacity:1; }
      88% { opacity:1; }
      100% { top:108%; opacity:0; }
    }
    @keyframes starBurst {
      0% { transform:scale(0) rotate(0deg); opacity:1; }
      100% { transform:scale(1.5) rotate(180deg); opacity:0; }
    }
    @keyframes screenEnter {
      from { opacity:0; transform:scale(0.97) translateY(12px); }
      to { opacity:1; transform:scale(1) translateY(0); }
    }

    .screen-enter { animation: screenEnter 0.45s cubic-bezier(0.34,1.2,0.64,1) forwards; }

    .memory-card { perspective:900px; cursor:pointer; }
    .mc-inner {
      transition: transform 0.4s cubic-bezier(0.4,0,0.2,1);
      transform-style: preserve-3d;
      position:relative; width:100%; height:100%;
    }
    .mc-inner.flipped { transform:rotateY(180deg); }
    .mc-face {
      position:absolute; inset:0;
      backface-visibility:hidden;
      -webkit-backface-visibility:hidden;
      display:flex; align-items:center; justify-content:center;
      border-radius:14px;
    }
    .mc-back { transform:rotateY(180deg); }
    button { cursor:pointer; border:none; outline:none; font-family:inherit; }
    input { font-family:'Nunito',sans-serif; }
  `;
  document.head.appendChild(s);
}

// ─── Paleta ──────────────────────────────────────────────────
const C = {
  pinkPale:  "#FFE4EE",
  pinkLight: "#FFD0DF",
  pink:      "#FFB7C5",
  pinkMed:   "#FF85A1",
  pinkDeep:  "#E8607A",
  pinkDark:  "#C94060",
  lilacPale: "#F0ECFF",
  lilacLight:"#E4DCF5",
  lilac:     "#C9B8E8",
  lilacMed:  "#A891D8",
  purple:    "#7C6FA0",
  cream:     "#FFF8F0",
  creamWarm: "#FFE8D6",
  tan:       "#F5DFC0",
  blackBun:  "#2D2B3D",
  charcoal:  "#3D3B4F",
  slate:     "#5A5770",
  gold:      "#FFD166",
  goldDeep:  "#F4A900",
  white:     "#FFFFFF",
  textDark:  "#4A3F5C",
  textMid:   "#7B6E8E",
  textLight: "#A095B5",
  mint:      "#B8E8D0",
  mintLight: "#E0F5EC",
  sky:       "#A8D4F5",
};

// ─── Pink Bunny SVG ──────────────────────────────────────────
function PinkBunny({ size = 160, floating = false, tappable = false, onTap }) {
  const [wiggling, setWiggling] = useState(false);

  const handleTap = useCallback(() => {
    if (!tappable) return;
    setWiggling(true);
    setTimeout(() => setWiggling(false), 700);
    onTap && onTap();
  }, [tappable, onTap]);

  return (
    <div
      onClick={handleTap}
      style={{
        width: size, height: size * 1.22,
        display: "inline-block",
        userSelect: "none",
        cursor: tappable ? "pointer" : "default",
        animation: wiggling
          ? "wiggle 0.65s ease-in-out"
          : floating
          ? "float 3.2s ease-in-out infinite"
          : undefined,
        filter: wiggling ? `drop-shadow(0 0 18px ${C.pinkMed}CC)` : undefined,
        transition: "filter 0.3s ease",
      }}
    >
      <svg viewBox="0 0 100 122" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        {/* Shadow */}
        <ellipse cx="50" cy="119" rx="23" ry="5" fill="rgba(0,0,0,0.07)" />
        {/* Left ear */}
        <ellipse cx="33" cy="22" rx="11.5" ry="25" fill="#FFC0CB" transform="rotate(-9 33 22)" />
        <ellipse cx="33" cy="22" rx="6.5" ry="18" fill="#FF8FA3" transform="rotate(-9 33 22)" />
        {/* Right ear */}
        <ellipse cx="67" cy="22" rx="11.5" ry="25" fill="#FFC0CB" transform="rotate(9 67 22)" />
        <ellipse cx="67" cy="22" rx="6.5" ry="18" fill="#FF8FA3" transform="rotate(9 67 22)" />
        {/* Body */}
        <ellipse cx="50" cy="93" rx="28" ry="27" fill="#FFD6E0" />
        {/* Belly */}
        <ellipse cx="50" cy="97" rx="16" ry="18" fill="#FFE8EE" />
        {/* Head */}
        <circle cx="50" cy="59" r="29" fill="#FFB7C5" />
        {/* Eye whites */}
        <circle cx="40" cy="55" r="7.5" fill="white" />
        <circle cx="60" cy="55" r="7.5" fill="white" />
        {/* Pupils */}
        <circle cx="41" cy="56" r="4.5" fill={C.blackBun} />
        <circle cx="61" cy="56" r="4.5" fill={C.blackBun} />
        {/* Tiny pupils */}
        <circle cx="42" cy="56.5" r="2" fill="#1A1826" />
        <circle cx="62" cy="56.5" r="2" fill="#1A1826" />
        {/* Eye shines */}
        <circle cx="43.5" cy="53.5" r="2" fill="white" />
        <circle cx="40.5" cy="57.5" r="1.1" fill="rgba(255,255,255,0.65)" />
        <circle cx="63.5" cy="53.5" r="2" fill="white" />
        <circle cx="60.5" cy="57.5" r="1.1" fill="rgba(255,255,255,0.65)" />
        {/* Nose */}
        <ellipse cx="50" cy="63" rx="4.5" ry="3.2" fill="#FF8FA3" />
        {/* Cheeks */}
        <circle cx="36" cy="64" r="8.5" fill="#FF8FA3" opacity="0.28" />
        <circle cx="64" cy="64" r="8.5" fill="#FF8FA3" opacity="0.28" />
        {/* Smile */}
        <path d="M46.5 66.5 Q50 71 53.5 66.5" fill="none" stroke="#FF8FA3" strokeWidth="1.8" strokeLinecap="round" />
        {/* Whiskers */}
        <line x1="24" y1="62" x2="42" y2="63.5" stroke="#FF8FA3" strokeWidth="0.9" opacity="0.55" />
        <line x1="24" y1="66" x2="42" y2="65" stroke="#FF8FA3" strokeWidth="0.9" opacity="0.55" />
        <line x1="76" y1="62" x2="58" y2="63.5" stroke="#FF8FA3" strokeWidth="0.9" opacity="0.55" />
        <line x1="76" y1="66" x2="58" y2="65" stroke="#FF8FA3" strokeWidth="0.9" opacity="0.55" />
        {/* Tail */}
        <circle cx="76" cy="91" r="11" fill="white" />
        <circle cx="76" cy="91" r="8" fill="#FFE8EE" />
        {/* Paws */}
        <ellipse cx="35" cy="113" rx="12" ry="7.5" fill="#FFD6E0" />
        <ellipse cx="65" cy="113" rx="12" ry="7.5" fill="#FFD6E0" />
        {/* Toe lines */}
        <line x1="31" y1="115" x2="31" y2="117" stroke="#FF8FA3" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <line x1="35" y1="116" x2="35" y2="118" stroke="#FF8FA3" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <line x1="39" y1="115" x2="39" y2="117" stroke="#FF8FA3" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <line x1="61" y1="115" x2="61" y2="117" stroke="#FF8FA3" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <line x1="65" y1="116" x2="65" y2="118" stroke="#FF8FA3" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <line x1="69" y1="115" x2="69" y2="117" stroke="#FF8FA3" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      </svg>
    </div>
  );
}

// ─── Black Bunny SVG ─────────────────────────────────────────
function BlackBunny({ size = 160, floating = false }) {
  return (
    <div
      style={{
        width: size, height: size * 1.22,
        display: "inline-block",
        userSelect: "none",
        animation: floating ? "float 3.8s ease-in-out infinite 0.6s" : undefined,
      }}
    >
      <svg viewBox="0 0 100 122" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        {/* Shadow */}
        <ellipse cx="50" cy="119" rx="23" ry="5" fill="rgba(0,0,0,0.13)" />
        {/* Left ear */}
        <ellipse cx="33" cy="22" rx="11.5" ry="25" fill={C.blackBun} transform="rotate(-9 33 22)" />
        <ellipse cx="33" cy="22" rx="6.5" ry="18" fill={C.slate} transform="rotate(-9 33 22)" />
        {/* Right ear */}
        <ellipse cx="67" cy="22" rx="11.5" ry="25" fill={C.blackBun} transform="rotate(9 67 22)" />
        <ellipse cx="67" cy="22" rx="6.5" ry="18" fill={C.slate} transform="rotate(9 67 22)" />
        {/* Body */}
        <ellipse cx="50" cy="93" rx="28" ry="27" fill={C.charcoal} />
        {/* Belly patch */}
        <ellipse cx="50" cy="97" rx="15" ry="17" fill={C.slate} opacity="0.45" />
        {/* Head */}
        <circle cx="50" cy="59" r="29" fill={C.blackBun} />
        {/* Eye whites */}
        <circle cx="40" cy="55" r="7.5" fill="white" />
        <circle cx="60" cy="55" r="7.5" fill="white" />
        {/* Blue pupils */}
        <circle cx="41" cy="56" r="4.5" fill="#5B9BD5" />
        <circle cx="61" cy="56" r="4.5" fill="#5B9BD5" />
        {/* Deep pupils */}
        <circle cx="42" cy="56.5" r="2.2" fill="#1A5FA8" />
        <circle cx="62" cy="56.5" r="2.2" fill="#1A5FA8" />
        {/* Eye shines */}
        <circle cx="43.5" cy="53.5" r="2" fill="white" />
        <circle cx="40" cy="57.5" r="1.1" fill="rgba(255,255,255,0.6)" />
        <circle cx="63.5" cy="53.5" r="2" fill="white" />
        <circle cx="60" cy="57.5" r="1.1" fill="rgba(255,255,255,0.6)" />
        {/* Pink nose */}
        <ellipse cx="50" cy="63" rx="4.5" ry="3.2" fill="#FF8FA3" />
        {/* Subtle cheeks */}
        <circle cx="36" cy="64" r="8" fill="#FF8FA3" opacity="0.12" />
        <circle cx="64" cy="64" r="8" fill="#FF8FA3" opacity="0.12" />
        {/* Smile */}
        <path d="M46.5 66.5 Q50 71 53.5 66.5" fill="none" stroke={C.slate} strokeWidth="1.8" strokeLinecap="round" />
        {/* Whiskers */}
        <line x1="24" y1="62" x2="42" y2="63.5" stroke={C.slate} strokeWidth="0.9" opacity="0.65" />
        <line x1="24" y1="66" x2="42" y2="65" stroke={C.slate} strokeWidth="0.9" opacity="0.65" />
        <line x1="76" y1="62" x2="58" y2="63.5" stroke={C.slate} strokeWidth="0.9" opacity="0.65" />
        <line x1="76" y1="66" x2="58" y2="65" stroke={C.slate} strokeWidth="0.9" opacity="0.65" />
        {/* White star accent */}
        <text x="60" y="43" fontSize="9" opacity="0.55" fill="white">✦</text>
        {/* Tail */}
        <circle cx="76" cy="91" r="11" fill="#D0D0E5" />
        <circle cx="76" cy="91" r="8" fill="#E8E8F5" />
        {/* Paws */}
        <ellipse cx="35" cy="113" rx="12" ry="7.5" fill={C.charcoal} />
        <ellipse cx="65" cy="113" rx="12" ry="7.5" fill={C.charcoal} />
        {/* Toe lines */}
        <line x1="31" y1="115" x2="31" y2="117" stroke={C.slate} strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        <line x1="35" y1="116" x2="35" y2="118" stroke={C.slate} strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        <line x1="39" y1="115" x2="39" y2="117" stroke={C.slate} strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        <line x1="61" y1="115" x2="61" y2="117" stroke={C.slate} strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        <line x1="65" y1="116" x2="65" y2="118" stroke={C.slate} strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        <line x1="69" y1="115" x2="69" y2="117" stroke={C.slate} strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      </svg>
    </div>
  );
}

// ─── Partículas Flutuantes ───────────────────────────────────
function FloatingParticles({ count = 12, type = "hearts" }) {
  const hearts  = ["💕","💗","💖","💝"];
  const stars   = ["✨","⭐","💫","🌟"];
  const mixed   = ["💕","✨","🌸","⭐","💫","🌙"];
  const symbols = type === "hearts" ? hearts : type === "stars" ? stars : mixed;

  const items = useRef(
    Array.from({ length: count }, (_, i) => ({
      sym: symbols[i % symbols.length],
      left: Math.random() * 95,
      top:  Math.random() * 90,
      size: 11 + Math.random() * 13,
      dur:  3.5 + Math.random() * 3,
      del:  Math.random() * 4,
      op:   0.3 + Math.random() * 0.45,
    }))
  ).current;

  return (
    <div style={{ position:"absolute", inset:0, pointerEvents:"none", overflow:"hidden", zIndex:0 }}>
      {items.map((p, i) => (
        <div key={i} style={{
          position:"absolute", left:`${p.left}%`, top:`${p.top}%`,
          fontSize: p.size,
          animation:`floatSlow ${p.dur}s ease-in-out infinite ${p.del}s`,
          opacity: p.op,
        }}>{p.sym}</div>
      ))}
    </div>
  );
}

// ─── Burst de Faíscas ao Tocar ───────────────────────────────
function SparkleBurst({ x, y, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 900); return () => clearTimeout(t); }, [onDone]);
  const syms = ["💕","✨","🌸","⭐","💗"];
  return (
    <div style={{ position:"fixed", left:x, top:y, pointerEvents:"none", zIndex:1000 }}>
      {Array.from({ length: 7 }, (_, i) => {
        const a = (i / 7) * Math.PI * 2;
        const d = 28 + Math.random() * 28;
        return (
          <div key={i} style={{
            position:"absolute",
            fontSize: 14 + Math.random() * 8,
            left: Math.cos(a) * d,
            top:  Math.sin(a) * d,
            animation:`heartFloat ${0.7 + i * 0.04}s ease-out forwards`,
          }}>{syms[i % syms.length]}</div>
        );
      })}
    </div>
  );
}

// ─── Botão Fofo ──────────────────────────────────────────────
function BunnyBtn({ children, onClick, variant = "pink", sx = {} }) {
  const [down, setDown] = useState(false);
  const variants = {
    pink:    { bg:`linear-gradient(135deg,${C.pinkMed},${C.pinkDeep})`, color:"white", shadow:`0 6px 22px rgba(232,96,122,0.42)` },
    lilac:   { bg:`linear-gradient(135deg,${C.lilac},${C.lilacMed})`, color:"white", shadow:`0 6px 22px rgba(168,145,216,0.42)` },
    gold:    { bg:`linear-gradient(135deg,${C.gold},${C.goldDeep})`, color:C.textDark, shadow:`0 6px 22px rgba(244,169,0,0.42)` },
    ghost:   { bg:"rgba(255,255,255,0.85)", color:C.pinkDeep, shadow:`0 4px 16px rgba(255,133,161,0.18)`, border:`2px solid ${C.pinkMed}` },
    dark:    { bg:`linear-gradient(135deg,${C.charcoal},${C.blackBun})`, color:"white", shadow:`0 6px 22px rgba(45,43,61,0.38)` },
  };
  const v = variants[variant] || variants.pink;
  return (
    <button
      onPointerDown={() => setDown(true)}
      onPointerUp={() => setDown(false)}
      onPointerLeave={() => setDown(false)}
      onClick={onClick}
      style={{
        background: v.bg, color: v.color,
        boxShadow: v.shadow, border: v.border || "none",
        padding:"14px 28px", borderRadius:50,
        fontSize:16, fontFamily:"'Nunito',sans-serif", fontWeight:800,
        letterSpacing:"0.3px",
        transform: down ? "scale(0.93)" : "scale(1)",
        transition:"transform 0.12s ease, box-shadow 0.2s ease",
        minHeight:50, cursor:"pointer",
        ...sx,
      }}
    >{children}</button>
  );
}

// ─── Fundo / Layout ──────────────────────────────────────────
function Screen({ bg = "pink", children, style: sx }) {
  const bgs = {
    pink:  `radial-gradient(ellipse at 35% 20%, ${C.pinkPale} 0%, ${C.cream} 45%, ${C.lilacPale} 100%)`,
    lilac: `radial-gradient(ellipse at 55% 15%, ${C.lilacPale} 0%, ${C.cream} 50%, ${C.pinkPale} 100%)`,
    magic: `radial-gradient(ellipse at 30% 25%, ${C.pinkPale} 0%, ${C.lilacPale} 50%, #D4E8FF 100%)`,
    night: `radial-gradient(ellipse at 50% 0%, #3D3B4F 0%, ${C.blackBun} 60%, #1A1826 100%)`,
    game:  `radial-gradient(ellipse at 50% 5%, ${C.lilacPale} 0%, ${C.mintLight} 60%, ${C.cream} 100%)`,
  };
  return (
    <div style={{
      position:"fixed", inset:0,
      background: bgs[bg] || bgs.pink,
      fontFamily:"'Nunito',sans-serif",
      overflow:"hidden",
      display:"flex", flexDirection:"column",
      alignItems:"center",
      userSelect:"none",
      ...sx,
    }}>{children}</div>
  );
}

// ─── Back Button ─────────────────────────────────────────────
function BackBtn({ onClick }) {
  return (
    <button onClick={onClick} style={{
      background:"rgba(255,255,255,0.85)", border:`2px solid ${C.pinkLight}`,
      borderRadius:50, width:46, height:46, fontSize:20,
      display:"flex", alignItems:"center", justifyContent:"center",
      cursor:"pointer", boxShadow:`0 3px 12px rgba(255,183,197,0.3)`,
      flexShrink:0,
    }}>←</button>
  );
}

// ═══════════════════════════════════════════════════════════════
// TELA 1 — INTRO
// ═══════════════════════════════════════════════════════════════
function IntroScreen({ onNext }) {
  const [phase, setPhase] = useState(0);
  useEffect(() => { const t = setTimeout(() => setPhase(1), 300); return () => clearTimeout(t); }, []);

  return (
    <Screen bg="pink">
      <FloatingParticles count={13} type="hearts" />

      {/* Bolhas decorativas */}
      <div style={{ position:"absolute", top:-90, right:-90, width:280, height:280, borderRadius:"50%",
        background:`radial-gradient(circle, ${C.pinkLight}AA, transparent)` }} />
      <div style={{ position:"absolute", bottom:-70, left:-70, width:230, height:230, borderRadius:"50%",
        background:`radial-gradient(circle, ${C.lilacLight}AA, transparent)` }} />

      <div style={{
        position:"relative", zIndex:1,
        width:"100%", maxWidth:420,
        height:"100%",
        display:"flex", flexDirection:"column",
        alignItems:"center", justifyContent:"center",
        padding:"20px 24px", gap:0,
      }}>

        {/* Decoração topo */}
        <div style={{ fontSize:26, marginBottom:6, animation:"twinkle 2.2s ease-in-out infinite", opacity: phase?1:0, transition:"opacity 0.4s" }}>
          ✨ &nbsp; 🌸 &nbsp; ✨
        </div>

        {/* Título */}
        <div style={{
          fontFamily:"'Pacifico',cursive",
          fontSize:"clamp(40px,10vw,58px)",
          color: C.pinkDeep,
          textShadow:`0 3px 14px rgba(232,96,122,0.3)`,
          lineHeight:1.15, textAlign:"center",
          animation: phase ? "fadeInUp 0.85s cubic-bezier(0.34,1.3,0.64,1) forwards" : undefined,
          opacity:0,
          marginBottom:2,
        }}>
          Bunny da Liv
        </div>

        {/* Subtítulo */}
        <div style={{
          fontFamily:"'Dancing Script',cursive",
          fontSize:"clamp(17px,4.5vw,23px)",
          color: C.lilacMed, textAlign:"center",
          animation: phase ? "fadeInUp 0.8s cubic-bezier(0.34,1.2,0.64,1) 0.18s forwards" : undefined,
          opacity:0, marginBottom:14,
        }}>
          um presente feito com muito carinho 💕
        </div>

        {/* Bunny principal */}
        <div style={{
          animation: phase ? "fadeInUp 0.8s ease-out 0.32s forwards" : undefined,
          opacity:0, marginBottom:10,
        }}>
          <PinkBunny size={185} floating={true} />
        </div>

        {/* Mensagem */}
        <div style={{
          fontFamily:"'Nunito',sans-serif",
          fontSize:"clamp(14px,3.8vw,17px)",
          color: C.textMid, textAlign:"center",
          maxWidth:290, lineHeight:1.65,
          animation: phase ? "fadeInUp 0.75s ease-out 0.48s forwards" : undefined,
          opacity:0, marginBottom:26,
          padding:"0 8px",
        }}>
          Olá, Liv! 🐰<br/>
          Este mundinho foi criado<br/>
          <em>especialmente</em> para você 🌸
        </div>

        {/* CTA */}
        <div style={{
          animation: phase ? "fadeInUp 0.7s ease-out 0.62s forwards" : undefined,
          opacity:0,
        }}>
          <BunnyBtn onClick={onNext} variant="pink" sx={{ fontSize:18, padding:"16px 38px",
            animation:"glow 2.5s ease-in-out infinite 1.5s" }}>
            ✨ Entrar no mundinho
          </BunnyBtn>
        </div>

        <div style={{ marginTop:16, fontSize:21, animation:"floatSlow 2.5s ease-in-out infinite", opacity:0.55 }}>
          🥕 &nbsp; 🐾 &nbsp; 🌸
        </div>

      </div>
    </Screen>
  );
}

// ═══════════════════════════════════════════════════════════════
// TELA 2 — DOIS COELHINHOS
// ═══════════════════════════════════════════════════════════════
function TwoBunniesScreen({ onNext }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 500);
    const t2 = setTimeout(() => setStep(2), 1100);
    const t3 = setTimeout(() => setStep(3), 1700);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <Screen bg="magic">
      <FloatingParticles count={10} type="stars" />

      {/* Lua */}
      <div style={{ position:"absolute", top:24, right:28, fontSize:38, opacity:0.45,
        animation:"floatSlow 5s ease-in-out infinite" }}>🌙</div>
      {/* Estrelas */}
      {["✦","✦","✦","✦"].map((s,i) => (
        <div key={i} style={{
          position:"absolute", fontSize:10+i*3,
          top:`${12+i*15}%`, left:`${8+i*22}%`,
          color: C.gold, opacity:0.45,
          animation:`twinkle ${2+i*0.4}s ease-in-out infinite ${i*0.25}s`,
        }}>{s}</div>
      ))}

      <div style={{
        position:"relative", zIndex:1,
        width:"100%", maxWidth:420, height:"100%",
        display:"flex", flexDirection:"column",
        alignItems:"center", justifyContent:"center",
        padding:"20px 24px", gap:0,
      }}>

        {/* Título */}
        <div style={{
          fontFamily:"'Dancing Script',cursive",
          fontSize:"clamp(20px,5.2vw,28px)",
          color: C.purple, textAlign:"center",
          marginBottom:12,
          animation:"fadeInUp 0.8s ease-out forwards",
        }}>
          dois coelhinhos muito especiais ✨
        </div>

        {/* Par de bunnies */}
        <div style={{
          display:"flex", alignItems:"flex-end", justifyContent:"center",
          gap:6,
          animation: step >= 1 ? "fadeIn 0.7s ease-out forwards" : undefined,
          opacity: step >= 1 ? 1 : 0,
        }}>
          {/* Rosa */}
          <div style={{ textAlign:"center" }}>
            <PinkBunny size={148} floating={true} />
            <div style={{
              fontFamily:"'Pacifico',cursive", fontSize:15,
              color: C.pinkDeep, marginTop:2,
              animation: step>=2?"popIn 0.5s ease-out forwards":undefined, opacity:0,
            }}>💕 Lívia</div>
          </div>

          {/* Coração do meio */}
          <div style={{
            fontSize:34, marginBottom:58,
            animation:"pulse 1.6s ease-in-out infinite",
            filter:`drop-shadow(0 0 8px ${C.pinkMed})`,
          }}>💗</div>

          {/* Preto */}
          <div style={{ textAlign:"center" }}>
            <BlackBunny size={148} floating={true} />
            <div style={{
              fontFamily:"'Pacifico',cursive", fontSize:15,
              color: C.charcoal, marginTop:2,
              animation: step>=2?"popIn 0.5s ease-out 0.12s forwards":undefined, opacity:0,
            }}>🖤 Heitor</div>
          </div>
        </div>

        {/* Mensagem especial */}
        {step >= 2 && (
          <div style={{
            fontFamily:"'Nunito',sans-serif",
            fontSize:"clamp(14px,3.5vw,16px)",
            color: C.textDark, textAlign:"center",
            maxWidth:310, lineHeight:1.75,
            padding:"16px 22px",
            background:"rgba(255,255,255,0.72)",
            borderRadius:22,
            border:`2px solid ${C.pinkLight}`,
            boxShadow:`0 8px 32px rgba(255,183,197,0.22)`,
            animation:"fadeInUp 0.6s ease-out forwards",
            marginTop:14,
          }}>
            ✨ Dois coelhinhos,<br/>
            uma história linda,<br/>
            e muito amor para compartilhar. 💕
          </div>
        )}

        {/* Botão */}
        {step >= 3 && (
          <div style={{ marginTop:22, animation:"popIn 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards" }}>
            <BunnyBtn onClick={onNext} variant="lilac">🌸 Continuar</BunnyBtn>
          </div>
        )}

      </div>
    </Screen>
  );
}

// ═══════════════════════════════════════════════════════════════
// TELA 3 — HOME PRINCIPAL
// ═══════════════════════════════════════════════════════════════
function MainScreen({ onNav, bunnyName, bunnyColor }) {
  const [sparks, setSparks] = useState([]);
  const [taps, setTaps] = useState(0);
  const [loveMsg, setLoveMsg] = useState(false);

  const handleTap = useCallback((e) => {
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    const y = e.touches ? e.touches[0].clientY : e.clientY;
    const id = Date.now() + Math.random();
    setSparks(p => [...p, { id, x, y }]);
    setTaps(t => {
      const next = t + 1;
      if (next % 5 === 0) { setLoveMsg(true); setTimeout(() => setLoveMsg(false), 2200); }
      return next;
    });
  }, []);

  return (
    <Screen bg="pink">
      <FloatingParticles count={8} type="mixed" />
      {sparks.map(s => (
        <SparkleBurst key={s.id} x={s.x} y={s.y} onDone={() => setSparks(p => p.filter(x => x.id !== s.id))} />
      ))}

      {/* Top bar */}
      <div style={{
        position:"relative", zIndex:2, width:"100%", maxWidth:420,
        padding:"16px 20px 6px",
        display:"flex", justifyContent:"space-between", alignItems:"center",
      }}>
        <div style={{ fontFamily:"'Pacifico',cursive", fontSize:20, color:C.pinkDeep }}>
          Bunny da Liv 🐰
        </div>
        <div style={{
          background:"rgba(255,255,255,0.82)", borderRadius:20, padding:"6px 14px",
          fontSize:14, color:C.textMid, fontWeight:700,
          boxShadow:`0 3px 12px rgba(255,183,197,0.2)`,
        }}>🥕 ×{taps}</div>
      </div>

      {/* Área do coelhinho */}
      <div style={{
        flex:1, position:"relative", zIndex:1,
        display:"flex", flexDirection:"column",
        alignItems:"center", justifyContent:"center",
        width:"100%", maxWidth:420, gap:4,
      }}>
        {loveMsg && (
          <div style={{
            position:"absolute", top:"8%",
            fontFamily:"'Dancing Script',cursive",
            fontSize:27, color:C.pinkDeep,
            textShadow:`0 2px 10px rgba(232,96,122,0.38)`,
            animation:"fadeInUp 0.35s ease-out",
            pointerEvents:"none", textAlign:"center",
            zIndex:10,
          }}>✨ {bunnyName || "Coco"} te ama! 💕</div>
        )}

        <div style={{
          fontFamily:"'Dancing Script',cursive",
          fontSize:22, color:C.textLight, marginBottom:-10,
        }}>
          {bunnyName || "Coco"} 🐾
        </div>

        {/* Coelhinho interativo */}
        <div onClick={handleTap} style={{ cursor:"pointer" }}>
          {bunnyColor === "black"
            ? <BlackBunny size={205} floating={true} />
            : <PinkBunny size={205} floating={true} tappable onTap={() => {}} />
          }
        </div>

        <div style={{ fontFamily:"'Nunito',sans-serif", fontSize:13, color:C.textLight, opacity:0.7 }}>
          Toque no coelhinho! 🌸
        </div>
      </div>

      {/* Navegação */}
      <div style={{
        position:"relative", zIndex:2,
        width:"100%", maxWidth:420,
        padding:"8px 18px 22px",
        display:"grid", gridTemplateColumns:"1fr 1fr", gap:9,
      }}>
        <BunnyBtn onClick={() => onNav("customize")} variant="ghost" sx={{ fontSize:14, padding:"12px 12px" }}>
          🎨 Personalizar
        </BunnyBtn>
        <BunnyBtn onClick={() => onNav("minigames")} variant="lilac" sx={{ fontSize:14, padding:"12px 12px" }}>
          🎮 Mini-jogos
        </BunnyBtn>
        <BunnyBtn onClick={() => onNav("twobunnies")} variant="ghost" sx={{ fontSize:14, padding:"12px 12px" }}>
          💕 Os Dois
        </BunnyBtn>
        <BunnyBtn onClick={() => onNav("messages")} variant="gold" sx={{ fontSize:14, padding:"12px 12px" }}>
          💌 Mensagens
        </BunnyBtn>
      </div>
    </Screen>
  );
}

// ═══════════════════════════════════════════════════════════════
// TELA 4 — PERSONALIZAÇÃO
// ═══════════════════════════════════════════════════════════════
function CustomizeScreen({ onBack, bunnyName, setBunnyName, bunnyColor, setBunnyColor }) {
  const [localName, setLocalName] = useState(bunnyName || "Coco");
  const [saved, setSaved] = useState(false);

  const FotosLiv = [
    Foto1, Foto2, Foto3, Foto4, Foto5, Foto6, Foto7, Foto8, Foto9, Foto10,
    Foto11, Foto12, Foto13, Foto14, Foto15, Foto16, Foto17, Foto18, Foto19, Foto20,
    Foto21, Foto22, Foto23, Foto24, Foto25, Foto26, Foto27, Foto28, Foto29, Foto30,
    Foto31, Foto32, Foto33, Foto34, Foto35, Foto36, Foto37, Foto38, Foto39, Foto40,
    Foto41, Foto42, Foto43, Foto44, Foto45, Foto46, Foto47, Foto48, Foto49, Foto50,
    Foto51, Foto52, Foto53, Foto54, Foto55, Foto56, Foto57, Foto58
  ];

  const save = () => {
    setBunnyName(localName.trim() || "Coco");
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const colors = [
    { val:"pink",  label:"🌸 Rosa",  accent: C.pink },
    { val:"black", label:"🖤 Preto", accent: C.charcoal },
  ];

  return (
    <Screen bg="magic">
      <FloatingParticles count={6} type="stars" />
      <div style={{
        position:"relative", zIndex:1,
        width:"100%", maxWidth:420, height:"100%",
        display:"flex", flexDirection:"column", overflow:"auto",
      }}>
        {/* Header */}
        <div style={{ padding:"16px 20px 0", display:"flex", alignItems:"center", gap:12 }}>
          <BackBtn onClick={onBack} />
          <div style={{ fontFamily:"'Pacifico',cursive", fontSize:22, color:C.pinkDeep }}>Personalizar 🎨</div>
        </div>

        <div style={{ padding:"14px 20px 30px", display:"flex", flexDirection:"column", gap:18 }}>

          {/* Preview */}
          <div style={{
            display:"flex", justifyContent:"center",
            background:"rgba(255,255,255,0.65)",
            borderRadius:26, padding:18,
            border:`2px solid ${C.pinkLight}`,
            boxShadow:`0 6px 24px rgba(255,183,197,0.18)`,
          }}>
            {bunnyColor === "black"
              ? <BlackBunny size={145} floating={true} />
              : <PinkBunny  size={145} floating={true} />
            }
          </div>

          {/* Nome */}
          <div>
            <label style={{ display:"block", fontWeight:800, fontSize:15, color:C.textDark, marginBottom:8 }}>
              🐾 Nome do coelhinho
            </label>
            <input
              value={localName}
              onChange={e => setLocalName(e.target.value)}
              placeholder="Dê um nome fofo..."
              maxLength={20}
              style={{
                width:"100%", padding:"14px 18px",
                borderRadius:16, border:`2px solid ${C.pink}`,
                fontSize:16, color:C.textDark,
                background:"rgba(255,255,255,0.92)",
                outline:"none", display:"block",
              }}
            />
          </div>

          {/* Cor */}
          <div>
            <div style={{ fontWeight:800, fontSize:15, color:C.textDark, marginBottom:10 }}>🎨 Cor do coelhinho</div>
            <div style={{ display:"flex", gap:10 }}>
              {colors.map(opt => (
                <button key={opt.val} onClick={() => setBunnyColor(opt.val)} style={{
                  flex:1, padding:"13px 8px",
                  borderRadius:15,
                  border: bunnyColor === opt.val ? `3px solid ${C.pinkDeep}` : `2px solid ${C.pinkLight}`,
                  background: bunnyColor === opt.val ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.7)",
                  fontFamily:"'Nunito',sans-serif", fontSize:14, fontWeight:700,
                  color: C.textDark, cursor:"pointer",
                  transform: bunnyColor === opt.val ? "scale(1.04)" : "scale(1)",
                  transition:"all 0.2s ease",
                  boxShadow: bunnyColor === opt.val ? `0 4px 14px rgba(232,96,122,0.22)` : "none",
                }}>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* ════════════════════════════════════════════════════
              📸  GALERIA DE FotoS DA LIV
              ════════════════════════════════════════════════════
              COMO ADICIONAR AS FotoS:
              1. Coloque os arquivos em: /src/assets/photos/
                 (Foto1.jpg, Foto2.jpg, Foto3.jpg ...)
              2. No topo do arquivo, adicione os imports:
                 import Foto1 from './assets/photos/Foto1.jpg';
                 import Foto2 from './assets/photos/Foto2.jpg';
                 ... (repita para cada Foto)
              3. Substitua cada div placeholder abaixo por:
                 <img src={Foto1} alt="Liv"
                   style={{width:'100%',height:'100%',
                           objectFit:'cover',borderRadius:14}} />
              ════════════════════════════════════════════════════ */}
<div>
  <div style={{ fontWeight: 800, fontSize: 15, color: C.textDark, marginBottom: 10 }}>
    📸 Galeria da Liv
  </div>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 10,
      maxHeight: 300,
      overflowY: "auto",
      paddingRight: 4,
    }}
  >
    {FotosLiv.map((Foto, i) => (
      <div
        key={i}
        style={{
          aspectRatio: "1",
          borderRadius: 14,
          overflow: "hidden",
          border: `2px solid ${C.pinkLight}`,
          boxShadow: `0 4px 14px rgba(255,183,197,0.18)`,
          background: "rgba(255,255,255,0.8)",
        }}
      >
        <img
          src={Foto}
          alt={`Foto ${i + 1}`}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>
    ))}
  </div>
</div>

          {/* Salvar */}
          <BunnyBtn onClick={save} variant={saved?"gold":"pink"} sx={{ width:"100%", fontSize:16 }}>
            {saved ? "✅ Salvo com carinho!" : "💾 Salvar alterações"}
          </BunnyBtn>

        </div>
      </div>
    </Screen>
  );
}

// ═══════════════════════════════════════════════════════════════
// TELA 5 — HUB DE MINI-JOGOS
// ═══════════════════════════════════════════════════════════════
function MiniGamesHub({ onBack, onGame }) {
  const games = [
    { id:"memory", icon:"🧩", title:"Jogo da Memória", desc:"Encontre todos os pares fofos!", color:C.lilacPale, variant:"lilac" },
    { id:"carrot", icon:"🥕", title:"Caça à Cenoura",  desc:"Colete as cenouras caindo!",     color:C.creamWarm,  variant:"gold"  },
    { id:"tap",    icon:"💕", title:"Toque Rápido",    desc:"Toque nos corações e flores!",   color:C.pinkPale,   variant:"pink"  },
  ];

  return (
    <Screen bg="game">
      <FloatingParticles count={7} type="stars" />
      <div style={{ position:"relative", zIndex:1, width:"100%", maxWidth:420, height:"100%", display:"flex", flexDirection:"column" }}>

        <div style={{ padding:"16px 20px", display:"flex", alignItems:"center", gap:12 }}>
          <BackBtn onClick={onBack} />
          <div style={{ fontFamily:"'Pacifico',cursive", fontSize:22, color:C.pinkDeep }}>Mini-jogos 🎮</div>
        </div>

        <div style={{ flex:1, padding:"0 20px", display:"flex", flexDirection:"column", gap:14, justifyContent:"center" }}>
          {games.map((g, i) => (
            <button key={g.id} onClick={() => onGame(g.id)} style={{
              width:"100%",
              background:"rgba(255,255,255,0.88)",
              border:`2px solid ${C.pinkLight}`,
              borderRadius:22, padding:"18px 20px",
              display:"flex", alignItems:"center", gap:16,
              cursor:"pointer", textAlign:"left",
              boxShadow:`0 4px 22px rgba(255,183,197,0.18)`,
              animation:`fadeInUp 0.5s ease-out ${i*0.1}s forwards`,
              opacity:0,
              transition:"transform 0.2s ease",
            }}
              onPointerDown={e => e.currentTarget.style.transform="scale(0.97)"}
              onPointerUp={e => e.currentTarget.style.transform="scale(1)"}
              onPointerLeave={e => e.currentTarget.style.transform="scale(1)"}
            >
              <div style={{
                fontSize:38, width:58, height:58, flexShrink:0,
                display:"flex", alignItems:"center", justifyContent:"center",
                background:`${g.color}CC`, borderRadius:16,
              }}>{g.icon}</div>
              <div>
                <div style={{ fontFamily:"'Nunito',sans-serif", fontWeight:800, fontSize:17, color:C.textDark, marginBottom:2 }}>{g.title}</div>
                <div style={{ fontFamily:"'Nunito',sans-serif", fontSize:14, color:C.textMid }}>{g.desc}</div>
              </div>
              <div style={{ marginLeft:"auto", fontSize:22, opacity:0.4 }}>→</div>
            </button>
          ))}
        </div>

        <div style={{ height:20 }} />
      </div>
    </Screen>
  );
}

// ═══════════════════════════════════════════════════════════════
// JOGO DA MEMÓRIA
// ═══════════════════════════════════════════════════════════════
const MEM_SYMS = ["🐰","🥕","🌸","⭐","🦋","💕","🍓","🌙"];

function MemoryGame({ onBack }) {
  const fresh = () =>
    [...MEM_SYMS, ...MEM_SYMS]
      .map((sym, i) => ({ id: i, sym, flipped: false, matched: false }))
      .sort(() => Math.random() - 0.5);

  const [cards,    setCards]    = useState(fresh);
  const [sel,      setSel]      = useState([]);
  const [moves,    setMoves]    = useState(0);
  const [locked,   setLocked]   = useState(false);
  const [won,      setWon]      = useState(false);

  const flip = (idx) => {
    if (locked || cards[idx].flipped || cards[idx].matched) return;
    if (sel.length === 1 && sel[0] === idx) return;

    const next = cards.map((c, i) => i === idx ? { ...c, flipped: true } : c);
    setCards(next);
    const newSel = [...sel, idx];
    setSel(newSel);

    if (newSel.length === 2) {
      setLocked(true);
      setMoves(m => m + 1);
      const [a, b] = newSel;
      if (next[a].sym === next[b].sym) {
        const matched = next.map((c, i) => i === a || i === b ? { ...c, matched: true } : c);
        setCards(matched);
        setSel([]); setLocked(false);
        if (matched.every(c => c.matched)) setWon(true);
      } else {
        setTimeout(() => {
          setCards(p => p.map((c, i) => i === a || i === b ? { ...c, flipped: false } : c));
          setSel([]); setLocked(false);
        }, 900);
      }
    }
  };

  const reset = () => { setCards(fresh()); setSel([]); setMoves(0); setWon(false); setLocked(false); };

  return (
    <Screen bg="game">
      {won && <FloatingParticles count={22} type="hearts" />}
      <div style={{ position:"relative", zIndex:1, width:"100%", maxWidth:420, height:"100%", display:"flex", flexDirection:"column" }}>
        <div style={{ padding:"14px 18px 8px", display:"flex", alignItems:"center", gap:10 }}>
          <BackBtn onClick={onBack} />
          <div style={{ fontFamily:"'Pacifico',cursive", fontSize:19, color:C.purple, flex:1 }}>Jogo da Memória 🧩</div>
          <div style={{ background:"rgba(255,255,255,0.82)", borderRadius:20, padding:"6px 14px", fontSize:14, color:C.textMid, fontWeight:700 }}>
            {moves} 🎯
          </div>
        </div>

        {won ? (
          <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:16, padding:20, animation:"fadeIn 0.5s ease-out" }}>
            <div style={{ fontSize:75, animation:"float 2s ease-in-out infinite" }}>🏆</div>
            <div style={{ fontFamily:"'Pacifico',cursive", fontSize:28, color:C.pinkDeep, textAlign:"center" }}>Você venceu! 🌸</div>
            <div style={{ fontFamily:"'Nunito',sans-serif", fontSize:16, color:C.textMid, textAlign:"center" }}>
              Completou em <strong>{moves}</strong> jogadas!<br/>Que incrível, Liv! 💕
            </div>
            <BunnyBtn onClick={reset} variant="pink">🔄 Jogar de novo</BunnyBtn>
          </div>
        ) : (
          <div style={{
            flex:1, padding:"6px 14px 14px",
            display:"grid", gridTemplateColumns:"repeat(4,1fr)",
            gap:8, alignContent:"center",
          }}>
            {cards.map((card, idx) => (
              <div key={card.id} className="memory-card" onClick={() => flip(idx)} style={{ aspectRatio:"1" }}>
                <div className={`mc-inner ${card.flipped || card.matched ? "flipped" : ""}`}>
                  <div className="mc-face" style={{
                    background:`linear-gradient(135deg,${C.lilac},${C.pinkMed})`,
                    fontSize:22, color:"white",
                  }}>✦</div>
                  <div className={`mc-face mc-back`} style={{
                    background: card.matched
                      ? `linear-gradient(135deg,${C.gold}88,${C.creamWarm})`
                      : "rgba(255,255,255,0.95)",
                    fontSize:28,
                    border: card.matched ? `2px solid ${C.gold}` : `2px solid ${C.pinkLight}`,
                    boxShadow: card.matched ? `0 0 14px rgba(255,209,102,0.5)` : "none",
                  }}>
                    {card.sym}
                    {card.matched && <div style={{ position:"absolute", bottom:3, right:5, fontSize:9, color:C.goldDeep }}>✓</div>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        <div style={{ height:14 }} />
      </div>
    </Screen>
  );
}

// ═══════════════════════════════════════════════════════════════
// CAÇA À CENOURA
// ═══════════════════════════════════════════════════════════════
function CarrotGame({ onBack }) {
  const [carrots,  setCarrots]  = useState([]);
  const [score,    setScore]    = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [running,  setRunning]  = useState(false);
  const [done,     setDone]     = useState(false);
  const nId    = useRef(0);
  const spawnR = useRef(null);
  const timerR = useRef(null);

  const start = () => {
    setScore(0); setTimeLeft(30); setCarrots([]);
    setRunning(true); setDone(false);
  };

  useEffect(() => {
    if (!running) return;
    timerR.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { setRunning(false); setDone(true); clearInterval(timerR.current); clearInterval(spawnR.current); return 0; }
        return t - 1;
      });
    }, 1000);
    const spawn = () => {
      const id = nId.current++;
      const x  = 4 + Math.random() * 82;
      const sp = 2.4 + Math.random() * 1.6;
      setCarrots(p => [...p, { id, x, sp }]);
      setTimeout(() => setCarrots(p => p.filter(c => c.id !== id)), sp * 1000);
    };
    spawn();
    spawnR.current = setInterval(spawn, 750);
    return () => { clearInterval(timerR.current); clearInterval(spawnR.current); };
  }, [running]);

  const collect = (id, e) => {
    e.stopPropagation();
    setCarrots(p => p.filter(c => c.id !== id));
    setScore(s => s + 1);
  };

  return (
    <Screen bg="game">
      <div style={{ position:"relative", zIndex:1, width:"100%", maxWidth:420, height:"100%", display:"flex", flexDirection:"column" }}>
        <div style={{ padding:"14px 18px 8px", display:"flex", alignItems:"center", gap:10, zIndex:10 }}>
          <BackBtn onClick={onBack} />
          <div style={{ fontFamily:"'Pacifico',cursive", fontSize:19, color:C.goldDeep, flex:1 }}>Caça à Cenoura 🥕</div>
          <div style={{ background:"rgba(255,255,255,0.82)", borderRadius:20, padding:"6px 14px", fontSize:14, color:C.textMid, fontWeight:700 }}>⏱ {timeLeft}s</div>
        </div>
        <div style={{ textAlign:"center", fontFamily:"'Pacifico',cursive", fontSize:22, color:C.pinkDeep, zIndex:10 }}>🥕 × {score}</div>

        <div style={{ flex:1, position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", bottom:0, left:0, right:0, height:55, background:`linear-gradient(to top,#B8E8A088,transparent)`, borderRadius:"50% 50% 0 0" }} />

          {!running && !done && (
            <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:18 }}>
              <div style={{ fontSize:75, animation:"float 2s ease-in-out infinite" }}>🥕</div>
              <div style={{ fontFamily:"'Nunito',sans-serif", fontSize:15, color:C.textMid, textAlign:"center", maxWidth:240 }}>
                Toque nas cenouras antes que caiam!<br/>Você tem <strong>30 segundos</strong>! 🐰
              </div>
              <BunnyBtn onClick={start} variant="gold" sx={{ fontSize:18 }}>🥕 Começar!</BunnyBtn>
            </div>
          )}

          {done && (
            <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:16, animation:"fadeIn 0.5s ease-out" }}>
              <div style={{ fontSize:68 }}>{score >= 20 ? "🌟" : score >= 10 ? "⭐" : "🐰"}</div>
              <div style={{ fontFamily:"'Pacifico',cursive", fontSize:26, color:C.pinkDeep, textAlign:"center" }}>
                {score >= 20 ? "Incrível! 🌟" : score >= 10 ? "Muito bem! ⭐" : "Que fofura! 💕"}
              </div>
              <div style={{ fontFamily:"'Nunito',sans-serif", fontSize:15, color:C.textMid, textAlign:"center" }}>
                Você coletou <strong>{score}</strong> cenouras!<br/>
                {score >= 15 ? "O coelhinho está super feliz! 💕" : "Continue tentando! 🥕"}
              </div>
              <BunnyBtn onClick={start} variant="pink">🔄 Jogar de novo</BunnyBtn>
            </div>
          )}

          {running && carrots.map(c => (
            <div key={c.id}
              onClick={e => collect(c.id, e)}
              onTouchStart={e => collect(c.id, e)}
              style={{
                position:"absolute", left:`${c.x}%`, top:"-70px",
                fontSize:44, cursor:"pointer", zIndex:5,
                animation:`fallDown ${c.sp}s linear forwards`,
                userSelect:"none",
                filter:"drop-shadow(0 2px 5px rgba(0,0,0,0.14))",
              }}
            >🥕</div>
          ))}
        </div>
      </div>
    </Screen>
  );
}

// ═══════════════════════════════════════════════════════════════
// JOGO DE TOQUE RÁPIDO
// ═══════════════════════════════════════════════════════════════
function TapGame({ onBack }) {
  const ICONS = ["💕","💗","💖","💝","🌸","⭐","🌟","🦋"];
  const [hearts,  setHearts]  = useState([]);
  const [score,   setScore]   = useState(0);
  const [time,    setTime]    = useState(20);
  const [running, setRunning] = useState(false);
  const [done,    setDone]    = useState(false);
  const nId = useRef(0); const spR = useRef(null); const tR = useRef(null);

  const start = () => { setScore(0); setTime(20); setHearts([]); setRunning(true); setDone(false); };

  useEffect(() => {
    if (!running) return;
    tR.current = setInterval(() => {
      setTime(t => { if (t <= 1) { setRunning(false); setDone(true); clearInterval(tR.current); clearInterval(spR.current); return 0; } return t - 1; });
    }, 1000);
    const sp = () => {
      const id = nId.current++;
      const x = 5 + Math.random() * 82, y = 8 + Math.random() * 74;
      const icon = ICONS[Math.floor(Math.random() * ICONS.length)];
      setHearts(p => [...p, { id, x, y, icon }]);
      setTimeout(() => setHearts(p => p.filter(h => h.id !== id)), 1800);
    };
    sp(); spR.current = setInterval(sp, 550);
    return () => { clearInterval(tR.current); clearInterval(spR.current); };
  }, [running]);

  const tap = (id, e) => { e.stopPropagation(); setHearts(p => p.filter(h => h.id !== id)); setScore(s => s + 1); };

  return (
    <Screen bg="pink">
      <div style={{ position:"relative", zIndex:1, width:"100%", maxWidth:420, height:"100%", display:"flex", flexDirection:"column" }}>
        <div style={{ padding:"14px 18px 8px", display:"flex", alignItems:"center", gap:10, zIndex:10 }}>
          <BackBtn onClick={onBack} />
          <div style={{ fontFamily:"'Pacifico',cursive", fontSize:19, color:C.pinkDeep, flex:1 }}>Toque Rápido 💕</div>
          <div style={{ background:"rgba(255,255,255,0.82)", borderRadius:20, padding:"6px 14px", fontSize:14, color:C.textMid, fontWeight:700 }}>⏱ {time}s</div>
        </div>
        <div style={{ textAlign:"center", fontFamily:"'Pacifico',cursive", fontSize:22, color:C.pinkDeep, zIndex:10 }}>💕 × {score}</div>
        <div style={{ flex:1, position:"relative", overflow:"hidden" }}>
          {!running && !done && (
            <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:18 }}>
              <div style={{ fontSize:72, animation:"float 2s ease-in-out infinite" }}>💕</div>
              <div style={{ fontFamily:"'Nunito',sans-serif", fontSize:15, color:C.textMid, textAlign:"center", maxWidth:240 }}>Toque nos corações e flores antes que sumam! 20 segundos! 🌸</div>
              <BunnyBtn onClick={start} variant="pink" sx={{ fontSize:18 }}>💕 Começar!</BunnyBtn>
            </div>
          )}
          {done && (
            <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:16, animation:"fadeIn 0.5s ease-out" }}>
              <div style={{ fontSize:68 }}>{score>=30?"🌟":score>=15?"💖":"🌸"}</div>
              <div style={{ fontFamily:"'Pacifico',cursive", fontSize:26, color:C.pinkDeep, textAlign:"center" }}>
                {score>=30?"Incrível! 🌟":score>=15?"Adorável! 💖":"Fofa demais! 🌸"}
              </div>
              <div style={{ fontFamily:"'Nunito',sans-serif", fontSize:15, color:C.textMid, textAlign:"center" }}>
                Você tocou em <strong>{score}</strong> corações!
              </div>
              <BunnyBtn onClick={start} variant="pink">🔄 Jogar de novo</BunnyBtn>
            </div>
          )}
          {running && hearts.map(h => (
            <div key={h.id} onClick={e=>tap(h.id,e)} onTouchStart={e=>tap(h.id,e)} style={{
              position:"absolute", left:`${h.x}%`, top:`${h.y}%`,
              fontSize:44, cursor:"pointer", zIndex:5,
              animation:"popIn 0.3s ease-out",
              userSelect:"none",
              filter:`drop-shadow(0 3px 7px rgba(255,133,161,0.38))`,
            }}>{h.icon}</div>
          ))}
        </div>
      </div>
    </Screen>
  );
}

// ═══════════════════════════════════════════════════════════════
// MENSAGENS ESPECIAIS
// ═══════════════════════════════════════════════════════════════
const MESSAGES = [
  { icon:"🌸", title:"Mensagem #1", text:"Para a Liv mais linda do mundo: este mundinho foi criado com todo o carinho do universo, especialmente para você. Cada detalhe foi pensado com amor. 💕" },
  { icon:"🐰", title:"Mensagem #2", text:"Sabia que o coelhinho rosa pensa em você todos os dias? Assim como alguém que te ama de verdade — sempre presente, sempre carinhoso. 🌸" },
  { icon:"✨", title:"Mensagem #3", text:"Você tem um brilho especial, Liv. Como uma estrela que ilumina tudo ao redor. O mundo fica mais bonito quando você está por perto. ⭐" },
  { icon:"🥕", title:"Mensagem #4", text:"Cada cenoura que o coelhinho encontra te lembra. Cada coisa gostosa, cada momento feliz — tudo que é bonito na vida tem um pouquinho de você. 🥕💕" },
  { icon:"💗", title:"Mensagem #5", text:"O coelhinho preto e o rosa vivem juntos no mesmo mundinho — diferentes, mas perfeitos juntos. Algumas histórias são assim: especiais desde o início. 🖤🩷" },
  { icon:"🌙", title:"Mensagem #6", text:"Nas noites mais tranquilas, quando tudo fica quieto, é nessas horas que o carinho faz mais sentido. Boa noite, Liv. Sonhos com coelhinhos fofos! 🌙✨" },
  { icon:"💝", title:"Mensagem #7", text:"Este jogo é pequeno, mas o amor que tem nele é imenso. Cada toque, cada animação, cada coelhinho foi feito pensando em ver você sorrir. 💝" },
  { icon:"🌟", title:"Mensagem Final", text:"A última mensagem é simples: obrigado por existir, Liv. Por ser quem você é. Por cada sorriso, cada olhar, cada momento. Com todo o carinho do mundo. 🌟💕" },
];

function MessagesScreen({ onBack }) {
  const [cur,      setCur]     = useState(0);
  const [revealed, setReveal]  = useState(false);
  const [unlocked, setUnlock]  = useState([0]);
  const [sparkling,setSpark]   = useState(false);

  const reveal = () => {
    setReveal(true); setSpark(true);
    setTimeout(() => setSpark(false), 3000);
  };
  const next = () => {
    const n = cur + 1;
    if (n < MESSAGES.length) {
      setCur(n); setReveal(false);
      if (!unlocked.includes(n)) setUnlock(p => [...p, n]);
    }
  };
  const prev = () => { if (cur > 0) { setCur(cur - 1); setReveal(true); } };
  const goTo = (i) => { if (unlocked.includes(i)) { setCur(i); setReveal(true); } };

  const msg = MESSAGES[cur];

  return (
    <Screen bg="magic">
      {sparkling && <FloatingParticles count={22} type="hearts" />}
      <div style={{ position:"relative", zIndex:1, width:"100%", maxWidth:420, height:"100%", display:"flex", flexDirection:"column" }}>

        <div style={{ padding:"16px 20px", display:"flex", alignItems:"center", gap:12 }}>
          <BackBtn onClick={onBack} />
          <div style={{ fontFamily:"'Pacifico',cursive", fontSize:22, color:C.purple }}>Mensagens 💌</div>
          <div style={{ marginLeft:"auto", fontFamily:"'Nunito',sans-serif", fontSize:14, color:C.textMid, fontWeight:700 }}>
            {cur+1}/{MESSAGES.length}
          </div>
        </div>

        {/* Progress dots */}
        <div style={{ display:"flex", justifyContent:"center", gap:6, marginBottom:12, flexWrap:"wrap", padding:"0 10px" }}>
          {MESSAGES.map((_, i) => (
            <div key={i} onClick={() => goTo(i)} style={{
              width: i===cur ? 28 : 10, height:10, borderRadius:5,
              background: i===cur ? C.pinkDeep : unlocked.includes(i) ? C.pink : C.pinkLight,
              transition:"all 0.35s ease",
              cursor: unlocked.includes(i) ? "pointer" : "default",
              opacity: unlocked.includes(i) ? 1 : 0.5,
            }} />
          ))}
        </div>

        <div style={{ flex:1, padding:"0 20px", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:18 }}>

          {!revealed ? (
            <div style={{
              width:"100%",
              background:`linear-gradient(135deg,${C.lilac}55,${C.pink}55)`,
              borderRadius:28, padding:"36px 28px",
              display:"flex", flexDirection:"column", alignItems:"center", gap:18,
              border:`2px solid ${C.pink}`,
              boxShadow:`0 10px 40px rgba(255,183,197,0.3)`,
              animation:"popIn 0.4s ease-out",
            }}>
              <div style={{ fontSize:62, animation:"float 3s ease-in-out infinite" }}>💌</div>
              <div style={{ fontFamily:"'Nunito',sans-serif", fontSize:16, color:C.textDark, textAlign:"center", opacity:0.85, lineHeight:1.6 }}>
                Uma mensagem especial<br/>está esperando por você, Liv...
              </div>
              <BunnyBtn onClick={reveal} variant="pink" sx={{ marginTop:6 }}>
                ✨ Revelar mensagem
              </BunnyBtn>
            </div>
          ) : (
            <div style={{
              width:"100%",
              background:"rgba(255,255,255,0.93)",
              borderRadius:28, padding:"30px 26px",
              display:"flex", flexDirection:"column", alignItems:"center", gap:15,
              border:`2px solid ${C.pinkLight}`,
              boxShadow:`0 10px 40px rgba(255,183,197,0.28)`,
              animation:"slideUp 0.55s cubic-bezier(0.34,1.4,0.64,1) forwards",
            }}>
              <div style={{ fontSize:58, animation:"float 3s ease-in-out infinite" }}>{msg.icon}</div>
              <div style={{
                fontFamily:"'Dancing Script',cursive",
                fontSize:22, color:C.pinkDeep, fontWeight:700, textAlign:"center",
              }}>{msg.title}</div>
              <div style={{
                fontFamily:"'Nunito',sans-serif",
                fontSize:"clamp(14px,3.8vw,16px)",
                color:C.textDark, textAlign:"center",
                lineHeight:1.85, maxWidth:300,
              }}>{msg.text}</div>
            </div>
          )}

          {/* Navegação */}
          {revealed && (
            <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
              {cur > 0 && (
                <BunnyBtn onClick={prev} variant="ghost" sx={{ padding:"12px 20px", fontSize:14 }}>← Anterior</BunnyBtn>
              )}
              {cur < MESSAGES.length - 1 && (
                <BunnyBtn onClick={next} variant="pink" sx={{ padding:"12px 20px", fontSize:14 }}>Próxima ✨</BunnyBtn>
              )}
              {cur === MESSAGES.length - 1 && (
                <div style={{
                  fontFamily:"'Dancing Script',cursive",
                  fontSize:21, color:C.pinkDeep, textAlign:"center",
                  animation:"pulse 2s ease-in-out infinite",
                }}>
                  Fim das mensagens 💕<br/>Com todo o amor!
                </div>
              )}
            </div>
          )}

        </div>
        <div style={{ height:20 }} />
      </div>
    </Screen>
  );
}

// ═══════════════════════════════════════════════════════════════
// APP PRINCIPAL — Máquina de Estados
// ═══════════════════════════════════════════════════════════════
export default function BunnyDaLiv() {
  const [screen,     setScreen]     = useState("intro");
  const [prevScreen, setPrev]       = useState("main");
  const [bunnyName,  setBunnyName]  = useState("Coco");
  const [bunnyColor, setBunnyColor] = useState("pink");

  const nav = useCallback((to) => {
    setPrev(screen);
    setScreen(to);
  }, [screen]);

  const back = useCallback(() => {
    setScreen(prevScreen || "main");
  }, [prevScreen]);

  const renderScreen = () => {
    switch (screen) {
      case "intro":       return <IntroScreen onNext={() => nav("twobunnies")} />;
      case "twobunnies":  return <TwoBunniesScreen onNext={() => nav("main")} />;
      case "main":        return <MainScreen onNav={nav} bunnyName={bunnyName} bunnyColor={bunnyColor} />;
      case "customize":   return <CustomizeScreen onBack={back} bunnyName={bunnyName} setBunnyName={setBunnyName} bunnyColor={bunnyColor} setBunnyColor={setBunnyColor} />;
      case "minigames":   return <MiniGamesHub onBack={back} onGame={id => nav(id)} />;
      case "memory":      return <MemoryGame onBack={() => nav("minigames")} />;
      case "carrot":      return <CarrotGame onBack={() => nav("minigames")} />;
      case "tap":         return <TapGame    onBack={() => nav("minigames")} />;
      case "messages":    return <MessagesScreen onBack={back} />;
      default:            return <MainScreen onNav={nav} bunnyName={bunnyName} bunnyColor={bunnyColor} />;
    }
  };

  return (
    <div style={{ width:"100vw", height:"100dvh", overflow:"hidden" }}>
      <div key={screen} className="screen-enter" style={{ height:"100%" }}>
        {renderScreen()}
      </div>
    </div>
  );
}
