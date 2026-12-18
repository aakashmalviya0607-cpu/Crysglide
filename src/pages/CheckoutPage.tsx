import React, { useRef, useState } from 'react';
import { AppView, CHECKOUT_THUMB_IMAGE, CRYSGLIDE_PRODUCT } from '../data/product';
import { ResilientImage } from '../components/ResilientImage';

interface CheckoutPageProps {
  qty: number;
  onUpdateQty: (newQty: number) => void;
  onOrderSuccess: () => void;
  onNavigate: (view: AppView, hash?: string) => void;
}

interface PlacedOrder {
  orderNumber: string;
  fullName: string;
  cityState: string;
  pincode: string;
  qty: number;
  paymentMethod: 'prepaid' | 'cod';
  total: number;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  qty,
  onUpdateQty,
  onOrderSuccess,
  onNavigate,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [pincode, setPincode] = useState('');
  const [cityState, setCityState] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'prepaid' | 'cod'>('prepaid');
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);

  const bannerRef = useRef<HTMLDivElement>(null);

  const activeQty = Math.max(1, qty);
  const subtotal = activeQty * CRYSGLIDE_PRODUCT.codPrice;
  const discount = paymentMethod === 'prepaid' ? activeQty * CRYSGLIDE_PRODUCT.prepaidDiscount : 0;
  const total = subtotal - discount;

  const isPincodeValid = /^\d{6}$/.test(pincode.trim());
  const pincodeMessage = isPincodeValid
    ? `Delivery available to ${pincode.trim()}: Arrives in 2–7 days (Free shipping)`
    : 'Standard Pan-India Delivery: Arrives in 2–7 days (Free shipping)';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNum = `RK-${Math.floor(1000 + Math.random() * 9000)}`;
    setPlacedOrder({
      orderNumber: orderNum,
      fullName: fullName.trim() || 'Customer',
      cityState: cityState.trim(),
      pincode: pincode.trim(),
      qty: activeQty,
      paymentMethod,
      total,
    });
    onOrderSuccess();
    window.setTimeout(() => {
      bannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
  };

  return (
    <main className="flex-1 py-gutter-lg lg:py-gutter-xl">
      <div className="max-w-6xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Delivery &amp; payment
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Pan-India delivery in 2–7 days. Pay online via UPI or cards to save ₹100 instantly.
          </p>
        </div>

        {/* Order Confirmation Banner */}
        {placedOrder && (
          <div
            ref={bannerRef}
            role="status"
            className="rounded-xl bg-light-primary-container text-light-on-primary-container p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
          >
            <div className="flex items-start gap-gutter-md">
              <span className="material-symbols-outlined text-[28px] shrink-0" aria-hidden="true">
                check_circle
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-title-lg">
                  Order #{placedOrder.orderNumber} placed with Ripkart
                </h2>
                <p className="font-body text-body-md">
                  {placedOrder.qty} × Crysglide Pad, Pack of 2 (
                  {placedOrder.paymentMethod === 'prepaid'
                    ? `₹${placedOrder.total.toLocaleString('en-IN')} Prepaid`
                    : `₹${placedOrder.total.toLocaleString('en-IN')} Cash on Delivery`}
                  ) will arrive at {placedOrder.cityState} ({placedOrder.pincode}) in 2–7 days.
                  Tracking details have been sent to your phone.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('storefront', 'top')}
              className="shrink-0 inline-flex items-center justify-center px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
            >
              <span>Continue shopping</span>
            </button>
          </div>
        )}

        {/* 2-Column Checkout Grid */}
        <form
          id="delivery-form"
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
        >
          {/* Left Column: Address & Payment */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            {/* Step 1: Contact & Delivery Address */}
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  1. Delivery address
                </h2>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Hostel, PG, or home
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs sm:col-span-2">
                  <label
                    htmlFor="full-name"
                    className="font-label text-label-lg text-light-on-surface"
                  >
                    Full name
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="phone" className="font-label text-label-lg text-light-on-surface">
                    Mobile number (for tracking)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="email" className="font-label text-label-lg text-light-on-surface">
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya@college.edu.in"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs sm:col-span-2">
                  <label
                    htmlFor="address-line"
                    className="font-label text-label-lg text-light-on-surface"
                  >
                    House, hostel block, or apartment
                  </label>
                  <input
                    id="address-line"
                    type="text"
                    required
                    value={addressLine}
                    onChange={(e) => setAddressLine(e.target.value)}
                    placeholder="Room 204, Kaveri Hostel, Indiranagar"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="pincode"
                    className="font-label text-label-lg text-light-on-surface"
                  >
                    PIN code
                  </label>
                  <input
                    id="pincode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="560038"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-mono text-mono-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="city-state"
                    className="font-label text-label-lg text-light-on-surface"
                  >
                    City &amp; State
                  </label>
                  <input
                    id="city-state"
                    type="text"
                    required
                    value={cityState}
                    onChange={(e) => setCityState(e.target.value)}
                    placeholder="Bengaluru, Karnataka"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </div>

              {/* Live Delivery Estimate Strip */}
              <div className="rounded-md bg-light-surface-container-low border border-light-surface-variant px-gutter-md py-2.5 flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-[18px] text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  local_shipping
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {pincodeMessage}
                </span>
              </div>
            </section>

            {/* Step 2: Payment Method */}
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  2. Payment method
                </h2>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm">
                  <span>Save ₹100 online</span>
                </span>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                {/* Option A: Prepaid UPI / Cards */}
                <label
                  className={`cursor-pointer rounded-lg p-gutter-md flex flex-col gap-gutter-sm transition-colors ${
                    paymentMethod === 'prepaid'
                      ? 'border-2 border-light-primary bg-light-surface-container-low'
                      : 'border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
                  }`}
                >
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm">
                      <input
                        type="radio"
                        name="payment-method"
                        value="prepaid"
                        checked={paymentMethod === 'prepaid'}
                        onChange={() => setPaymentMethod('prepaid')}
                        className="accent-light-primary text-light-primary focus:ring-light-primary"
                      />
                      <span className="font-headline text-title-md text-light-on-surface">
                        Pay online (UPI / Cards / Netbanking)
                      </span>
                    </div>
                    <span className="font-mono text-mono-md text-light-primary tabular-nums">
                      ₹{(activeQty * CRYSGLIDE_PRODUCT.prepaidPrice).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="pl-6 font-body text-body-sm text-light-on-surface-variant">
                    Instant ₹100/pack prepaid discount applied. Supports Google Pay, PhonePe, Paytm,
                    and all Indian bank cards.
                  </p>
                </label>

                {/* Option B: Cash on Delivery */}
                <label
                  className={`cursor-pointer rounded-lg p-gutter-md flex flex-col gap-gutter-xs transition-colors ${
                    paymentMethod === 'cod'
                      ? 'border-2 border-light-primary bg-light-surface-container-low'
                      : 'border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
                  }`}
                >
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm">
                      <input
                        type="radio"
                        name="payment-method"
                        value="cod"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="accent-light-primary text-light-primary focus:ring-light-primary"
                      />
                      <span className="font-headline text-title-md text-light-on-surface">
                        Cash on Delivery (COD)
                      </span>
                    </div>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                      ₹{(activeQty * CRYSGLIDE_PRODUCT.codPrice).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="pl-6 font-body text-body-sm text-light-on-surface-variant">
                    Pay via cash or UPI QR at your doorstep when your parcel arrives.
                  </p>
                </label>
              </div>
            </section>
          </div>

          {/* Right Column: Order Summary */}
          <aside className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-title-lg text-light-on-surface">Order summary</h2>

            {/* Item Row */}
            <div className="flex items-start gap-gutter-md pb-gutter-md border-b border-light-surface-variant">
              <ResilientImage
                src={CHECKOUT_THUMB_IMAGE.src}
                alt={CHECKOUT_THUMB_IMAGE.alt}
                fallbackLabel={CHECKOUT_THUMB_IMAGE.fallbackLabel}
                className="w-20 h-20 rounded-md object-cover border border-light-outline-variant bg-light-surface-container-low shrink-0"
              />
              <div className="flex-1 flex flex-col gap-gutter-xs">
                <span className="font-headline text-title-md text-light-on-surface">
                  Crysglide Pad, Pack of 2 (Him &amp; Her)
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  2 × Crysglide Pad (Blue &amp; Pink)
                </span>
                <div className="flex items-center justify-between pt-gutter-xs">
                  <div className="inline-flex items-center border border-light-outline-variant rounded-md">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(Math.max(1, activeQty - 1))}
                      aria-label="Decrease quantity"
                      className="w-7 h-7 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                    >
                      -
                    </button>
                    <span className="w-7 text-center font-mono text-body-sm text-light-on-surface tabular-nums">
                      {activeQty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(activeQty + 1)}
                      aria-label="Increase quantity"
                      className="w-7 h-7 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Subtotal
                </span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-primary">
                  Prepaid online offer
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  {discount > 0 ? `-₹${discount.toLocaleString('en-IN')}` : '₹0'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Shipping (2–7 days)
                </span>
                <span className="font-mono text-mono-md text-light-primary">Free</span>
              </div>

              <div className="pt-gutter-sm border-t border-light-surface-variant flex items-center justify-between">
                <span className="font-headline text-title-lg text-light-on-surface">
                  Total payable
                </span>
                <span className="font-mono text-headline-md text-light-primary tabular-nums">
                  ₹{total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                lock
              </span>
              <span>
                {paymentMethod === 'prepaid'
                  ? `Pay ₹${total.toLocaleString('en-IN')} securely`
                  : `Place COD order — ₹${total.toLocaleString('en-IN')}`}
              </span>
            </button>

            {/* Trust & Return Policy Box */}
            <div className="rounded-lg bg-light-surface-container-low border border-light-surface-variant p-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-[18px] text-light-primary"
                  aria-hidden="true"
                >
                  verified_user
                </span>
                <span className="font-label text-label-lg text-light-on-surface">
                  Ripkart Delivery &amp; Return Promise
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Delivery in 2–7 days in discreet, unbranded packaging. 24-hour return policy for
                damaged or unused items.
              </p>
            </div>
          </aside>
        </form>
      </div>
    </main>
  );
};
