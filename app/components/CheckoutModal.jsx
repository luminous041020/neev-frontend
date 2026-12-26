'use client';

import { useState } from 'react';
import { PMS } from '../data/constants';
import { formatINR, isValidUPI, isValidLuhn } from '../utils/formatters';

export default function CheckoutModal({
  isOpen,
  onClose,
  account,
  totalAmount,
  onOpenAccount,
  onOrderSuccess,
}) {
  const [paymentMethod, setPaymentMethod] = useState(account?.pm || 'upi');
  const [upiId, setUpiId] = useState(account?.upi || '');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  if (!isOpen) return null;

  const isProfileComplete =
    account?.fn &&
    account?.ln &&
    account?.em &&
    account?.mb &&
    account?.ad &&
    account?.ci &&
    account?.pin;

  const handlePay = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (paymentMethod === 'upi') {
      if (!isValidUPI(upiId)) {
        setErrorMsg('Please enter a valid UPI ID (for example name@okhdfcbank or yourname@upi).');
        return;
      }
    } else if (paymentMethod === 'card') {
      const cleanNum = cardNumber.replace(/\s/g, '');
      if (!isValidLuhn(cleanNum)) {
        setErrorMsg('Please enter a valid 16-digit credit or debit card number.');
        return;
      }
      if (!cardName.trim()) {
        setErrorMsg('Please enter the cardholder name.');
        return;
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExp)) {
        setErrorMsg('Please enter a valid expiry date in MM/YY format.');
        return;
      }
      if (!/^\d{3}$/.test(cardCvv)) {
        setErrorMsg('Please enter the 3-digit CVV number.');
        return;
      }
    } else if (paymentMethod === 'nb') {
      if (!selectedBank) {
        setErrorMsg('Please select your bank for Net Banking.');
        return;
      }
    }

    setIsProcessing(true);
    setTimeout(() => {
      const orderId = 'LM' + String(Date.now()).slice(-8);
      setIsProcessing(false);
      setConfirmedOrder({
        id: orderId,
        amount: totalAmount,
        pm: PMS.find((x) => x[0] === paymentMethod)?.[1] || paymentMethod,
        date: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      });
      onOrderSuccess();
    }, 1800);
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" id="modal-checkout">
      <div className="modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 580 }}>
        <button className="modal-close" onClick={onClose} aria-label="Close checkout" id="btn-close-checkout">
          ✕
        </button>

        {confirmedOrder ? (
          <div style={{ textAlign: 'center', padding: '16px 0' }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                background: '#eaf7dc',
                color: 'var(--ac)',
                fontSize: 32,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
              }}
            >
              ✓
            </div>
            <h2>Order Confirmed!</h2>
            <p className="mu" style={{ fontSize: 15, margin: '8px 0 16px' }}>
              Order Reference: <b>#{confirmedOrder.id}</b>
            </p>

            <div
              style={{
                background: 'var(--wl)',
                padding: '16px 20px',
                borderRadius: 8,
                textAlign: 'left',
                margin: '20px 0',
                fontSize: 14,
              }}
            >
              <p>
                <b>Delivery to:</b> {account?.fn} {account?.ln}
              </p>
              <p className="mu" style={{ marginTop: 4 }}>
                {account?.ad}, {account?.ci}, {account?.st} - {account?.pin}
              </p>
              <p className="mu" style={{ marginTop: 4 }}>
                Updates will be sent to <b>+91 {account?.mb}</b> and <b>{account?.em}</b>
              </p>
              <div className="rw" style={{ marginTop: 12, borderTop: '1px solid #ddd', paddingTop: 8 }}>
                <span>Paid via {confirmedOrder.pm} (Demo mode)</span>
                <b>{formatINR(confirmedOrder.amount)}</b>
              </div>
            </div>

            <p style={{ color: 'var(--ac)', fontSize: 13, marginBottom: 20 }}>
              ✦ Free insured delivery expected within 4-7 business days across India.
            </p>

            <button className="pb" onClick={onClose} style={{ padding: '10px 32px' }} id="btn-order-finish">
              Continue Shopping
            </button>
          </div>
        ) : isProcessing ? (
          <div style={{ textAlign: 'center', padding: '48px 0' }}>
            <h2>Processing Payment Securely...</h2>
            <p className="mu" style={{ marginTop: 8 }}>
              Please do not close or refresh this page.
            </p>
          </div>
        ) : !isProfileComplete ? (
          <div>
            <h2>Checkout Details Required</h2>
            <p className="mu" style={{ margin: '14px 0 20px', lineHeight: 1.5 }}>
              Please provide your complete delivery address and contact information in My Account before proceeding with payment.
            </p>
            <button
              className="pb"
              onClick={() => {
                onClose();
                onOpenAccount();
              }}
              style={{ padding: '10px 24px' }}
              id="btn-goto-account"
            >
              Go to My Account
            </button>
          </div>
        ) : (
          <div>
            <h2>Review &amp; Pay</h2>
            
            {/* Delivery preview */}
            <div
              style={{
                background: 'var(--wl)',
                padding: '14px 18px',
                borderRadius: 6,
                margin: '16px 0',
                fontSize: 13.5,
              }}
            >
              <div className="rw">
                <b>Delivery Destination</b>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAccount();
                  }}
                  style={{ border: 0, color: 'var(--ac)', fontSize: 13, fontWeight: 500 }}
                >
                  Edit
                </button>
              </div>
              <p style={{ marginTop: 4 }}>
                <b>{account.fn} {account.ln}</b> • +91 {account.mb}
              </p>
              <p className="mu">
                {account.ad}, {account.ci}, {account.st} - {account.pin}
              </p>
            </div>

            {/* Payment method selector */}
            <h3>Choose Payment Method</h3>
            <div className="sz" style={{ marginBottom: 14 }}>
              {PMS.map(([k, name]) => (
                <button
                  key={k}
                  type="button"
                  className={paymentMethod === k ? 'on' : ''}
                  onClick={() => setPaymentMethod(k)}
                >
                  {name}
                </button>
              ))}
            </div>

            <form onSubmit={handlePay} className="fm">
              {paymentMethod === 'upi' && (
                <div>
                  <label style={{ fontSize: 13, color: '#555', display: 'block', marginBottom: 4 }}>
                    Virtual Payment Address (UPI ID)
                  </label>
                  <input
                    type="text"
                    placeholder="example@okhdfcbank"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    required
                    style={{ width: '100%' }}
                    id="input-pay-upi"
                  />
                  <p className="mu" style={{ fontSize: 12, marginTop: 4 }}>
                    Instant approval via Google Pay, PhonePe, Paytm, or BHIM.
                  </p>
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="fm">
                  <input
                    type="text"
                    maxLength={19}
                    placeholder="Card Number (16 digits)"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/[^\d ]/g, ''))}
                    required
                    id="input-card-num"
                  />
                  <input
                    type="text"
                    placeholder="Cardholder Name"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    required
                    id="input-card-name"
                  />
                  <div className="mrow2">
                    <input
                      type="text"
                      maxLength={5}
                      placeholder="MM/YY"
                      value={cardExp}
                      onChange={(e) => setCardExp(e.target.value)}
                      required
                      id="input-card-exp"
                    />
                    <input
                      type="password"
                      maxLength={3}
                      placeholder="CVV"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                      required
                      id="input-card-cvv"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'nb' && (
                <div>
                  <label style={{ fontSize: 13, color: '#555', display: 'block', marginBottom: 4 }}>
                    Select Your Bank
                  </label>
                  <select
                    value={selectedBank}
                    onChange={(e) => setSelectedBank(e.target.value)}
                    required
                    style={{ width: '100%' }}
                    id="select-pay-bank"
                  >
                    <option value="">Choose bank...</option>
                    <option value="sbi">State Bank of India (SBI)</option>
                    <option value="hdfc">HDFC Bank</option>
                    <option value="icici">ICICI Bank</option>
                    <option value="axis">Axis Bank</option>
                    <option value="kotak">Kotak Mahindra Bank</option>
                  </select>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <p className="mu" style={{ fontSize: 14 }}>
                  Pay cash directly to the courier executive when your artwork is safely delivered.
                </p>
              )}

              {errorMsg && <p className="err">{errorMsg}</p>}

              <div style={{ borderTop: '1px solid var(--ln)', paddingTop: 14, marginTop: 14 }}>
                <div className="rw" style={{ marginBottom: 12 }}>
                  <span>Total Payable:</span>
                  <b style={{ fontSize: 22 }}>{formatINR(totalAmount)}</b>
                </div>
                <button
                  type="submit"
                  className="pb"
                  style={{ width: '100%', padding: '12px 0', fontSize: 16 }}
                  id="btn-complete-pay"
                >
                  Pay {formatINR(totalAmount)} &amp; Place Order
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
