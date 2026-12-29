import React, { useState } from 'react';
import { Lock, User, Eye, EyeOff, AlertCircle, ShieldCheck } from 'lucide-react';

interface AdminLoginProps {
  onAuthenticated: () => void;
}

const SESSION_KEY = 'bline_admin_authenticated';

export function isAdminSessionActive(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setAdminSessionActive(active: boolean): void {
  try {
    if (active) {
      sessionStorage.setItem(SESSION_KEY, 'true');
    } else {
      sessionStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

function timingSafeEqual(a: string, b: string): boolean {
  const maxLen = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < maxLen; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

async function sha256Hex(value: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(value);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onAuthenticated }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const expectedUser = (import.meta.env.VITE_ADMIN_USERNAME || '').trim();
  const expectedPass = import.meta.env.VITE_ADMIN_PASSWORD || '';
  const isConfigured = expectedUser.length > 0 && expectedPass.length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!isConfigured) {
      setError(
        'Admin credentials are not configured in environment variables (VITE_ADMIN_USERNAME / VITE_ADMIN_PASSWORD).'
      );
      return;
    }

    setSubmitting(true);
    try {
      const [inputUserHash, expectedUserHash, inputPassHash, expectedPassHash] =
        await Promise.all([
          sha256Hex(username.trim()),
          sha256Hex(expectedUser),
          sha256Hex(password),
          sha256Hex(expectedPass),
        ]);

      const userOk = timingSafeEqual(inputUserHash, expectedUserHash);
      const passOk = timingSafeEqual(inputPassHash, expectedPassHash);

      if (userOk && passOk) {
        setAdminSessionActive(true);
        onAuthenticated();
      } else {
        setError('Invalid username or password.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-gradient-to-br from-slate-50 via-white to-purple-50/50 flex items-center justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] pt-[max(1rem,env(safe-area-inset-top,0px))]">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-xl p-5 sm:p-8 space-y-5 sm:space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#4F008C] to-[#7311D4] text-white flex items-center justify-center mx-auto shadow-md">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Bline Admin Console
          </h1>
          <p className="text-xs text-slate-500">
            Sign in with your administrator credentials to continue.
          </p>
        </div>

        {!isConfigured && (
          <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>
              Set <code className="font-mono font-bold">VITE_ADMIN_USERNAME</code> and{' '}
              <code className="font-mono font-bold">VITE_ADMIN_PASSWORD</code> in your
              environment configuration.
            </span>
          </div>
        )}

        {error && (
          <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-username"
              className="block text-xs font-bold text-slate-700 mb-1.5"
            >
              Username
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="adminuser"
                required
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F008C]/25 focus:border-[#4F008C]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-bold text-slate-700 mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
                className="w-full pl-9 pr-10 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F008C]/25 focus:border-[#4F008C]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || !isConfigured}
            className="w-full min-h-[44px] py-2.5 rounded-xl bg-[#4F008C] hover:bg-[#3f0070] disabled:opacity-50 text-white text-sm font-bold shadow-xs transition cursor-pointer"
          >
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-center flex-wrap gap-x-4 gap-y-2 text-[11px] text-slate-500">
          <a href="?page=privacy" className="hover:text-[#4F008C] underline">
            Privacy Policy
          </a>
          <a href="?page=terms" className="hover:text-[#4F008C] underline">
            Terms &amp; Conditions
          </a>
          <a href="?page=support" className="hover:text-[#4F008C] underline">
            Support
          </a>
        </div>
      </div>
    </div>
  );
};
