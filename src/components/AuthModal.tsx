import React, { useState } from 'react';
import { X, TrendingUp, Check, ArrowRight, Lock } from 'lucide-react';

interface AuthModalProps {
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onClose }) => {
  const [isSignUp, setIsSignUp] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setSubmitted(true);
      setTimeout(() => {
        onClose();
      }, 1800);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#131722] border border-[#2A2E39] rounded-xl w-full max-w-md shadow-2xl p-6 relative overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#B2B5BE] hover:text-white p-1 rounded hover:bg-[#1E222D]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-6 h-6 text-[#2962ff]" />
          <span className="text-xl font-bold text-white tracking-tight">TradingView</span>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 bg-[#089981]/20 border border-[#089981]/40 rounded-full flex items-center justify-center mx-auto text-[#089981]">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Welcome to TradingView</h3>
            <p className="text-xs text-[#B2B5BE]">Your account is ready. Redirecting to trading workspace...</p>
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-bold text-white mb-1">
              {isSignUp ? 'Get started for free' : 'Sign in to TradingView'}
            </h2>
            <p className="text-xs text-[#B2B5BE] mb-6">
              {isSignUp ? '$0 forever, no credit card required' : 'Enter your email and password'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-[#B2B5BE] mb-1">Email address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-[#1E222D] border border-[#2A2E39] rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-[#2962ff]"
                />
              </div>

              <div>
                <label className="block text-[#B2B5BE] mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#1E222D] border border-[#2A2E39] rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-[#2962ff]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#2962ff] text-white py-3 rounded-lg font-sans font-bold text-sm hover:bg-[#1f52e5] transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
              >
                <span>{isSignUp ? 'Create free account' : 'Sign in'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-[#2A2E39] text-center text-xs text-[#B2B5BE]">
              <span>{isSignUp ? 'Already have an account?' : "Don't have an account?"} </span>
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-[#2962ff] font-bold hover:underline"
              >
                {isSignUp ? 'Sign in' : 'Create account'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
