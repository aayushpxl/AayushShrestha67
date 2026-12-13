import React, { useEffect, useRef, useState } from 'react';
import { Confetti } from '@/components/ui/confetti';
import { ShineBorder } from '@/components/ui/shine-border';
import {
  CONTACT_EMAIL,
  sendPortfolioEmail,
  validateContactEmail,
  validateContactMessage,
  verifyEmailDomainExists,
} from '../../config/contact';

const MESSAGE_PLACEHOLDERS = [
  'Write a quick message...',
  'Got a project or idea in mind?',
  "Let's design or build something cool...",
  'Need UI/UX, web dev, or video edits?',
  'Just saying hi works too!',
];

export default function StayInTouchForm() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'verifying' | 'sending' | 'sent' | 'error'
  const [invalidField, setInvalidField] = useState(null); // null | 'email' | 'message'
  const [feedback, setFeedback] = useState('');
  const [allowMailFallback, setAllowMailFallback] = useState(false);
  const [isMessageFocused, setIsMessageFocused] = useState(false);
  const [typedPlaceholder, setTypedPlaceholder] = useState(MESSAGE_PLACEHOLDERS[0]);
  const confettiRef = useRef(null);
  const confettiTimersRef = useRef([]);

  useEffect(() => {
    return () => {
      confettiTimersRef.current.forEach((id) => window.clearTimeout(id));
      confettiTimersRef.current = [];
    };
  }, []);

  // Typewriter cycling placeholder while textarea is empty & unfocused
  useEffect(() => {
    if (message.length > 0 || isMessageFocused) return undefined;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let timerId = 0;

    const tick = () => {
      const phrase = MESSAGE_PLACEHOLDERS[phraseIdx];

      if (!isDeleting) {
        charIdx += 1;
        setTypedPlaceholder(phrase.slice(0, charIdx));

        if (charIdx >= phrase.length) {
          isDeleting = true;
          timerId = window.setTimeout(tick, 1800);
          return;
        }
        timerId = window.setTimeout(tick, 52);
      } else {
        charIdx -= 1;
        setTypedPlaceholder(phrase.slice(0, Math.max(0, charIdx)));

        if (charIdx <= 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % MESSAGE_PLACEHOLDERS.length;
          timerId = window.setTimeout(tick, 320);
          return;
        }
        timerId = window.setTimeout(tick, 28);
      }
    };

    timerId = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timerId);
  }, [isMessageFocused, message.length]);

  const triggerSuccessConfetti = () => {
    confettiTimersRef.current.forEach((id) => window.clearTimeout(id));
    confettiTimersRef.current = [];

    confettiRef.current?.fire({
      particleCount: 42,
      angle: 100,
      spread: 62,
      startVelocity: 8.5,
      origin: { x: 0.72, y: 0.74 },
      scalar: 0.9,
    });

    const secondBurst = window.setTimeout(() => {
      confettiRef.current?.fire({
        particleCount: 28,
        angle: 80,
        spread: 58,
        startVelocity: 7.5,
        origin: { x: 0.32, y: 0.76 },
        scalar: 0.85,
      });
    }, 150);

    confettiTimersRef.current.push(secondBurst);
  };

  const resetErrorState = () => {
    if (status === 'error' || status === 'sent') {
      setStatus('idle');
      setInvalidField(null);
      setFeedback('');
      setAllowMailFallback(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAllowMailFallback(false);

    const msgCheck = validateContactMessage(message);
    if (!msgCheck.valid) {
      setStatus('error');
      setInvalidField('message');
      setFeedback(msgCheck.error);
      return;
    }

    const emailCheck = validateContactEmail(email);
    if (!emailCheck.valid) {
      setStatus('error');
      setInvalidField('email');
      setFeedback(emailCheck.error);
      return;
    }

    setStatus('verifying');
    setInvalidField(null);
    setFeedback('');

    const domainResult = await verifyEmailDomainExists(emailCheck.domain);
    if (!domainResult.exists) {
      setStatus('error');
      setInvalidField('email');
      setFeedback(`The domain "${emailCheck.domain}" does not appear to accept email.`);
      return;
    }

    setStatus('sending');

    try {
      await sendPortfolioEmail({
        senderEmail: emailCheck.email,
        message: msgCheck.message,
        subject: `Portfolio message from ${emailCheck.email}`,
      });
      setStatus('sent');
      setFeedback(`Message sent to ${CONTACT_EMAIL}.`);
      setEmail('');
      setMessage('');
      triggerSuccessConfetti();
    } catch {
      setStatus('error');
      setAllowMailFallback(true);
      setFeedback('Could not deliver automatically right now.');
    }
  };

  const mailtoFallback = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Message from ${email.trim() || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(message.trim())}`;

  const isBusy = status === 'verifying' || status === 'sending';
  const submitLabel =
    status === 'verifying'
      ? 'CHECKING'
      : status === 'sending'
        ? 'SENDING'
        : 'SUBMIT';

  const activePlaceholder = isMessageFocused
    ? 'Write a quick message...'
    : `${typedPlaceholder}|`;

  return (
    <div className="reelup-stay-in-touch">
      <Confetti
        ref={confettiRef}
        manualstart
        className="reelup-stay-confetti"
      />
      <div className="reelup-footer-col-title">STAY IN TOUCH</div>

      <form className="reelup-stay-form" onSubmit={handleSubmit} noValidate>
        <div className={`reelup-stay-message-wrap${invalidField === 'message' ? ' is-invalid' : ''}`}>
          {invalidField !== 'message' && (
            <ShineBorder
              borderWidth={1.5}
              duration={10}
              shineColor={['#A07CFE', '#FE8FB5', '#FFBE7B']}
            />
          )}
          <textarea
            rows={2}
            className="reelup-stay-message"
            placeholder={activePlaceholder}
            aria-label="Your message"
            aria-invalid={invalidField === 'message'}
            value={message}
            onFocus={() => setIsMessageFocused(true)}
            onBlur={() => setIsMessageFocused(false)}
            onChange={(e) => {
              setMessage(e.target.value);
              resetErrorState();
            }}
            maxLength={500}
            required
          />
        </div>

        <div className={`reelup-stay-pill${invalidField === 'email' ? ' is-invalid' : ''}`}>
          {invalidField !== 'email' && (
            <ShineBorder
              borderWidth={1.5}
              duration={10}
              shineColor={['#A07CFE', '#FE8FB5', '#FFBE7B']}
            />
          )}
          <input
            type="email"
            className="reelup-stay-input"
            placeholder="Your email"
            aria-label="Your email"
            aria-invalid={invalidField === 'email'}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              resetErrorState();
            }}
            required
          />
          <button
            type="submit"
            className="reelup-stay-submit"
            disabled={isBusy}
          >
            <span className="reelup-stay-submit-label">{submitLabel}</span>
            <span className="reelup-stay-submit-circle" aria-hidden="true">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </button>
        </div>

        {feedback && (
          <div
            className={`reelup-stay-feedback is-${status}`}
            role="status"
            aria-live="polite"
          >
            <span>{feedback}</span>
            {allowMailFallback && (
              <a href={mailtoFallback} className="reelup-stay-fallback-link">
                Open mail app ↗
              </a>
            )}
          </div>
        )}
      </form>
    </div>
  );
}
