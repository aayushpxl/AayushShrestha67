import { useState } from 'react';
import { 
  IconArrowUpRight, 
  IconCopy, 
  IconCheck, 
  IconMail, 
  IconBrandGithub, 
  IconBrandLinkedin, 
  IconBrandDribbble, 
  IconBrandTwitter, 
  IconCalendar,
  IconClock,
  IconSparkles,
  IconMapPin
} from '@tabler/icons-react';
import './Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [selectedTag, setSelectedTag] = useState(null);
  const email = "aayush.shrestha.design@gmail.com";

  const projectTags = [
    "UI/UX Design",
    "Motion Graphics",
    "Visual Identity",
    "Front-End Dev"
  ];

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleTagClick = (tag) => {
    setSelectedTag(prev => prev === tag ? null : tag);
  };

  const mailtoSubject = selectedTag 
    ? `Inquiry for ${selectedTag} — via Portfolio` 
    : "Project Inquiry — via Portfolio";

  const socialLinks = [
    {
      name: 'LinkedIn',
      category: 'Professional Network',
      handle: '@aayushshrestha',
      url: 'https://linkedin.com',
      icon: IconBrandLinkedin,
      brandClass: 'brand-linkedin'
    },
    {
      name: 'GitHub',
      category: 'Code & Experiments',
      handle: '@aayushshrestha',
      url: 'https://github.com',
      icon: IconBrandGithub,
      brandClass: 'brand-github'
    },
    {
      name: 'Dribbble',
      category: 'Visual Showcase',
      handle: '@aayushshrestha',
      url: 'https://dribbble.com',
      icon: IconBrandDribbble,
      brandClass: 'brand-dribbble'
    },
    {
      name: 'Twitter / X',
      category: 'Thoughts & Design',
      handle: '@aayush_design',
      url: 'https://twitter.com',
      icon: IconBrandTwitter,
      brandClass: 'brand-twitter'
    },
  ];

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      {/* Ambient glowing backdrops */}
      <div className="contact-ambient-bg" aria-hidden="true">
        <div className="ambient-glow glow-1" />
        <div className="ambient-glow glow-2" />
        <div className="ambient-grid-pattern" />
      </div>

      <div className="contact-container">
        
        {/* Main Editorial Grid */}
        <div className="contact-main-grid">
          
          {/* Left Column: Editorial Intro & Status */}
          <div className="contact-left-col">
            
            {/* Status & Location Pills */}
            <div className="contact-status-bar">
              <div className="status-badge">
                <span className="status-pulse-dot" />
                <span className="status-text">Available for Q3/Q4 Projects</span>
              </div>
              <div className="location-badge">
                <IconMapPin size={14} className="location-icon" />
                <span>Kathmandu (UTC +5:45)</span>
              </div>
            </div>

            {/* Editorial Heading */}
            <h2 id="contact-heading" className="contact-title">
              Let's build something <br />
              <span className="contact-serif-accent">extraordinary.</span>
            </h2>
            
            <p className="contact-subtitle">
              Have an ambitious project in mind, a visual challenge to solve, or just want to connect? 
              I'm always open to discussing new opportunities, creative ideas, or design systems.
            </p>

            {/* Interactive Project Inquiry Chips */}
            <div className="contact-inquiry-box">
              <span className="inquiry-label">
                <IconSparkles size={14} className="sparkle-icon" /> What are you looking to create?
              </span>
              <div className="inquiry-tags">
                {projectTags.map((tag) => {
                  const isSelected = selectedTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      className={`inquiry-tag-chip ${isSelected ? 'is-selected' : ''}`}
                      onClick={() => handleTagClick(tag)}
                      aria-pressed={isSelected}
                    >
                      {tag}
                      {isSelected && <IconCheck size={14} className="chip-check" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Meta response details */}
            <div className="contact-meta-row">
              <div className="meta-item">
                <IconClock size={16} />
                <span>Quick response (under 24h)</span>
              </div>
              <div className="meta-dot">•</div>
              <div className="meta-item">
                <span>Worldwide Remote</span>
              </div>
            </div>

          </div>

          {/* Right Column: High-End Hero Email Card */}
          <div className="contact-right-col">
            <div className="contact-canvas-card">
              <div className="canvas-card-header">
                <span className="canvas-badge">DIRECT CONTACT</span>
                <span className="canvas-availability-dot" title="Online & Receiving Emails" />
              </div>

              {/* Direct Mail display */}
              <div className="canvas-email-block">
                <span className="canvas-email-label">EMAIL ADDRESS</span>
                <a 
                  href={`mailto:${email}?subject=${encodeURIComponent(mailtoSubject)}`}
                  className="canvas-email-address"
                  title="Click to draft email"
                >
                  {email}
                </a>
              </div>

              {/* Copy Feedback Toast */}
              <div className={`copy-toast ${copied ? 'is-active' : ''}`}>
                <IconCheck size={16} />
                <span>Copied email address to clipboard!</span>
              </div>

              {/* Primary & Secondary Action Group */}
              <div className="canvas-action-group">
                <a 
                  href={`mailto:${email}?subject=${encodeURIComponent(mailtoSubject)}`}
                  className="contact-btn contact-btn-primary"
                >
                  <IconMail size={18} className="btn-icon" />
                  <span>Send Direct Email</span>
                  <IconArrowUpRight size={16} className="btn-arrow" />
                </a>

                <button 
                  type="button"
                  className={`contact-btn contact-btn-copy ${copied ? 'is-copied' : ''}`}
                  onClick={handleCopyEmail}
                >
                  {copied ? (
                    <>
                      <IconCheck size={18} className="btn-icon" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <IconCopy size={18} className="btn-icon" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a 
                  href="https://cal.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="contact-btn contact-btn-secondary"
                >
                  <IconCalendar size={18} className="btn-icon" />
                  <span>Schedule Call</span>
                  <IconArrowUpRight size={16} className="btn-arrow" />
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* Social Media Channels Grid */}
        <div className="contact-social-section">
          <div className="social-section-header">
            <span className="social-section-title">CONNECT ACROSS PLATFORMS</span>
          </div>

          <div className="contact-social-grid">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`contact-social-card ${item.brandClass}`}
                  aria-label={`Visit ${item.name}`}
                >
                  <div className="social-card-top">
                    <div className="social-icon-wrapper">
                      <Icon size={20} strokeWidth={1.8} />
                    </div>
                    <IconArrowUpRight size={18} className="social-arrow" />
                  </div>
                  <div className="social-card-bottom">
                    <span className="social-name">{item.name}</span>
                    <span className="social-category">{item.category}</span>
                    <span className="social-handle">{item.handle}</span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
