"use client";

import { useState } from "react";

export default function Home() {
  const [phone, setPhone] = useState("");

  const handleContinue = () => {
    if (phone.length < 10) {
      alert("Please enter a valid phone number.");
      return;
    }

    alert("OTP verification will be connected here.");
  };

  return (
    <main className="login-page">
      {/* Background decoration */}
      <div className="glow glow-one" />
      <div className="glow glow-two" />

      <section className="login-container">
        {/* Logo */}
        <div className="brand">
          <div className="brand-mark">G</div>
          <span>GROUND UP</span>
        </div>

        {/* Hero */}
        <div className="hero">
          <p className="eyebrow">THE SPORTS NETWORK</p>

          <h1>
            Your sport.
            <br />
            <span>Your people.</span>
          </h1>

          <p className="subtitle">
            Connect with athletes, coaches, scouts, teams and opportunities
            that take your game forward.
          </p>
        </div>

        {/* Login card */}
        <div className="login-card">
          <div className="card-header">
            <h2>Get started</h2>
            <p>Enter your phone number to continue.</p>
          </div>

          <label htmlFor="phone">Phone number</label>

          <div className="phone-input">
            <span>+91</span>

            <input
              id="phone"
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              maxLength={10}
              onChange={(e) =>
                setPhone(e.target.value.replace(/\D/g, ""))
              }
            />
          </div>

          <button className="continue-button" onClick={handleContinue}>
            Continue
            <span>→</span>
          </button>

          <div className="divider">
            <span />
            <p>OR</p>
            <span />
          </div>

          <button className="google-button">
            <span className="google-icon">G</span>
            Continue with Google
          </button>

          <p className="terms">
            By continuing, you agree to our{" "}
            <span>Terms of Service</span> and <span>Privacy Policy</span>.
          </p>
        </div>

        {/* Bottom */}
        <p className="bottom-text">
          Built for everyone who lives for sport.
        </p>
      </section>
    </main>
  );
}