import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { T, useLanguage } from '../i18n/LanguageContext';
import Icon from '../components/Icon';
import { clinic, whatsappLink } from '../data/clinic';
import './EmailClinic.css';

const initialForm = {
  name: '',
  phone: '',
  message: '',
  website: '',
};

function buildFormattedBody(form) {
  const lines = [
    `Name: ${form.name.trim()}`,
    form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
    '',
    'Message:',
    form.message.trim(),
    '',
    `Sent via ${clinic.name} website`,
  ].filter((line) => line !== null);
  return lines.join('\n');
}

function buildGmailComposeUrl(subject, body) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: clinic.email,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function buildMailtoUrl(subject, body) {
  return `mailto:${clinic.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function EmailClinic() {
  const { t } = useLanguage();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const statusRef = useRef(null);

  const phoneHref = `tel:+${clinic.phone.replace(/\D/g, '')}`;

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.phone.trim()) next.phone = 'Please enter your phone number.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const copyText = async (text, onSuccess) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        onSuccess();
        return;
      }
    } catch {
      // Fallback below
    }
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      onSuccess();
    } catch {
      // Ignore if clipboard is blocked
    }
  };

  const handleCopyClinicEmail = () => {
    copyText(clinic.email, () => {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2600);
    });
  };

  const handleCopyComposedMessage = () => {
    if (!result) return;
    const fullText = `To: ${clinic.email}\nSubject: ${result.subject}\n\n${result.body}`;
    copyText(fullText, () => {
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2600);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.website) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      document.getElementById(`email-field-${firstKey}`)?.focus();
      return;
    }

    const composedSubject = `Enquiry from ${form.name.trim()}`;
    const composedBody = buildFormattedBody(form);
    const summary = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
    };

    setSubmitting(true);
    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 9000);
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(clinic.email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: summary.name,
          phone: summary.phone,
          message: summary.message,
          _subject: composedSubject,
          _template: 'table',
          _captcha: 'false',
        }),
        signal: controller.signal,
      });
      window.clearTimeout(timeoutId);

      const data = await response.json().catch(() => ({}));
      const isSuccess = response.ok && (data.success === true || data.success === 'true');

      if (isSuccess) {
        setResult({
          mode: 'sent',
          summary,
          subject: composedSubject,
          body: composedBody,
        });
      } else {
        setResult({
          mode: 'ready',
          summary,
          subject: composedSubject,
          body: composedBody,
        });
      }
    } catch {
      setResult({
        mode: 'ready',
        summary,
        subject: composedSubject,
        body: composedBody,
      });
    } finally {
      setSubmitting(false);
      window.requestAnimationFrame(() => {
        statusRef.current?.focus();
      });
    }
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
    setResult(null);
    setCopiedMessage(false);
  };

  const quickGmailUrl = buildGmailComposeUrl(
    `Enquiry for ${clinic.name}`,
    `Hello ${clinic.name},\n\nI would like to enquire about:\n\nThank you.`
  );

  return (
    <section className="email-clinic-page" aria-labelledby="email-clinic-title">
      <div className="container email-clinic-shell">
        <nav className="email-clinic-crumb" aria-label="Breadcrumb">
          <Link to="/"><T>{"Home"}</T></Link>
          <span aria-hidden="true">/</span>
          <Link to="/contact"><T>{"Contact Us"}</T></Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page"><T>{"Email Clinic"}</T></span>
        </nav>

        <header className="email-clinic-heading">
          <span className="eyebrow"><T>{"EMAIL THE CLINIC"}</T></span>
          <h1 id="email-clinic-title"><T>{"Send an email to Shree Homeo Care"}</T></h1>
        </header>

        <div className="email-clinic-grid">
          <div className="email-form-card">
            {result ? (
              <div
                className="email-result-panel"
                ref={statusRef}
                tabIndex={-1}
                role="status"
                aria-live="polite"
              >
                <div className={`email-result-badge ${result.mode === 'sent' ? 'is-sent' : 'is-ready'}`}>
                  <Icon name={result.mode === 'sent' ? 'check' : 'mail'} size={22} />
                </div>

                {result.mode === 'sent' ? (
                  <>
                    <h2><T>{"Your email has been sent"}</T></h2>
                    <p className="email-result-lead">
                      <T>{"Thank you for writing to Shree Homeo Care & Counselling Centre. Your enquiry has been dispatched to"}</T>{' '}
                      <strong>{clinic.email}</strong>.
                    </p>
                  </>
                ) : (
                  <>
                    <h2><T>{"Your email is ready to send"}</T></h2>
                    <p className="email-result-lead">
                      <T>{"Direct web delivery could not complete automatically right now. Use one of the verified options below to send your pre-filled email straight to"}</T>{' '}
                      <strong>{clinic.email}</strong>.
                    </p>
                  </>
                )}

                <dl className="email-summary-list">
                  <div>
                    <dt><T>{"To"}</T></dt>
                    <dd>{clinic.email}</dd>
                  </div>
                  <div>
                    <dt><T>{"From"}</T></dt>
                    <dd>{result.summary.name}</dd>
                  </div>
                  {result.summary.phone && (
                    <div>
                      <dt><T>{"Phone"}</T></dt>
                      <dd>{result.summary.phone}</dd>
                    </div>
                  )}
                  <div className="email-summary-message">
                    <dt><T>{"Message"}</T></dt>
                    <dd>{result.summary.message}</dd>
                  </div>
                </dl>

                <div className="email-result-actions">
                  <a
                    className="btn"
                    href={buildGmailComposeUrl(result.subject, result.body)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="mail" size={18} />
                    <T>{"Open in Gmail"}</T>
                  </a>
                  <a
                    className="btn outline"
                    href={buildMailtoUrl(result.subject, result.body)}
                  >
                    <Icon name="arrow" size={17} />
                    <T>{"Open mail app"}</T>
                  </a>
                  <button
                    type="button"
                    className="btn outline"
                    onClick={handleCopyComposedMessage}
                  >
                    <Icon name={copiedMessage ? 'check' : 'clipboard'} size={17} />
                    <T>{copiedMessage ? 'Message copied' : 'Copy message'}</T>
                  </button>
                  <a
                    className="btn email-wa-btn"
                    href={whatsappLink(`${result.subject}\n\n${result.body}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="whatsapp" size={18} />
                    <T>{"Send via WhatsApp"}</T>
                  </a>
                </div>

                <div className="email-result-footer">
                  <button type="button" className="text-link email-reset-link" onClick={handleReset}>
                    <T>{"Write another email"}</T>
                  </button>
                  <Link to="/contact" className="text-link">
                    <T>{"Back to Contact Us"}</T> <Icon name="arrow" size={16} />
                  </Link>
                </div>
              </div>
            ) : (
              <form className="clinic-email-form" onSubmit={handleSubmit} noValidate>
                <div className="email-form-header">
                  <h2><T>{"Compose your enquiry"}</T></h2>
                  <p>
                    <T>{"Recipient:"}</T> <strong>{clinic.email}</strong>
                  </p>
                </div>

                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={(e) => updateField('website', e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="email-honeypot"
                  aria-hidden="true"
                />

                <div className="email-form-row">
                  <div className="email-field">
                    <label htmlFor="email-field-name">
                      <T>{"Full name"}</T> <span className="required-mark" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="email-field-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder={t('Enter your full name')}
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      required
                    />
                    {errors.name && (
                      <span id="error-name" className="field-error" role="alert">
                        <T>{errors.name}</T>
                      </span>
                    )}
                  </div>

                  <div className="email-field">
                    <label htmlFor="email-field-phone">
                      <T>{"Phone number"}</T> <span className="required-mark" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="email-field-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 98XXXXXXXX"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      required
                    />
                    {errors.phone && (
                      <span id="error-phone" className="field-error" role="alert">
                        <T>{errors.phone}</T>
                      </span>
                    )}
                  </div>
                </div>

                <div className="email-field">
                  <label htmlFor="email-field-message">
                    <T>{"Your message"}</T> <span className="required-mark" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="email-field-message"
                    name="message"
                    rows={5}
                    placeholder={t('Share your general enquiry, preferred day or timing, or question for the clinic.')}
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    required
                  />
                  {errors.message && (
                    <span id="error-message" className="field-error" role="alert">
                      <T>{errors.message}</T>
                    </span>
                  )}
                </div>

                <div className="email-form-actions">
                  <button type="submit" className="btn email-submit-btn" disabled={submitting}>
                    <Icon name="mail" size={18} />
                    <T>{submitting ? 'Sending email…' : 'Send email to clinic'}</T>
                  </button>
                  <a
                    className="btn outline"
                    href={
                      form.name.trim() || form.phone.trim() || form.message.trim()
                        ? buildGmailComposeUrl(
                            form.name.trim() ? `Enquiry from ${form.name.trim()}` : `Enquiry for ${clinic.name}`,
                            buildFormattedBody({
                              ...form,
                              name: form.name || 'Patient',
                              phone: form.phone || '',
                              message: form.message || '',
                            })
                          )
                        : quickGmailUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <T>{"Compose in Gmail"}</T>
                    <Icon name="arrow" size={16} />
                  </a>
                </div>
              </form>
            )}
          </div>

          <aside className="email-clinic-sidebar" aria-label="Clinic contact details">
            <div className="email-info-card">
              <h2><T>{"Direct clinic email"}</T></h2>
              <div className="email-address-box">
                <span className="email-address-text">{clinic.email}</span>
                <button
                  type="button"
                  className="email-copy-inline"
                  onClick={handleCopyClinicEmail}
                >
                  <Icon name={copiedEmail ? 'check' : 'clipboard'} size={15} />
                  <T>{copiedEmail ? 'Email address copied' : 'Copy email address'}</T>
                </button>
              </div>

              <div className="email-alt-list">
                <div className="email-alt-row">
                  <span className="tile-icon"><Icon name="phone" size={19} /></span>
                  <div>
                    <h3><T>{"Call the clinic"}</T></h3>
                    <a href={phoneHref}>{clinic.phone}</a>
                  </div>
                </div>
                <div className="email-alt-row">
                  <span className="tile-icon"><Icon name="whatsapp" size={19} /></span>
                  <div>
                    <h3><T>{"WhatsApp"}</T></h3>
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                      <T>{"Message us on WhatsApp"}</T>
                    </a>
                  </div>
                </div>
                <div className="email-alt-row">
                  <span className="tile-icon"><Icon name="clock" size={19} /></span>
                  <div>
                    <h3><T>{"Consultation hours"}</T></h3>
                    <p><T>{"Mon–Sat: 11 AM–2 PM & 6 PM–9 PM"}</T></p>
                    <small><T>{"Sunday: Please confirm by phone."}</T></small>
                  </div>
                </div>
              </div>
            </div>

            <div className="email-notice-card">
              <Icon name="shield" size={20} />
              <div>
                <h3><T>{"Important notice"}</T></h3>
                <p>
                  <T>{"Appointments are confirmed only after the clinic replies. For a medical emergency, please seek urgent medical care rather than waiting for an email reply."}</T>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
