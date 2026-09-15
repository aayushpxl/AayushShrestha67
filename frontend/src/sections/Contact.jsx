import { useState } from 'react';
import { IconArrowUpRight, IconCopy, IconCheck, IconMail, IconBrandGithub, IconBrandLinkedin, IconBrandDribbble, IconBrandTwitter, IconCalendar } from '@tabler/icons-react';
import './Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "aayush.shrestha.design@gmail.com";

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const socialLinks = [
    {
      name: 'LinkedIn',
      handle: '@aayushshrestha',
      url: 'https://linkedin.com',
      icon: IconBrandLinkedin,
      color: '#0077b5'
    },
    {
      name: 'GitHub',
      handle: '@aayushshrestha',
      url: 'https://github.com',
      icon: IconBrandGithub,
      color: '#2ea44f'
    },
    {
      name: 'Dribbble',
      handle: '@aayushshrestha',
      url: 'https://dribbble.com',
      icon: IconBrandDribbble,
      color: '#ea4c89'
    },
    {
      name: 'Twitter / X',
      handle: '@aayush_design',
      url: 'https://twitter.com',
      icon: IconBrandTwitter,
      color: '#1da1f2'
    },
  ];

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="contact-container">

        {/* Top Header & Status */}
        <div className="contact-header">
          <div className="contact-status-pill">
            <span className="status-pulse-dot" />
            <span className="status-text">Available for Q3/Q4 Projects &amp; Roles</span>
          </div>

          <h2 id="contact-heading" className="contact-title">
            Let's work <span className="contact-title-accent">together.</span>
          </h2>
          
          <p className="contact-subtitle">
            Have a project in mind, a question, or just want to connect? 
            Feel free to reach out — I'm always open to discussing new opportunities, creative ideas, or visual designs.
          </p>
        </div>

        {/* Central Main CTA Card */}
        <div className="contact-cta-card">
          <div className="contact-card-bg-gradient" aria-hidden="true" />
          
          <div className="contact-card-content">
            <span className="contact-card-label">START A CONVERSATION</span>
            
            <a 
              href={`mailto:${email}`} 
              className="contact-email-link"
              title="Click to send email"
            >
              {email}
            </a>

            <div className="contact-action-group">
              <button 
                className={`contact-btn contact-btn-copy ${copied ? 'is-copied' : ''}`}
                onClick={handleCopyEmail}
                type="button"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <IconCheck size={18} className="btn-icon" />
                    <span>Email Copied!</span>
                  </>
                ) : (
                  <>
                    <IconCopy size={18} className="btn-icon" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a 
                href={`mailto:${email}`}
                className="contact-btn contact-btn-primary"
              >
                <IconMail size={18} className="btn-icon" />
                <span>Send Direct Mail</span>
                <IconArrowUpRight size={16} className="btn-arrow" />
              </a>

              <a 
                href="https://cal.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="contact-btn contact-btn-secondary"
              >
                <IconCalendar size={18} className="btn-icon" />
                <span>Book a Call</span>
                <IconArrowUpRight size={16} className="btn-arrow" />
              </a>
            </div>
          </div>
        </div>

        {/* Social Links Row */}
        <div className="contact-social-grid">
          {socialLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-card"
                aria-label={`Visit ${item.name}`}
              >
                <div className="social-card-left">
                  <div className="social-icon-box">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <div className="social-meta">
                    <span className="social-name">{item.name}</span>
                    <span className="social-handle">{item.handle}</span>
                  </div>
                </div>
                <IconArrowUpRight size={18} className="social-arrow" />
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
