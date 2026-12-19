import { useRef, useState } from 'react';
import {
  CONTACT_EMAIL,
  sendPortfolioEmail,
  validateContactEmail,
  validateContactMessage,
  verifyEmailDomainExists,
} from '../../config/contact';
import './AskKoiPond.css';

const PROMPT_PILLS = [
  {
    id: 'pitch',
    label: 'Pitch a project idea',
    seed: "Let's build something together: ",
  },
  {
    id: 'collab',
    label: 'UI/UX or web collab',
    seed: 'Looking to collaborate on UI/UX and web development for ',
  },
  {
    id: 'visuals',
    label: 'Creative video & visuals',
    seed: "Let's work together on a visual/video project about ",
  },
];

/**
 * Floating "Ask the pond" prompt card over the ASCII koi lake.
 * Lets visitors pitch ideas or collaboration requests and send them directly to Aayush.
 */
export default function AskKoiPond({ onPondPulse }) {
  const [idea, setIdea] = useState('');
  const [email, setEmail] = useState('');
  const [step, setStep] = useState('idea'); // 'idea' | 'email' | 'sent'
  const [status, setStatus] = useState('idle'); // 'idle' | 'verifying' | 'sending' | 'error'
  const [feedback, setFeedback] = useState('');
  const [allowMailFallback, setAllowMailFallback] = useState(false);

  const ideaInputRef = useRef(null);
  const emailInputRef = useRef(null);

  const clearPrompt = () => {
    setIdea('');
    setEmail('');
    setStep('idea');
    setStatus('idle');
    setFeedback('');
    setAllowMailFallback(false);
    onPondPulse?.();
    window.requestAnimationFrame(() => {
      ideaInputRef.current?.focus();
    });
  };

  const handlePillClick = (pill) => {
    setStep('idea');
    setStatus('idle');
    setFeedback('');
    setAllowMailFallback(false);
    setIdea(pill.seed);
    onPondPulse?.();
    window.requestAnimationFrame(() => {
      const el = ideaInputRef.current;
      if (el) {
        el.focus();
        el.setSelectionRange(pill.seed.length, pill.seed.length);
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAllowMailFallback(false);

    if (step === 'idea') {
      const check = validateContactMessage(idea);
      if (!check.valid) {
        setStatus('error');
        setFeedback(check.error);
        return;
      }
      setStatus('idle');
      setFeedback('');
      setStep('email');
      onPondPulse?.();
      window.requestAnimationFrame(() => {
        emailInputRef.current?.focus();
      });
      return;
    }

    if (step === 'email') {
      const msgCheck = validateContactMessage(idea);
      if (!msgCheck.valid) {
        setStep('idea');
        setStatus('error');
        setFeedback(msgCheck.error);
        return;
      }

      const emailCheck = validateContactEmail(email);
      if (!emailCheck.valid) {
        setStatus('error');
        setFeedback(emailCheck.error);
        return;
      }

      setStatus('verifying');
      setFeedback('');

      const domainResult = await verifyEmailDomainExists(emailCheck.domain);
      if (!domainResult.exists) {
        setStatus('error');
        setFeedback(`The domain "${emailCheck.domain}" does not appear to accept email.`);
        return;
      }

      setStatus('sending');

      try {
        await sendPortfolioEmail({
          senderEmail: emailCheck.email,
          message: msgCheck.message,
          subject: `Koi Pond Idea Pitch from ${emailCheck.email}`,
        });
        setStatus('idle');
        setStep('sent');
        setFeedback(`Sent to ${CONTACT_EMAIL}. Thanks for sharing your idea!`);
        onPondPulse?.();
      } catch {
        setStatus('error');
        setAllowMailFallback(true);
        setFeedback('Could not deliver automatically right now.');
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      clearPrompt();
    }
  };

  const isBusy = status === 'verifying' || status === 'sending';
  const mailtoFallback = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    'Collaboration / Idea Pitch'
  )}&body=${encodeURIComponent(idea.trim())}`;

  return (
    <div className="ask-koi-wrapper">
      <h2 className="ask-koi-title">Ask anything.</h2>

      <form className="ask-koi-card" onSubmit={handleSubmit} noValidate>
        {step === 'sent' ? (
          <div className="ask-koi-sent-state" role="status" aria-live="polite">
            <p className="ask-koi-sent-headline">Idea dropped into the pond.</p>
            <p className="ask-koi-sent-sub">{feedback}</p>
            <div className="ask-koi-card-bar">
              <button type="button" className="ask-koi-hint-btn" onClick={clearPrompt}>
                esc clear · pitch another
              </button>
              <button
                type="button"
                className="ask-koi-submit is-ready"
                onClick={clearPrompt}
                aria-label="Start another pitch"
              >
                ↺
              </button>
            </div>
          </div>
        ) : (
          <>
            {step === 'email' && (
              <div className="ask-koi-idea-echo">
                <span className="ask-koi-echo-text">&ldquo;{idea.trim()}&rdquo;</span>
                <button
                  type="button"
                  className="ask-koi-edit-btn"
                  onClick={() => {
                    setStep('idea');
                    setStatus('idle');
                    setFeedback('');
                  }}
                >
                  Edit
                </button>
              </div>
            )}

            {step === 'idea' ? (
              <input
                ref={ideaInputRef}
                type="text"
                className="ask-koi-input"
                placeholder="What's on your mind? Pitch me your idea to work together..."
                aria-label="Ask anything or pitch your idea"
                value={idea}
                onChange={(e) => {
                  setIdea(e.target.value);
                  if (status === 'error') {
                    setStatus('idle');
                    setFeedback('');
                  }
                }}
                onKeyDown={handleKeyDown}
                maxLength={500}
              />
            ) : (
              <input
                ref={emailInputRef}
                type="email"
                className="ask-koi-input"
                placeholder="Your email so Aayush can reply..."
                aria-label="Your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') {
                    setStatus('idle');
                    setFeedback('');
                    setAllowMailFallback(false);
                  }
                }}
                onKeyDown={handleKeyDown}
              />
            )}

            <div className="ask-koi-card-bar">
              <div className="ask-koi-hints">
                <button
                  type="button"
                  className="ask-koi-hint-btn"
                  onClick={clearPrompt}
                >
                  esc clear
                </button>
                <span aria-hidden="true">·</span>
                <span>{step === 'idea' ? '↵ pitch' : isBusy ? 'sending…' : '↵ send'}</span>
              </div>

              <button
                type="submit"
                className={`ask-koi-submit${
                  (step === 'idea' && idea.trim().length > 0) ||
                  (step === 'email' && email.trim().length > 0)
                    ? ' is-ready'
                    : ''
                }`}
                disabled={isBusy}
                aria-label={step === 'idea' ? 'Continue with idea' : 'Send pitch'}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="12" y1="19" x2="12" y2="5" />
                  <polyline points="5 12 12 5 19 12" />
                </svg>
              </button>
            </div>
          </>
        )}

        {feedback && step !== 'sent' && (
          <div className="ask-koi-feedback" role="status" aria-live="polite">
            <span>{feedback}</span>
            {allowMailFallback && (
              <a href={mailtoFallback} className="ask-koi-fallback-link">
                Open mail app ↗
              </a>
            )}
          </div>
        )}
      </form>

      <div className="ask-koi-pills" role="group" aria-label="Quick pitch prompts">
        {PROMPT_PILLS.map((pill) => (
          <button
            key={pill.id}
            type="button"
            className="ask-koi-pill"
            onClick={() => handlePillClick(pill)}
          >
            {pill.label}
          </button>
        ))}
      </div>
    </div>
  );
}
