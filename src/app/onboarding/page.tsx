"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
  Upload,
} from "lucide-react";

const sports = [
  "Football",
  "Cricket",
  "Basketball",
  "Athletics",
  "Tennis",
  "Badminton",
  "Swimming",
  "Boxing",
  "Wrestling",
  "Hockey",
  "Volleyball",
  "Table Tennis",
  "Other",
];

const roles = [
  "Player",
  "Coach",
  "Scout",
  "Analyst",
  "Trainer",
  "Nutritionist",
  "Physiotherapist",
  "Academy",
  "Team / Club",
  "Tournament Organizer",
  "Sponsor",
];

const interests = [
  "Find Players",
  "Find Coaches",
  "Find Scouts",
  "Find Teams",
  "Find Tournaments",
  "Find Academies",
  "Find Opportunities",
  "Build My Network",
  "Share My Journey",
];

export default function OnboardingPage() {
    const [profileMode, setProfileMode] = useState<"professional" | "casual">(
  "professional");
  const router = useRouter();

  const [step, setStep] = useState(1);

  const [identityType, setIdentityType] = useState("");
  const [identityVerified, setIdentityVerified] = useState(false);

  const [selectedSports, setSelectedSports] = useState<string[]>([]);
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [bio, setBio] = useState("");

  const totalSteps = 5;

  const toggleInterest = (interest: string) => {
    setSelectedInterests((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest]
    );
  };

  const toggleSport = (sport: string) => {
    setSelectedSports((current) =>
        current.includes(sport)
        ? current.filter((item) => item !== sport)
        : [...current, sport]
    );
    };

const toggleRole = (role: string) => {
    setSelectedRoles((current) =>
        current.includes(role)
        ? current.filter((item) => item !== role)
        : [...current, role]
    );
    };
  const canContinue = () => {
    if (step === 1) return identityType !== "" && identityVerified;
    if (step === 2) return selectedSports.length > 0;
    if (step === 3) return selectedRoles.length > 0;
    if (step === 4) return selectedInterests.length > 0;
    if (step === 5) return name.trim() !== "";

    return false;
  };

  const handleContinue = () => {
    if (!canContinue()) return;

    if (step < totalSteps) {
      setStep((current) => current + 1);
    } else {
      // Frontend prototype for now.
      // Later this will save the profile to the backend.
      router.push("/home");
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((current) => current - 1);
    } else {
      router.push("/");
    }
  };

  return (
    <main className="onboarding-page">
      <div className="onboarding-glow onboarding-glow-one" />
      <div className="onboarding-glow onboarding-glow-two" />

      <div className="onboarding-wrapper">
        {/* HEADER */}

        <header className="onboarding-header">
          <button className="back-button" onClick={handleBack}>
            <ArrowLeft size={18} />
            <span>Back</span>
          </button>

          <div className="onboarding-brand">
            <div className="small-logo">G</div>
            <span>GROUND UP</span>
          </div>

          <div className="step-counter">
            {String(step).padStart(2, "0")} /{" "}
            {String(totalSteps).padStart(2, "0")}
          </div>
        </header>

        {/* PROGRESS */}

        <div className="progress-container">
          <div
            className="progress-bar"
            style={{
              width: `${(step / totalSteps) * 100}%`,
            }}
          />
        </div>

        {/* CONTENT */}

        <section className="onboarding-content">
          {/* STEP 1 */}

          {step === 1 && (
            <div className="step-content">
              <div className="step-icon">
                <ShieldCheck size={25} />
              </div>

              <p className="step-eyebrow">01 — IDENTITY</p>

              <h1>
                Let&apos;s make sure
                <br />
                <span>you&apos;re real.</span>
              </h1>

              <p className="step-description">
                Ground Up is built around real sporting connections.
                Verification helps us keep the community trustworthy.
              </p>

              <div className="option-grid two-column">
                <button
                  className={`choice-card ${
                    identityType === "Aadhaar" ? "selected" : ""
                  }`}
                  onClick={() => setIdentityType("Aadhaar")}
                >
                  <div>
                    <strong>Aadhaar</strong>
                    <p>Government identity</p>
                  </div>

                  {identityType === "Aadhaar" && (
                    <Check size={19} />
                  )}
                </button>

                <button
                  className={`choice-card ${
                    identityType === "Other ID" ? "selected" : ""
                  }`}
                  onClick={() => setIdentityType("Other ID")}
                >
                  <div>
                    <strong>Other ID</strong>
                    <p>Passport / Driving licence</p>
                  </div>

                  {identityType === "Other ID" && (
                    <Check size={19} />
                  )}
                </button>
              </div>

              {identityType && (
                <button
                  className={`verification-box ${
                    identityVerified ? "verified" : ""
                  }`}
                  onClick={() => setIdentityVerified(true)}
                >
                  {identityVerified ? (
                    <>
                      <div className="verification-check">
                        <Check size={16} />
                      </div>

                      <div>
                        <strong>Identity verified</strong>
                        <p>Prototype verification complete</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="upload-icon">
                        <Upload size={18} />
                      </div>

                      <div>
                        <strong>Verify your identity</strong>
                        <p>
                          Upload your {identityType} document
                        </p>
                      </div>

                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              )}

              <p className="privacy-note">
                Your identity information will be securely handled.
                We&apos;ll connect real verification later.
              </p>
            </div>
          )}

          {/* STEP 2 */}

          {step === 2 && (
            <div className="step-content">
              <p className="step-eyebrow">02 — SPORT</p>

              <h1>
                What&apos;s
                <br />
                <span>your sport?</span>
              </h1>

              <p className="step-description">
                Choose the sport you want Ground Up to build your
                network around.
              </p>

              <div className="sport-grid">
            {sports.map((item) => (
                <button
                key={item}
                type="button"
                className={`sport-card ${
                    selectedSports.includes(item) ? "selected" : ""
                }`}
                onClick={() => toggleSport(item)}
                >
                <span>{item}</span>

                {selectedSports.includes(item) && <Check size={17} />}
                </button>
            ))}
            </div>
                        </div>
            
          )}

          {/* STEP 3 */}

          {step === 3 && (
            <div className="step-content">
              <p className="step-eyebrow">03 — YOUR ROLE</p>

              <h1>
                What do you
                <br />
                <span>do in sport?</span>
              </h1>

              <p className="step-description">
                Your role helps us connect you with the right people
                and opportunities.
              </p>

            <div className="role-grid">
            {roles.map((item) => (
                <button
                key={item}
                type="button"
                className={`role-card ${
                    selectedRoles.includes(item) ? "selected" : ""
                }`}
                onClick={() => toggleRole(item)}
                >
                <span>{item}</span>

                {selectedRoles.includes(item) && <Check size={17} />}
                </button>
            ))}
            </div>
            </div>
          )}

          {/* STEP 4 */}

          {step === 4 && (
            <div className="step-content">
              <p className="step-eyebrow">04 — INTERESTS</p>

              <h1>
                What are you
                <br />
                <span>looking for?</span>
              </h1>

              <p className="step-description">
                Pick everything that matters to you. This will shape
                your Ground Up experience.
              </p>

              <div className="interest-grid">
                {interests.map((item) => {
                  const selected = selectedInterests.includes(item);

                  return (
                    <button
                      key={item}
                      className={`interest-card ${
                        selected ? "selected" : ""
                      }`}
                      onClick={() => toggleInterest(item)}
                    >
                      <span>{item}</span>

                      <div
                        className={`interest-checkbox ${
                          selected ? "checked" : ""
                        }`}
                      >
                        {selected && <Check size={13} />}
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="selection-count">
                {selectedInterests.length} selected
              </p>
            </div>
          )}

{/* STEP 5 */}

{step === 5 && (
  <div className="step-content">
    <p className="step-eyebrow">05 — YOUR PROFILE</p>

    <h1>
      Tell us a little
      <br />
      <span>about yourself.</span>
    </h1>

    <p className="step-description">
      You can always change these details later.
    </p>

    {/* PROFILE MODE */}
    <div className="mode-section">
      <p className="step-eyebrow">PROFILE MODE</p>

      <h2>How do you want to use Ground Up?</h2>

      <p className="step-description">
        You can switch this anytime. Your sports and roles won't change.
      </p>

      <div className="mode-grid">
        <button
          type="button"
          className={`mode-card ${
            profileMode === "professional" ? "selected" : ""
          }`}
          onClick={() => setProfileMode("professional")}
        >
          <div className="mode-card-top">
            <span>🏆</span>

            {profileMode === "professional" && <Check size={17} />}
          </div>

          <h3>Professional</h3>

          <p>
            Find players, coaches, scouts, teams, tournaments and serious
            opportunities.
          </p>
        </button>

        <button
          type="button"
          className={`mode-card ${
            profileMode === "casual" ? "selected" : ""
          }`}
          onClick={() => setProfileMode("casual")}
        >
          <div className="mode-card-top">
            <span>⚡</span>

            {profileMode === "casual" && <Check size={17} />}
          </div>

          <h3>Casual</h3>

          <p>
            Explore sports, connect with people and discover content across
            different interests.
          </p>
        </button>
      </div>
    </div>

    {/* EXISTING PROFILE FORM */}
    <div className="profile-form">
      <div className="avatar-placeholder">
        <span>
          {name ? name.charAt(0).toUpperCase() : "G"}
        </span>

        <button type="button">Add photo</button>
      </div>

      <div className="input-group">
        <label>FULL NAME</label>

        <input
          type="text"
          placeholder="Your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>LOCATION</label>

        <input
          type="text"
          placeholder="City, Country"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>BIO</label>

        <textarea
          placeholder="Tell people what you do..."
          value={bio}
          maxLength={180}
          onChange={(e) => setBio(e.target.value)}
        />

        <span className="character-count">
          {bio.length}/180
        </span>
      </div>
    </div>
  </div>
)}
        </section>

        {/* FOOTER */}

        <footer className="onboarding-footer">
          <div className="summary">
            {selectedSports.map((item) => (
            <span key={item}>{item}</span>
            ))}

            {selectedRoles.map((item) => (
            <span key={item}>{item}</span>
            ))}
                    </div>

          <button
            className={`continue-onboarding ${
              !canContinue() ? "disabled" : ""
            }`}
            onClick={handleContinue}
            disabled={!canContinue()}
          >
            <span>
              {step === totalSteps
                ? "Enter Ground Up"
                : "Continue"}
            </span>

            <ArrowRight size={19} />
          </button>
        </footer>
      </div>
    </main>
  );
}