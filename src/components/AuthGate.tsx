import React, { useState } from "react";
import { LogIn, KeyRound, ShieldCheck, Mail, ArrowRight, UserCheck, X } from "lucide-react";
import { TeamMember } from "../types";
import { SAMPLE_TEAM } from "../sampleData";

interface AuthGateProps {
  onLoginSuccess: (user: TeamMember) => void;
  onClose?: () => void;
}

export default function AuthGate({ onLoginSuccess, onClose }: AuthGateProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [forgotEmailSent, setForgotEmailSent] = useState(false);
  const [step, setStep] = useState<"credentials" | "twoFactor">("credentials");
  const [twoFactorCode, setTwoFactorCode] = useState("");
  const [selectedMockUser, setSelectedMockUser] = useState<TeamMember | null>(null);
  const [error, setError] = useState("");

  const handleCredentialsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email && !selectedMockUser) {
      setError("Please select a user or enter an email.");
      return;
    }

    // Move to 2FA step to simulate enterprise-grade security
    setStep("twoFactor");
  };

  const handleMockUserSelect = (user: TeamMember) => {
    setSelectedMockUser(user);
    setEmail(user.email);
    setError("");
  };

  const handleTwoFactorVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (twoFactorCode.length < 4) {
      setError("Please enter a valid 2FA code.");
      return;
    }

    // Success! Log the user in
    const finalUser = selectedMockUser || {
      id: "custom-user",
      name: email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1),
      email: email,
      role: "Bid Manager" as const,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    };

    onLoginSuccess(finalUser);
  };

  if (isForgotPassword) {
    return (
      <div id="auth-gate-wrapper" className="w-full bg-slate-900/50 flex items-center justify-center p-4">
        <div id="auth-forgot-card" className="relative bg-slate-800 text-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-700">
          {onClose && (
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 bg-slate-700/50 hover:bg-slate-600 text-slate-400 hover:text-white p-1.5 rounded-full transition-all border border-slate-750 cursor-pointer shadow-sm"
              title="Return to Landing Page"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <div className="flex items-center justify-center mb-6">
            <div className="bg-brand-blue/10 p-3 rounded-xl border border-brand-blue/30">
              <KeyRound className="h-8 w-8 text-brand-blue" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center mb-2">Reset Password</h2>
          <p className="text-slate-400 text-sm text-center mb-6">
            Enter your email address and we'll send you an encrypted recovery token.
          </p>

          {forgotEmailSent ? (
            <div className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 p-4 rounded-xl text-center text-sm mb-6">
              Recovery link has been dispatched to your corporate email registry.
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setForgotEmailSent(true); }} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Business Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-750 border border-slate-700 rounded-xl focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none text-white transition-all text-sm"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-brand-blue hover:bg-blue-600 text-white font-medium py-2.5 rounded-xl transition-all text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-900/30"
              >
                Send Recovery Instructions
              </button>
            </form>
          )}

          <div className="mt-6 text-center">
            <button
              onClick={() => { setIsForgotPassword(false); setForgotEmailSent(false); }}
              className="text-brand-blue hover:underline text-sm font-medium"
            >
              Back to Secure Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="auth-gate" className="w-full bg-slate-900/50 flex items-center justify-center p-4">
      <div className="relative w-full max-w-6xl grid md:grid-cols-12 bg-slate-800 rounded-3xl shadow-2xl overflow-hidden border border-slate-700">
        {onClose && (
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-50 bg-slate-700/50 hover:bg-slate-600 text-slate-300 hover:text-white p-2 rounded-full transition-all border border-slate-600/30 cursor-pointer shadow-lg"
            title="Return to Landing Page"
          >
            <X className="h-5 w-5" />
          </button>
        )}
        
        {/* Left Side Info Graphics */}
        <div className="md:col-span-5 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-8 flex flex-col justify-between border-r border-slate-700/50 text-white">
          <div>
            <div className="flex items-center gap-2.5 mb-8">
              <div className="bg-brand-blue p-2 rounded-lg">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold tracking-tight text-lg">AI Tender Assistant</span>
            </div>
            
            <div className="space-y-6 mt-12">
              <h1 className="text-3xl font-extrabold tracking-tight leading-tight">
                Elite Procurement Intelligence Platform
              </h1>
              <p className="text-slate-400 text-sm leading-relaxed">
                Empowering corporate vendors, engineering contractors, and professional consultants with real-time tender matching, automated compliant bid generation, and dynamic risk scoring.
              </p>
            </div>
          </div>

          <div className="mt-12 space-y-4">
            <div className="flex items-start gap-3">
              <div className="bg-slate-700/50 p-1.5 rounded-md mt-1">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-200">SARS VAT Compliance Matcher</p>
                <p className="text-xs text-slate-400">Integrated tax rules with precise 15% South African VAT algorithms.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-slate-700/50 p-1.5 rounded-md mt-1">
                <div className="w-2 h-2 rounded-full bg-blue-400" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-200">ISO Standard Governance Audit</p>
                <p className="text-xs text-slate-400">Cryptographic file integrity and robust compliance scoring safeguards.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Credentials Entry */}
        <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center bg-slate-800 text-white">
          {step === "credentials" ? (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold tracking-tight mb-1">Corporate Single Sign-On</h2>
                <p className="text-slate-400 text-sm">Please log in using your corporate registry credentials.</p>
              </div>

              {error && (
                <div className="bg-red-950/40 border border-red-500/30 text-red-300 p-3 rounded-xl text-xs mb-4">
                  {error}
                </div>
              )}

              {/* Instant Mock Login Shortcut */}
              <div className="mb-6 bg-slate-900/40 border border-slate-700 p-4 rounded-xl">
                <p className="text-xs font-semibold tracking-wider uppercase text-slate-400 mb-3 flex items-center gap-1">
                  <UserCheck className="h-3.5 w-3.5 text-brand-blue" /> Quick Access Bid Directory (Click to Impersonate)
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {SAMPLE_TEAM.slice(0, 4).map((user) => (
                    <button
                      key={user.id}
                      type="button"
                      onClick={() => handleMockUserSelect(user)}
                      className={`flex items-center gap-2.5 p-2 rounded-lg text-left transition-all border ${
                        selectedMockUser?.id === user.id
                          ? "bg-brand-blue/15 border-brand-blue"
                          : "bg-slate-800 hover:bg-slate-750 border-slate-700"
                      }`}
                    >
                      <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full border border-slate-600" />
                      <div className="truncate">
                        <p className="text-xs font-bold truncate">{user.name}</p>
                        <p className="text-[10px] text-slate-400 truncate">{user.role}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleCredentialsSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Corporate Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setSelectedMockUser(null);
                      }}
                      placeholder="thabomolefe95@gmail.com"
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none text-white text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Secure Passkey</label>
                  <div className="relative">
                    <KeyRound className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none text-white text-sm"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs font-medium text-slate-400 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded bg-slate-900 border-slate-700 text-brand-blue focus:ring-brand-blue" />
                    Remember on this device
                  </label>
                  <button type="button" onClick={() => setIsForgotPassword(true)} className="text-brand-blue hover:underline">
                    Forgot Password?
                  </button>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-brand-blue hover:bg-blue-600 text-white font-medium py-2.5 rounded-xl transition-all text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-900/30"
                  >
                    Authorize Session <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>

              {/* Social Login Integrations */}
              <div className="mt-8">
                <div className="relative flex items-center justify-center mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-700" />
                  </div>
                  <span className="relative bg-slate-800 px-3 text-xs uppercase tracking-wider text-slate-500">Or integrate federated directories</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setEmail("thabomolefe95@gmail.com");
                      setStep("twoFactor");
                    }}
                    className="flex items-center justify-center gap-2 py-2 border border-slate-700 rounded-xl hover:bg-slate-750 transition-all text-xs font-semibold"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24">
                      <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.448 2.228-2.534 6.545-6.887 6.545-3.757 0-6.824-3.111-6.824-6.945S8.483 7.055 12.24 7.055c2.14 0 3.568.91 4.38 1.691l3.264-3.136C17.79 3.518 15.228 2.4 12.24 2.4 5.922 2.4 1 7.218 1 13.2s4.922 10.8 11.24 10.8c6.6 0 11-4.636 11-11.182 0-.753-.08-1.332-.178-1.533H12.24z"/>
                    </svg>
                    Google Workspace
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEmail("thabomolefe95@gmail.com");
                      setStep("twoFactor");
                    }}
                    className="flex items-center justify-center gap-2 py-2 border border-slate-700 rounded-xl hover:bg-slate-750 transition-all text-xs font-semibold"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 23 23">
                      <path fill="#f35325" d="M0 0h11v11H0z"/>
                      <path fill="#80bb1a" d="M12 0h11v11H12z"/>
                      <path fill="#00a1f1" d="M0 12h11v11H0z"/>
                      <path fill="#ffb900" d="M12 12h11v11H12z"/>
                    </svg>
                    Microsoft 365
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div id="auth-2fa-step">
              <div className="mb-6">
                <h2 className="text-2xl font-bold tracking-tight mb-1 flex items-center gap-2">
                  <ShieldCheck className="h-6 w-6 text-emerald-400" /> Multifactor Verification
                </h2>
                <p className="text-slate-400 text-sm">
                  Enter the secondary code sent to your authenticated mobile registry app.
                </p>
              </div>

              {error && (
                <div className="bg-red-950/40 border border-red-500/30 text-red-300 p-3 rounded-xl text-xs mb-4">
                  {error}
                </div>
              )}

              <form onSubmit={handleTwoFactorVerify} className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">One-Time PIN</label>
                    <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/20">Simulated Code: 4892</span>
                  </div>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={twoFactorCode}
                    onChange={(e) => setTwoFactorCode(e.target.value.replace(/\D/g, ""))}
                    placeholder="4 8 9 2"
                    className="w-full text-center tracking-widest text-2xl py-3 bg-slate-900 border border-slate-700 rounded-xl focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none text-white font-mono font-bold"
                  />
                </div>

                <div className="space-y-3">
                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2.5 rounded-xl transition-all text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30"
                  >
                    Confirm Security Pin
                  </button>
                  <button
                    type="button"
                    onClick={() => { setStep("credentials"); setError(""); }}
                    className="w-full py-2 bg-slate-700 hover:bg-slate-650 text-slate-200 rounded-xl transition-all text-xs font-semibold"
                  >
                    Cancel & Return
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
