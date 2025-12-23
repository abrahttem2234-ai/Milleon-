import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import { motion } from 'framer-motion';
import { Copy, CheckCircle, Wallet, CreditCard, Loader2, Trophy, Sparkles, Target, Hash, AlertCircle, RefreshCw } from 'lucide-react';
import { verifyTransaction } from '../services/paymentVerification';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { paymentSchema, PaymentFormValues } from '../lib/schemas';
import toast from 'react-hot-toast';

const WALLETS = {
  BEP20: '0xf46c3ff38cdfa337116f68dadf240abd19618682',
  TRC20: 'TDm8oSymkSvbJ5Uc66wwN2dBKtvLzGudo2'
};

export const PaymentPage = () => {
  const { submitPayment, t, user, refreshUserData } = useApp();
  const [copied, setCopied] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      network: 'BEP20',
      amount: 10
    }
  });

  const selectedNetwork = watch('network');
  const selectedAmount = watch('amount');

  const handleCopy = () => {
    navigator.clipboard.writeText(WALLETS[selectedNetwork]);
    setCopied(true);
    toast.success(t.copied);
    setTimeout(() => setCopied(false), 2000);
  };

  const onSubmit = async (data: PaymentFormValues) => {
    setIsVerifying(true);
    const result = await verifyTransaction(data.network, data.txId, data.amount);
    
    setTimeout(() => {
        setIsVerifying(false);
        if (result.success) {
            submitPayment(data.amount, data.txId, true);
        } else {
            if (result.message === "Invalid Hash Format") {
                toast.error(t.verifyFailed);
            } else {
                submitPayment(data.amount, data.txId, false);
            }
        }
    }, 2000);
  };

  if (user?.status === 'pending_approval') {
      return (
          <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 text-center">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white p-8 rounded-3xl shadow-lg max-w-md w-full"
              >
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Loader2 className="w-8 h-8 text-yellow-600 animate-spin" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">{t.verifying}</h2>
                <p className="text-gray-500 mb-6">{t.waitForApproval}</p>
                
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-sm mb-6">
                    <p className="text-xs text-gray-400 uppercase mb-1">{t.txIdLabel}</p>
                    <p className="font-mono text-gray-800 break-all">{user.txId}</p>
                </div>

                <Button onClick={refreshUserData} variant="secondary" className="w-full flex items-center justify-center gap-2">
                    <RefreshCw size={18} />
                    {t.checkStatus}
                </Button>
              </motion.div>
          </div>
      )
  }

  return (
    <div className="max-w-4xl mx-auto p-4 py-8 md:py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">{t.paymentTitle}</h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">{t.paymentDesc}</p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-6 md:p-8 text-white mb-12 shadow-xl relative overflow-hidden border border-gray-700"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500 rounded-full blur-[100px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-yellow-500/20">
                <Trophy className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
                <h3 className="text-2xl font-bold text-yellow-400 mb-2 flex items-center justify-center md:justify-start gap-2">
                    <Sparkles size={20} />
                    {t.paymentPersuasionTitle}
                </h3>
                <p className="text-gray-300 leading-relaxed">{t.paymentPersuasionText}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 min-w-[140px]">
                <div className="text-3xl font-bold text-white text-center">50</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider text-center">Winners</div>
            </div>
        </div>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-2 gap-8">
        {/* Amount Selection */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 h-full flex flex-col">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <CreditCard size={20} className="text-yellow-500" />
            {t.amount}
          </h3>
          <div className="grid grid-cols-1 gap-4 mb-8 flex-1">
            {[10, 15, 20].map(amount => (
              <button
                key={amount}
                type="button"
                onClick={() => setValue('amount', amount)}
                className={`py-4 px-6 rounded-xl border-2 font-bold text-xl transition-all flex items-center justify-between group ${
                  selectedAmount === amount 
                    ? 'border-yellow-500 bg-yellow-50 text-yellow-700 shadow-md transform scale-[1.02]' 
                    : 'border-gray-100 bg-gray-50 text-gray-500 hover:border-gray-200 hover:bg-gray-100'
                }`}
              >
                <span className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedAmount === amount ? 'border-yellow-600' : 'border-gray-300'}`}>
                        {selectedAmount === amount && <div className="w-3 h-3 bg-yellow-600 rounded-full" />}
                    </span>
                    ${amount} Contribution
                </span>
                {selectedAmount === amount && <Target size={20} className="text-yellow-600" />}
              </button>
            ))}
          </div>
          {errors.amount && <p className="text-red-500 text-sm mb-4">{errors.amount.message}</p>}

          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Wallet size={20} className="text-yellow-500" />
            Network
          </h3>
          <div className="flex gap-4">
            {(['BEP20', 'TRC20'] as const).map(net => (
              <button
                key={net}
                type="button"
                onClick={() => setValue('network', net)}
                className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                  selectedNetwork === net
                    ? 'bg-gray-800 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {net}
              </button>
            ))}
          </div>
        </div>

        {/* Wallet Details */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="bg-white p-4 rounded-2xl shadow-inner border border-gray-100 mb-6">
            <img 
              src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${WALLETS[selectedNetwork]}`} 
              alt="QR Code" 
              className="w-48 h-48 object-contain rounded-lg"
            />
          </div>
          
          <div className="w-full bg-gray-50 p-4 rounded-xl border border-gray-100 mb-6 relative group">
            <p className="text-xs text-gray-400 uppercase mb-1">{t.walletAddress} ({selectedNetwork})</p>
            <p className="font-mono text-sm break-all text-gray-800">{WALLETS[selectedNetwork]}</p>
            <button 
              type="button"
              onClick={handleCopy}
              className="absolute right-2 top-2 p-2 bg-white rounded-lg shadow-sm hover:bg-gray-50 transition-colors"
            >
              {copied ? <CheckCircle size={16} className="text-green-500" /> : <Copy size={16} className="text-gray-400" />}
            </button>
          </div>

          <div className="w-full mb-4">
              <label className="text-sm font-bold text-gray-700 mb-2 block text-left ml-1 flex items-center gap-1">
                  <Hash size={14} />
                  {t.txIdLabel} <span className="text-red-500">*</span>
              </label>
              <input 
                {...register('txId')}
                type="text" 
                placeholder={t.txIdPlaceholder}
                className={`w-full p-3 rounded-xl border focus:ring-2 transition-all outline-none font-mono text-sm ${errors.txId ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-yellow-500 focus:ring-yellow-200'}`}
              />
              {errors.txId && (
                  <p className="text-red-500 text-xs mt-2 text-left flex items-center gap-1">
                      <AlertCircle size={12} />
                      {errors.txId.message}
                  </p>
              )}
          </div>

          <Button 
            type="submit"
            isLoading={isVerifying}
            className="w-full py-4 text-lg shadow-yellow-500/20" 
            variant="gold"
          >
            {isVerifying ? t.verifying : t.confirmPayment}
          </Button>
          
          <p className="mt-4 text-xs text-gray-400">
            By clicking confirm, you agree to join the pool of candidates.
          </p>
        </div>
      </form>
    </div>
  );
};
