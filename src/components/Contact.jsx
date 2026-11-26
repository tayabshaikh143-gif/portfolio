import { useEffect, useRef, useState } from "react";
import {
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import { profile } from "../data/profile";
import { Stagger, StaggerItem } from "../motion";
import Section from "./Section";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
  const [status, setStatus] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [copyStatus, setCopyStatus] = useState("");
  const copyTimer = useRef(null);

  useEffect(
    () => () => {
      if (copyTimer.current) {
        window.clearTimeout(copyTimer.current);
      }
    },
    [],
  );

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const nextErrors = {};

    if (!name) {
      nextErrors.name = "Please add your name.";
    }

    if (!email) {
      nextErrors.email = "Please add your email address.";
    } else if (!emailPattern.test(email)) {
      nextErrors.email = "Enter a valid email address, such as you@example.com.";
    }

    if (!message) {
      nextErrors.message = "Please write a short message.";
    }

    setFieldErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("Please review the highlighted fields before preparing your email.");
      const firstInvalid = ["name", "email", "message"].find(
        (field) => nextErrors[field],
      );
      const field = form.elements.namedItem(firstInvalid);
      if (field instanceof HTMLElement) {
        window.requestAnimationFrame(() => field.focus());
      }
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `${message}\n\nFrom: ${name}\nEmail: ${email}`,
    );

    setStatus(
      "Your email app should open with a prepared message. Review it there before sending.",
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleFieldInput = (event) => {
    const fieldName = event.target.name;
    if (!fieldErrors[fieldName]) {
      return;
    }

    setFieldErrors((current) => {
      const next = { ...current };
      delete next[fieldName];
      return next;
    });
    setStatus("");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("Email address copied.");
      if (copyTimer.current) {
        window.clearTimeout(copyTimer.current);
      }
      copyTimer.current = window.setTimeout(() => setCopyStatus(""), 3000);
    } catch {
      setCopyStatus(
        "Copying is unavailable in this browser. Use the email link instead.",
      );
    }
  };

  return (
    <Section
      id="contact"
      number="13"
      title="Contact"
      intro="If you are working on something thoughtful, or you have an opportunity to share, I would be glad to hear from you."
      className="contact"
      tone="dark"
    >
      <Stagger className="contact__layout" amount={0.08}>
        <StaggerItem className="contact__details">
          <h3>Let us start a conversation.</h3>
          <p className="contact__body">
            I am open to internships, collaborations, and opportunities to learn
            by building. Email is the most direct route.
          </p>

          <div className="contact__email-block">
            <span className="contact__label">Professional email</span>
            <a className="contact__email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="contact__email-actions">
              <a
                className="button button--primary"
                href={`mailto:${profile.email}`}
              >
                Email me
                <FiArrowUpRight aria-hidden="true" />
              </a>
              <button
                className="button button--outline-light button--icon"
                type="button"
                onClick={copyEmail}
              >
                {copyStatus === "Email address copied." ? (
                  <FiCheck aria-hidden="true" />
                ) : (
                  <FiCopy aria-hidden="true" />
                )}
                <span>
                  {copyStatus === "Email address copied." ? "Copied" : "Copy"}
                </span>
              </button>
            </div>
            <p className="contact__copy-status" role="status" aria-live="polite">
              {copyStatus}
            </p>
          </div>

          <dl className="contact__meta">
            <div>
              <dt>
                <FiMapPin aria-hidden="true" />
                University
              </dt>
              <dd>{profile.university}</dd>
            </div>
            <div>
              <dt>
                <FiMail aria-hidden="true" />
                Availability
              </dt>
              <dd>{profile.availability}</dd>
            </div>
          </dl>
        </StaggerItem>

        <StaggerItem className="contact__form-panel">
          <div className="contact__form-head">
            <span className="contact__form-icon" aria-hidden="true">
              <FiMail />
            </span>
            <div>
              <h3>Prepare an email</h3>
              <p id="contact-form-note">
                This form does not send data to a server. It opens a pre-filled
                message in your email app.
              </p>
            </div>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
            onInput={handleFieldInput}
            aria-describedby="contact-form-note"
            noValidate
          >
            <div className="contact-form__row">
              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  autoCapitalize="words"
                  placeholder="Your name"
                  maxLength="90"
                  required
                  aria-invalid={fieldErrors.name ? "true" : undefined}
                  aria-describedby={
                    fieldErrors.name ? "contact-name-error" : undefined
                  }
                />
                {fieldErrors.name ? (
                  <p className="field__error" id="contact-name-error">
                    {fieldErrors.name}
                  </p>
                ) : null}
              </div>

              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck="false"
                  placeholder="you@example.com"
                  maxLength="254"
                  required
                  aria-invalid={fieldErrors.email ? "true" : undefined}
                  aria-describedby={
                    fieldErrors.email ? "contact-email-error" : undefined
                  }
                />
                {fieldErrors.email ? (
                  <p className="field__error" id="contact-email-error">
                    {fieldErrors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="What would you like to talk about?"
                maxLength="2000"
                required
                enterKeyHint="send"
                aria-invalid={fieldErrors.message ? "true" : undefined}
                aria-describedby={
                  fieldErrors.message ? "contact-message-error" : undefined
                }
              />
              {fieldErrors.message ? (
                <p className="field__error" id="contact-message-error">
                  {fieldErrors.message}
                </p>
              ) : null}
            </div>

            <button className="button button--primary" type="submit">
              Open email draft
              <FiArrowUpRight aria-hidden="true" />
            </button>

            <p className="contact-form__status" role="status" aria-live="polite">
              {status}
            </p>
          </form>
        </StaggerItem>
      </Stagger>
    </Section>
  );
}
