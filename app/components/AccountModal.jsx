'use client';

import { useState } from 'react';
import { PMS } from '../data/constants';
import { isValidEmail, isValidMobile, isValidPIN, isValidUPI } from '../utils/formatters';

export default function AccountModal({
  isOpen,
  onClose,
  account,
  onSaveAccount,
}) {
  const [form, setForm] = useState({
    fn: account?.fn || '',
    ln: account?.ln || '',
    em: account?.em || '',
    mb: account?.mb || '',
    mv: account?.mv || false,
    ad: account?.ad || '',
    ci: account?.ci || '',
    st: account?.st || '',
    pin: account?.pin || '',
    pm: account?.pm || 'upi',
    upi: account?.upi || '',
  });

  const [otpState, setOtpState] = useState(null); // { code, exp }
  const [enteredOtp, setEnteredOtp] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleSendOtp = () => {
    if (!isValidMobile(form.mb)) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number first.');
      return;
    }
    const generated = String(Math.floor(100000 + Math.random() * 900000));
    setOtpState({ code: generated, exp: Date.now() + 300000 });
    setErrorMsg('');
  };

  const handleVerifyOtp = () => {
    if (!otpState) return;
    if (enteredOtp.trim() === otpState.code) {
      setForm((prev) => ({ ...prev, mv: true }));
      setOtpState(null);
      setSuccessMsg('Mobile number verified successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
    } else {
      setErrorMsg('Incorrect OTP. Please enter the 6-digit code shown in the demo banner.');
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.fn.trim()) {
      setErrorMsg('First name is required.');
      return;
    }
    if (!form.ln.trim()) {
      setErrorMsg('Last name is required.');
      return;
    }
    if (!isValidEmail(form.em)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!isValidMobile(form.mb)) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!form.ad.trim()) {
      setErrorMsg('Delivery address is required.');
      return;
    }
    if (!form.ci.trim()) {
      setErrorMsg('City is required.');
      return;
    }
    if (!form.st.trim()) {
      setErrorMsg('State is required.');
      return;
    }
    if (!isValidPIN(form.pin)) {
      setErrorMsg('Please enter a valid 6-digit PIN code.');
      return;
    }
    if (form.pm === 'upi' && form.upi && !isValidUPI(form.upi)) {
      setErrorMsg('Please enter a valid UPI ID (e.g. name@bank).');
      return;
    }

    onSaveAccount(form);
    setSuccessMsg('Account details saved securely on your device.');
    setTimeout(() => {
      setSuccessMsg('');
      onClose();
    }, 1200);
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" id="modal-account">
      <div className="modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 560 }}>
        <button className="modal-close" onClick={onClose} aria-label="Close account" id="btn-close-account">
          ✕
        </button>

        <h2>My Account &amp; Delivery Details</h2>
        <p className="mu" style={{ fontSize: 13, marginBottom: 20 }}>
          Your address and contact details are stored securely on this device for seamless checkout.
        </p>

        <form onSubmit={handleSave} className="fm">
          <h3>Personal Details</h3>
          <div className="mrow2">
            <input
              type="text"
              placeholder="First name"
              value={form.fn}
              onChange={(e) => setForm({ ...form, fn: e.target.value })}
              required
              id="input-account-fn"
            />
            <input
              type="text"
              placeholder="Last name"
              value={form.ln}
              onChange={(e) => setForm({ ...form, ln: e.target.value })}
              required
              id="input-account-ln"
            />
          </div>
          <input
            type="email"
            placeholder="Email address (for invoice & tracking)"
            value={form.em}
            onChange={(e) => setForm({ ...form, em: e.target.value })}
            required
            id="input-account-email"
          />

          <h3>Mobile Verification</h3>
          <div className="mrow2">
            <span className="cc91">+91</span>
            <input
              type="tel"
              maxLength={10}
              placeholder="10-digit mobile number"
              value={form.mb}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '');
                setForm({ ...form, mb: val, mv: form.mv && val === form.mb });
              }}
              required
              id="input-account-mobile"
            />
          </div>

          {form.mv ? (
            <p className="vf">✓ Mobile number verified for one-click checkout</p>
          ) : otpState ? (
            <div style={{ display: 'grid', gap: 8 }}>
              <div className="demo">
                Demo Verification: Your 6-digit OTP is <b>{otpState.code}</b>
              </div>
              <div className="mrow2">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit OTP"
                  value={enteredOtp}
                  onChange={(e) => setEnteredOtp(e.target.value.replace(/\D/g, ''))}
                  id="input-account-otp"
                />
                <button
                  type="button"
                  className="pb"
                  onClick={handleVerifyOtp}
                  id="btn-verify-otp"
                >
                  Verify
                </button>
              </div>
            </div>
          ) : (
            <div className="rw">
              <span className="mu" style={{ fontSize: 13 }}>Verify number for courier tracking:</span>
              <button
                type="button"
                onClick={handleSendOtp}
                disabled={!isValidMobile(form.mb)}
                id="btn-send-otp"
              >
                Send OTP
              </button>
            </div>
          )}

          <h3>Delivery Address (India)</h3>
          <input
            type="text"
            placeholder="Flat / House no., Building, Street address"
            value={form.ad}
            onChange={(e) => setForm({ ...form, ad: e.target.value })}
            required
            id="input-account-address"
          />
          <div className="mrow2">
            <input
              type="text"
              placeholder="City"
              value={form.ci}
              onChange={(e) => setForm({ ...form, ci: e.target.value })}
              required
              id="input-account-city"
            />
            <input
              type="text"
              placeholder="State"
              value={form.st}
              onChange={(e) => setForm({ ...form, st: e.target.value })}
              required
              id="input-account-state"
            />
          </div>
          <input
            type="text"
            maxLength={6}
            placeholder="6-digit Indian PIN code"
            value={form.pin}
            onChange={(e) => setForm({ ...form, pin: e.target.value.replace(/\D/g, '') })}
            required
            id="input-account-pin"
          />

          <h3>Preferred Payment Method</h3>
          <div className="sz">
            {PMS.map(([k, name]) => (
              <button
                key={k}
                type="button"
                className={form.pm === k ? 'on' : ''}
                onClick={() => setForm({ ...form, pm: k })}
              >
                {name}
              </button>
            ))}
          </div>

          {form.pm === 'upi' && (
            <input
              type="text"
              placeholder="UPI ID (e.g. name@okhdfcbank)"
              value={form.upi}
              onChange={(e) => setForm({ ...form, upi: e.target.value })}
              id="input-account-upi"
            />
          )}

          {errorMsg && <p className="err">{errorMsg}</p>}
          {successMsg && <p className="vf">{successMsg}</p>}

          <button
            type="submit"
            className="pb"
            style={{ marginTop: 12, padding: '12px 0' }}
            id="btn-save-account"
          >
            Save Account Details
          </button>
        </form>
      </div>
    </div>
  );
}
