import React, { useEffect, useState } from 'react';
import { X, ArrowRight, ArrowUpRight, Building, Mail, User } from 'lucide-react';
import { APP_SIGNUP_URL, SALES_EMAIL, LEADS_API_URL } from '../config/app';

// "Book a demo" / "Contact sales" request. Trials don't come here: they go
// straight to the app's self-serve sign-up (see config/app.js).
// The request is POSTed to the app's /api/leads, which stores it and emails
// the sales team. It is only shown as sent once the server has accepted it.
export const LeadModal = ({ isOpen, onClose, initialData = {} }) => {
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('Industrial Engineer');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot, hidden from people
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({}); // by input id

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') { setSubmitted(false); onClose(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => { if (!isOpen) setFieldErrors({}); }, [isOpen]);

  // The page behind stays still while the form is open. The padding fills the space the
  // scrollbar leaves, so the page doesn't shift sideways.
  useEffect(() => {
    if (!isOpen) return undefined;
    const { style } = document.body;
    const prev = { overflow: style.overflow, paddingRight: style.paddingRight };
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    style.overflow = 'hidden';
    if (scrollbar > 0) style.paddingRight = `${scrollbar}px`;
    return () => {
      style.overflow = prev.overflow;
      style.paddingRight = prev.paddingRight;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const plan = initialData.plan && initialData.plan !== 'Trial' ? initialData.plan : null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    // Own messages under each field instead of the browser's popup (the form is noValidate).
    const problems = {};
    if (!fullName.trim()) problems['lm-name'] = 'Enter your full name.';
    if (!workEmail.trim()) problems['lm-email'] = 'Enter your work email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) problems['lm-email'] = 'Enter a valid email, like name@company.com.';
    if (!companyName.trim()) problems['lm-company'] = 'Enter your company or plant.';
    setFieldErrors(problems);
    const firstProblem = Object.keys(problems)[0];
    if (firstProblem) {
      setError('');
      document.getElementById(firstProblem)?.focus();
      return;
    }
    setSending(true);
    setError('');
    try {
      const res = await fetch(LEADS_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName,
          email: workEmail,
          company: companyName,
          role,
          plan: plan || null,
          message: message || null,
          source: window.location.pathname + window.location.hash,
          website: website || null,
        }),
      });
      if (res.status === 429) throw new Error('Too many requests. Please wait a minute and try again.');
      if (res.status === 422) throw new Error('Please check your details: the email address looks invalid.');
      if (!res.ok) throw new Error('We could not send your request.');
      setSubmitted(true);
    } catch (err) {
      const base = err instanceof TypeError ? 'We could not reach our server.' : err.message;
      setError(SALES_EMAIL ? `${base} You can also email us at ${SALES_EMAIL}.` : base);
    } finally {
      setSending(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  // 16px on phones: iOS Safari zooms the page when a focused field's text is smaller.
  const inputCls = 'w-full pl-10 pr-3.5 py-2.5 text-base sm:text-sm bg-slate-50 border text-slate-900 placeholder-slate-400 rounded-xl focus:bg-white focus:outline-none transition-colors';
  const fieldProps = (id, setValue) => ({
    id,
    required: true,
    onChange: (e) => {
      setValue(e.target.value);
      if (fieldErrors[id]) setFieldErrors(({ [id]: _, ...rest }) => rest);
    },
    className: `${inputCls} ${fieldErrors[id] ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-slate-400'}`,
    'aria-invalid': Boolean(fieldErrors[id]),
    'aria-describedby': fieldErrors[id] ? `${id}-error` : undefined,
  });
  const fieldError = (id) => fieldErrors[id] && (
    <p id={`${id}-error`} className="mt-1 text-xs text-red-600">{fieldErrors[id]}</p>
  );

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[rgb(17_19_24/22%)] backdrop-blur-[4px] animate-in fade-in duration-150"
      onClick={handleClose}
    >
      <div className="min-h-full flex items-center justify-center p-3 sm:p-4">
        <div
          className="relative bg-white text-slate-900 rounded-3xl max-w-lg w-full p-5 sm:p-8 shadow-2xl border border-slate-200 my-auto"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-modal-title"
        >
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

        {submitted ? (
          <div className="text-center py-6">
            <svg viewBox="0 0 64 64" className="success-tick w-16 h-16 mx-auto mb-4 text-emerald-600" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle className="success-tick-fill" cx="32" cy="32" r="30" fill="currentColor" />
              <circle className="success-tick-ring" cx="32" cy="32" r="30" pathLength="1" stroke="currentColor" strokeWidth="3" transform="rotate(-90 32 32)" />
              <path className="success-tick-mark" d="M20 33l8.5 8.5L45 25" pathLength="1" stroke="#fff" strokeWidth="5" />
            </svg>
            <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">Request received</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
              Thanks, {fullName.split(' ')[0] || 'there'}. Our team will reply to <strong>{workEmail}</strong> within one business day.
            </p>
            <div className="mt-6 pt-6 border-t border-slate-100 space-y-3">
              <a
                href={APP_SIGNUP_URL}
                className="w-full py-3.5 bg-black text-white rounded-full font-semibold text-sm hover:bg-neutral-800 transition-all cursor-pointer shadow-sm flex items-center justify-center gap-2"
              >
                Meanwhile, start a free trial <ArrowUpRight className="w-4 h-4" />
              </a>
              <button onClick={handleClose} className="text-sm text-slate-500 hover:text-slate-800 cursor-pointer">
                Back to website
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <p className="mb-2 pr-10 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                {plan ? 'Contact sales' : 'Live product demo'}
              </p>
              <h3 id="lead-modal-title" className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                {plan ? `Talk to us about ${plan}` : 'Book a guided iVSM walkthrough'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Tell us about your plant and we'll show you iVSM on a value stream like yours.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
              <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
                <label htmlFor="lm-website">Website</label>
                <input id="lm-website" type="text" tabIndex={-1} autoComplete="off" value={website}
                  onChange={(e) => setWebsite(e.target.value)} />
              </div>
              <div>
                <label htmlFor="lm-name" className="block text-xs font-medium text-slate-700 mb-1">Full name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input type="text" placeholder="e.g. Ramesh Patel" value={fullName} {...fieldProps('lm-name', setFullName)} />
                </div>
                {fieldError('lm-name')}
              </div>

              <div>
                <label htmlFor="lm-email" className="block text-xs font-medium text-slate-700 mb-1">Work email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input type="email" placeholder="name@company.com" value={workEmail} {...fieldProps('lm-email', setWorkEmail)} />
                </div>
                {fieldError('lm-email')}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="lm-company" className="block text-xs font-medium text-slate-700 mb-1">Company / plant</label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input type="text" placeholder="Manufacturing Ltd" value={companyName} {...fieldProps('lm-company', setCompanyName)} />
                  </div>
                  {fieldError('lm-company')}
                </div>
                <div>
                  <label htmlFor="lm-role" className="block text-xs font-medium text-slate-700 mb-1">Your role</label>
                  <select id="lm-role" value={role} onChange={(e) => setRole(e.target.value)}
                    className="w-full px-3 py-2.5 text-base sm:text-sm bg-slate-50 border border-slate-200 text-slate-900 rounded-xl focus:border-slate-400 focus:bg-white focus:outline-none transition-colors">
                    <option>Industrial Engineer</option>
                    <option>Lean Consultant</option>
                    <option>Plant / Ops Manager</option>
                    <option>CI / OpEx Director</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="lm-msg" className="block text-xs font-medium text-slate-700 mb-1">What would you like to see? <span className="text-slate-400">(optional)</span></label>
                <textarea id="lm-msg" rows={3} value={message} onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g. 3 assembly lines, 2 plants, mapping lead time from supplier to customer"
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl focus:border-slate-400 focus:bg-white focus:outline-none transition-colors resize-none" />
              </div>

              <div className="pt-2">
                {error && (
                  <p role="alert" className="mb-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">{error}</p>
                )}
                <button type="submit" disabled={sending}
                  className="w-full py-3.5 px-4 bg-black hover:bg-neutral-800 active:scale-98 text-white rounded-full font-semibold text-sm shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-wait">
                  <span>{sending ? 'Sending…' : 'Send request'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="mt-3 text-center text-xs text-slate-500">
                  Prefer to explore on your own?{' '}
                  <a href={APP_SIGNUP_URL} className="font-semibold text-slate-800 underline underline-offset-2">Start a free trial</a>
                </p>
              </div>
            </form>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};
