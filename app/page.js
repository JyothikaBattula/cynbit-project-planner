
"use client";

import { useState } from "react";
import {
  SERVICES,
  SIZES,
  TIMELINES,
  validate,
  makePlan,
} from "../lib/scope";

const empty = {
  service: "",
  size: "",
  timeline: "",
  name: "",
  email: "",
  details: "",
  website: "",
};

export default function Planner() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [result, setResult] = useState(null);

  const set = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const ready = form.service && form.size && form.timeline;
  const plan = ready ? makePlan(form) : null;

  const progress = [
    form.service,
    form.size,
    form.timeline,
  ].filter(Boolean).length;

  async function submit(e) {
    e.preventDefault();

    const found = validate(form);
    setErrors(found);

    if (Object.keys(found).length) {
      return setStatus("Please fix the fields marked below.");
    }

    setStatus("Sending…");

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrors(data.errors || {});
        return setStatus(
          data.message || "Please check your answers."
        );
      }

      setStatus("");
      setResult(data);
    } catch {
      setStatus(
        "Network problem. Your answers are still here, so try again."
      );
    }
  }

  const choices = (key, title, options, number) => (
    <fieldset className="planner-fieldset">
      <legend>
        <span className="question-number">{number}</span>
        {title}
      </legend>

      <div className="choice-list">
        {options.map(([value, label]) => (
          <label className="choice" key={value}>
            <input
              type="radio"
              name={key}
              value={value}
              checked={form[key] === value}
              onChange={set(key)}
            />
            <span>{label}</span>
            <span className="choice-check">✓</span>
          </label>
        ))}
      </div>

      {errors[key] && (
        <p className="error">{errors[key]}</p>
      )}
    </fieldset>
  );

  const field = (key, label, Tag = "input", props = {}) => (
    <div className="form-field">
      <label htmlFor={key}>{label}</label>
      <Tag
        id={key}
        value={form[key]}
        onChange={set(key)}
        aria-invalid={!!errors[key]}
        {...props}
      />
      {errors[key] && (
        <p className="error">{errors[key]}</p>
      )}
    </div>
  );

  const Header = () => (
    <nav className="brand-nav">
      <a href="https://www.cynbit.in/" className="brand-logo">
        <span className="brand-symbol">C</span>
        <span>
          CYNBIT
          <small>TECHNOLOGIES</small>
        </span>
      </a>

      <div className="nav-links">
        <a href="https://www.cynbit.in/">Home</a>
        <a href="https://www.cynbit.in/services">Services</a>
        <a href="https://www.cynbit.in/story">About</a>
        <a href="#planner" className="nav-cta">
          Start a project ↗
        </a>
      </div>
    </nav>
  );

  const Footer = () => (
    <footer className="brand-footer">
      <div>
        <div className="footer-brand">CYNBIT TECHNOLOGIES</div>
        <p>Architecting the future with AI automation.</p>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Cynbit Technologies.</span>
        <span>Engineered for Optimism.</span>
        <a href="https://www.cynbit.in/">Official Website ↗</a>
      </div>
    </footer>
  );

  if (result) {
    return (
      <>
        <Header />

        <main className="planner-main">
          <section className="done success-card">
            <div className="success-icon">✓</div>

            <span className="eyebrow">
              PROJECT REQUEST
            </span>

            <h1>
              {result.saved
                ? "Your request is saved."
                : "Request received in demo mode."}
            </h1>

            <p>
              {result.saved
                ? "Thank you for sharing your idea. Your project enquiry has been recorded."
                : "Your project planner is working, but this demo has not stored your request."}
            </p>

            <div className="reference-box">
              <span>Reference ID</span>
              <strong>{result.reference}</strong>
            </div>

            <div className="reference-box">
              <span>Estimated timeline</span>
              <strong>{result.plan.weeks} weeks</strong>
            </div>

            <button
              className="primary-button"
              onClick={() => {
                setResult(null);
                setForm(empty);
                setErrors({});
                setStatus("");
              }}
            >
              Plan another project →
            </button>
          </section>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="planner-main">
        <section className="hero-section">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            YOUR NEXT BIG IDEA STARTS HERE
          </div>

          <h1>
            Great ideas deserve
            <br />
            <span>great engineering.</span>
          </h1>

          <p className="hero-description">
            Tell us what you're envisioning. We'll help turn
            your business requirements into a structured
            technical roadmap.
          </p>

          <div className="hero-details">
            <span>✦ AI-first thinking</span>
            <span>✦ Scalable architecture</span>
            <span>✦ End-to-end development</span>
          </div>
        </section>

        <section className="planner-heading" id="planner">
          <div>
            <span className="eyebrow">PROJECT DISCOVERY</span>
            <h2>Let's plan your project.</h2>
            <p>
              Three quick selections. One clearer direction.
            </p>
          </div>

          <div className="progress-indicator">
            <strong>{progress}/3</strong>
            <span>Steps completed</span>
          </div>
        </section>

        <div className="layout">
          <form onSubmit={submit} noValidate className="planner-form">

            <div className="form-topline">
              <span>PROJECT REQUIREMENTS</span>
              <span>STEP 01 — 03</span>
            </div>

            {choices(
              "service",
              "What do you need?",
              Object.entries(SERVICES).map(([k, v]) => [
                k,
                v.label,
              ]),
              "01"
            )}

            {choices(
              "size",
              "How big is your project?",
              Object.entries(SIZES).map(([k, v]) => [
                k,
                v[0],
              ]),
              "02"
            )}

            {choices(
              "timeline",
              "When do you need it?",
              Object.entries(TIMELINES),
              "03"
            )}

            <div className="form-divider" />

            <div className="contact-heading">
              <span className="eyebrow">ALMOST THERE</span>
              <h3>Tell us how to reach you.</h3>
              <p>
                Share your contact details so the team can
                understand your requirements.
              </p>
            </div>

            {field("name", "Your name", "input", {
              autoComplete: "name",
              placeholder: "Enter your full name",
            })}

            {field("email", "Email address", "input", {
              type: "email",
              autoComplete: "email",
              placeholder: "you@example.com",
            })}

            {field(
              "details",
              "What problem should this solve?",
              "textarea",
              {
                rows: 5,
                maxLength: 1000,
                placeholder:
                  "Tell us about your idea, requirements or business challenge...",
              }
            )}

            <input
              className="trap"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form.website}
              onChange={set("website")}
            />

            <button
              className="primary-button"
              disabled={status === "Sending…"}
            >
              {status === "Sending…"
                ? "Sending your request..."
                : "Submit project request →"}
            </button>

            {status && (
              <p role="status" className="form-status">
                {status}
              </p>
            )}

            <p className="privacy-note">
              Your project information is used to process
              your enquiry.
            </p>
          </form>

          <aside className="roadmap-card" aria-live="polite">
            <div className="roadmap-topline">
              <span className="eyebrow">LIVE PROJECT PREVIEW</span>
              <span className="live-dot">● LIVE</span>
            </div>

            <h2>Your roadmap.</h2>

            {plan ? (
              <>
                <div className="timeline-display">
                  <span>ESTIMATED TIMELINE</span>
                  <strong>
                    {plan.weeks} <small>weeks</small>
                  </strong>
                </div>

                <div className="roadmap-divider" />

                <h3>Development milestones</h3>

                <ol className="roadmap-steps">
                  {plan.steps.map((step, index) => (
                    <li key={step}>
                      <span className="step-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>

                {plan.tight && (
                  <p className="error">
                    This may not fit in one month. A smaller
                    first release is worth discussing.
                  </p>
                )}

                <p className="note">
                  This is an illustrative estimate, not a
                  confirmed project quote.
                </p>
              </>
            ) : (
              <div className="empty-roadmap">
                <div className="roadmap-icon">⌘</div>
                <h3>Your project journey starts here.</h3>
                <p>
                  Select your service, project size and
                  timeline to generate your initial roadmap.
                </p>

                <div className="preview-steps">
                  <span>01 — Discovery</span>
                  <span>02 — Architecture</span>
                  <span>03 — Development</span>
                </div>
              </div>
            )}

            <div className="roadmap-footer">
              BUILT AROUND YOUR REQUIREMENTS.
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}
