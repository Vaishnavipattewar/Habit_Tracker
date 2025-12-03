import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PointsPopup = ({ points, streak, habitName }) => {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 10 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="fixed bottom-6 right-6 z-20 rounded-xl bg-slate-900 border border-emerald-500/60 shadow-2xl px-4 py-3 text-sm max-w-xs"
      >
        <p className="text-emerald-300 font-semibold">+{points} points!</p>
        <p className="text-xs text-slate-200 mt-1">{habitName}</p>
        <p className="text-[11px] text-emerald-200 mt-1">Current streak: {streak} day{streak > 1 ? 's' : ''}</p>
      </motion.div>
    </AnimatePresence>
  );
};

export default PointsPopup;
