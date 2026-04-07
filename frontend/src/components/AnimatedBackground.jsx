import React from "react";

export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-white to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />

      <div className="ball ball-1" />
      <div className="ball ball-2" />
      <div className="ball ball-3" />
      <div className="ball ball-4" />
      <div className="ball ball-5" />

      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/noise.png')]" />

      <style>{`
        .ball {
          position: absolute;
          border-radius: 9999px;
          filter: blur(75px);
          opacity: 0.58;
          will-change: transform;
          transform: translate3d(0, 0, 0);
        }

        .ball-1 {
          width: 380px;
          height: 380px;
          background: radial-gradient(circle at 30% 30%, rgba(99, 102, 241, 0.95), rgba(99, 102, 241, 0.15) 60%, transparent 100%);
          top: 5%;
          left: 0%;
          animation: move1 12s ease-in-out infinite;
        }

        .ball-2 {
          width: 430px;
          height: 430px;
          background: radial-gradient(circle at 30% 30%, rgba(6, 182, 212, 0.92), rgba(6, 182, 212, 0.14) 60%, transparent 100%);
          top: 18%;
          right: 0%;
          animation: move2 13s ease-in-out infinite;
        }

        .ball-3 {
          width: 340px;
          height: 340px;
          background: radial-gradient(circle at 30% 30%, rgba(139, 92, 246, 0.92), rgba(139, 92, 246, 0.14) 60%, transparent 100%);
          top: 55%;
          left: 8%;
          animation: move3 11s ease-in-out infinite;
        }

        .ball-4 {
          width: 460px;
          height: 460px;
          background: radial-gradient(circle at 30% 30%, rgba(236, 72, 153, 0.9), rgba(236, 72, 153, 0.14) 60%, transparent 100%);
          top: 62%;
          right: 8%;
          animation: move4 14s ease-in-out infinite;
        }

        .ball-5 {
          width: 300px;
          height: 300px;
          background: radial-gradient(circle at 30% 30%, rgba(34, 197, 94, 0.88), rgba(34, 197, 94, 0.12) 60%, transparent 100%);
          top: 35%;
          left: 42%;
          animation: move5 10s ease-in-out infinite;
        }

        @keyframes move1 {
          0%   { transform: translate(0, 0) scale(1); }
          20%  { transform: translate(180px, 120px) scale(1.08); }
          40%  { transform: translate(360px, 40px) scale(0.98); }
          60%  { transform: translate(220px, 260px) scale(1.1); }
          80%  { transform: translate(80px, 160px) scale(1.04); }
          100% { transform: translate(0, 0) scale(1); }
        }

        @keyframes move2 {
          0%   { transform: translate(0, 0) scale(1); }
          20%  { transform: translate(-160px, 140px) scale(1.06); }
          40%  { transform: translate(-320px, 20px) scale(0.98); }
          60%  { transform: translate(-200px, -120px) scale(1.1); }
          80%  { transform: translate(-70px, 60px) scale(1.03); }
          100% { transform: translate(0, 0) scale(1); }
        }

        @keyframes move3 {
          0%   { transform: translate(0, 0) scale(1); }
          20%  { transform: translate(220px, -160px) scale(1.08); }
          40%  { transform: translate(420px, -40px) scale(0.97); }
          60%  { transform: translate(280px, 180px) scale(1.09); }
          80%  { transform: translate(100px, 80px) scale(1.02); }
          100% { transform: translate(0, 0) scale(1); }
        }

        @keyframes move4 {
          0%   { transform: translate(0, 0) scale(1); }
          20%  { transform: translate(-220px, -180px) scale(1.07); }
          40%  { transform: translate(-380px, 10px) scale(0.96); }
          60%  { transform: translate(-250px, 220px) scale(1.1); }
          80%  { transform: translate(-90px, 120px) scale(1.03); }
          100% { transform: translate(0, 0) scale(1); }
        }

        @keyframes move5 {
          0%   { transform: translate(0, 0) scale(1); }
          20%  { transform: translate(140px, 180px) scale(1.09); }
          40%  { transform: translate(-180px, 220px) scale(0.97); }
          60%  { transform: translate(-260px, -120px) scale(1.08); }
          80%  { transform: translate(60px, -180px) scale(1.02); }
          100% { transform: translate(0, 0) scale(1); }
        }
      `}</style>
    </div>
  );
}