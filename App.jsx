import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart } from 'lucide-react';

export default function App() {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [isAccepted, setIsAccepted] = useState(false);
  const [yesScale, setYesScale] = useState(1);

  const moveNoButton = () => {
    // Mobile aur Desktop dono ke liye safe area calculation
    const padding = 60;
    const x = Math.random() * (window.innerWidth - 150 - padding);
    const y = Math.random() * (window.innerHeight - 100 - padding);
    setNoButtonPos({ x, y });

    // Har bar "No" par jane se "Yes" ka size thora barh jaye ga
    setYesScale(prev => prev + 0.1);
  };

  const handleYes = () => {
    setIsAccepted(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="min-h-screen w-full bg-pink-50 flex items-center justify-center overflow-hidden relative p-4 text-center">
      <AnimatePresence>
        {!isAccepted ? (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl border-2 border-pink-200 z-10"
          >
            <Heart className="text-red-500 mx-auto mb-4 animate-bounce" size={60} fill="currentColor" />
            <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-8">
              Will you be my Valentine? 🌹
            </h1>

            <div className="flex flex-col md:flex-row gap-4 items-center justify-center min-h-[150px]">
              <motion.button
                style={{ scale: yesScale }}
                onClick={handleYes}
                className="bg-red-500 text-white px-8 py-3 rounded-full font-bold shadow-lg z-50 hover:bg-red-600 transition-colors"
              >
                Yes! ❤️
              </motion.button>

              <motion.button
                animate={{
                  x: noButtonPos.x ? noButtonPos.x - (window.innerWidth / 4) : 0,
                  y: noButtonPos.y ? noButtonPos.y - (window.innerHeight / 4) : 0
                }}
                onMouseEnter={moveNoButton}
                onTouchStart={moveNoButton}
                className="bg-gray-400 text-white px-8 py-3 rounded-full font-bold"
              >
                No 😢
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center z-10"
          >
            <h1 className="text-5xl font-black text-pink-600 mb-4">I Knew It! 🎉</h1>
            <p className="text-xl text-gray-600 mb-6">Best decision ever! ❤️</p>
            <img
              src="/public/valentine.gif.png"
              alt="Cute Valentine Bear"
              className="mx-auto rounded-2xl w-64 shadow-lg border-4 border-pink-100"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}