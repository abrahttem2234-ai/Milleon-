import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import { motion } from 'framer-motion';
import { formatCurrency } from '../lib/utils';
import { Users, DollarSign, MessageCircle, Trophy, Phone, Sparkles, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';

export const HomePage = () => {
  const { stats, subscribers, t, winners, drawWinners, user } = useApp();
  const navigate = useNavigate();
  const { width, height } = useWindowSize();
  const percentage = Math.min((stats.totalRaised / stats.goal) * 100, 100);

  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
      if (winners.length > 0) {
          setShowConfetti(true);
      }
  }, [winners]);

  return (
    <div className="pb-20">
      {showConfetti && <Confetti width={width} height={height} recycle={false} numberOfPieces={500} />}
      
      {/* Hero Section */}
      <div className="bg-gray-900 text-white pt-16 pb-24 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute right-0 top-0 w-96 h-96 bg-yellow-500 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute left-0 bottom-0 w-96 h-96 bg-gray-500 rounded-full blur-[120px] -translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 text-yellow-400 text-sm font-bold mb-6 border border-yellow-500/30 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                  <Sparkles size={14} />
                  {t.prizeBanner}
                </div>
                
                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600">
                    $1,000,000
                  </span>
                  <br />
                  Goal
                </h1>
                
                <p className="text-gray-300 text-lg mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
                  {t.prizeSubtitle}
                </p>

                <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10 mb-8 shadow-2xl">
                  <div className="flex justify-between text-sm text-gray-300 mb-2 font-medium">
                    <span>{formatCurrency(stats.totalRaised)}</span>
                    <span>{formatCurrency(stats.goal)}</span>
                  </div>
                  <div className="h-4 bg-gray-800 rounded-full overflow-hidden shadow-inner">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-200"
                    />
                  </div>
                  <div className="mt-4 flex justify-between items-center">
                    <div className="text-left">
                        <p className="text-xs text-gray-400 uppercase tracking-wider">{t.subscribers}</p>
                        <p className="text-2xl font-bold text-white">{stats.subscribersCount.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-gray-400 uppercase tracking-wider">{t.remaining}</p>
                        <p className="text-2xl font-bold text-yellow-400">{formatCurrency(stats.goal - stats.totalRaised)}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  {!user && (
                    <Button variant="gold" onClick={() => navigate('/login')} className="px-8 py-4 text-lg shadow-yellow-500/20">
                      {t.joinNow}
                      <ArrowRight size={20} />
                    </Button>
                  )}
                  <Button variant={user ? "gold" : "secondary"} onClick={() => navigate('/chat')} className="px-8">
                    <MessageCircle size={20} />
                    {t.chatBtn}
                  </Button>
                </div>
              </motion.div>
            </div>

            <div className="flex-1 relative w-full max-w-md">
              <motion.div
                initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: "spring", bounce: 0.4 }}
                className="relative z-10"
              >
                  <div className="absolute inset-0 bg-yellow-500 blur-[100px] opacity-20 rounded-full"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1620325867502-221cfb5faa5f?q=80&w=2057&auto=format&fit=crop" 
                    alt="Bag of Gold"
                    className="w-full rounded-3xl shadow-2xl border-4 border-gray-800/50 relative z-10"
                  />
                  
                  {/* Floating Badge */}
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                    className="absolute -bottom-6 -right-6 bg-white text-gray-900 p-4 rounded-2xl shadow-xl border-4 border-yellow-500 z-20"
                  >
                    <div className="flex items-center gap-2 font-bold text-xl">
                        <Trophy className="text-yellow-500 fill-yellow-500" />
                        <span>50 Winners</span>
                    </div>
                  </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Winners Section (Conditional) */}
      {winners.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 -mt-10 relative z-20 mb-16">
            <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-3xl p-8 text-white shadow-xl"
            >
                <h2 className="text-3xl font-bold text-center mb-8 flex items-center justify-center gap-3">
                    <Trophy className="w-8 h-8" />
                    {t.winners}
                    <Trophy className="w-8 h-8" />
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                    {winners.map((winner, idx) => (
                        <div key={idx} className="bg-white/20 backdrop-blur-sm p-4 rounded-xl border border-white/30 text-center hover:bg-white/30 transition-colors">
                            <div className="w-10 h-10 bg-white text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-lg shadow-md">
                                #{idx + 1}
                            </div>
                            <h3 className="font-bold truncate text-lg">{winner.name}</h3>
                            <p className="text-sm opacity-90 mb-2 font-medium">{winner.country}</p>
                            <div className="mt-2 pt-2 border-t border-white/20 flex items-center justify-center gap-2 text-xs font-mono bg-black/10 rounded-lg py-1">
                                <Phone size={10} />
                                {winner.phone}
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
      )}

      {/* Live Feed & About */}
      <div className="max-w-7xl mx-auto px-4 mt-12 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <Users className="text-yellow-500" />
              {t.liveFeed}
            </h2>
          </div>
          
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="divide-y divide-gray-100 max-h-[500px] overflow-y-auto">
              {subscribers.map((sub) => (
                <motion.div 
                  key={sub.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 font-bold">
                      {sub.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{sub.name}</p>
                      <p className="text-xs text-gray-500">{sub.country}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-green-600 font-bold bg-green-50 px-3 py-1 rounded-full text-sm">
                    <DollarSign size={14} />
                    {sub.amountPaid}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
            <h3 className="text-xl font-bold mb-4">{t.aboutTitle}</h3>
            <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden border-2 border-gray-100">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop" alt="Ahmed" className="w-full h-full object-cover" />
                </div>
                <div>
                    <p className="font-bold text-lg">Ahmed</p>
                    <p className="text-xs text-gray-500">Founder</p>
                </div>
            </div>
            <p className="text-gray-600 leading-relaxed text-sm">
              "{t.aboutText}"
            </p>
            
            <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100">
                    <p className="text-yellow-800 font-bold text-sm flex items-center gap-2">
                        <Trophy size={16} />
                        50 Winners Guaranteed
                    </p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
