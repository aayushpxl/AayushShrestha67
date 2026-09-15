import BlurText from '../components/BlurText/BlurText';
import { MacbookPro } from '@/components/eldoraui/macbook-pro';
import motionGraphic from '../assets/6916112_Motion_Graphics_Motion_Graphic_1280x720.mp4';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero-section">
      {/* Hero content overlay */}
      <div className="hero-content">
        {/* Understated greeting */}
        <BlurText
          text="Hello, I'm Aayush."
          animateBy="words"
          direction="top"
          delay={120}
          stepDuration={0.4}
          threshold={0.2}
          className="hero-greeting"
          as="span"
        />

        {/* Editorial main statement — line by line */}
        <h1 className="hero-editorial-title">
          <BlurText
            text="I make the thing you see,"
            animateBy="words"
            direction="top"
            delay={90}
            stepDuration={0.45}
            threshold={0.2}
            className="hero-line line-1"
            as="span"
          />
          <BlurText
            text="the shot you remember,"
            animateBy="words"
            direction="top"
            delay={90}
            stepDuration={0.45}
            threshold={0.2}
            className="hero-line line-2"
            as="span"
          />
          <BlurText
            text="and the edit that ties it together."
            animateBy="words"
            direction="top"
            delay={90}
            stepDuration={0.45}
            threshold={0.2}
            className="hero-line line-3"
            as="span"
          />
        </h1>

        {/* Supporting descriptor */}
        <BlurText
          text="Designing digital experiences, visual systems, and things that make sense."
          animateBy="words"
          direction="bottom"
          delay={55}
          stepDuration={0.38}
          threshold={0.2}
          className="hero-descriptor"
          as="p"
        />

        {/* CTA */}
        <a href="#work" className="hero-cta-btn">View My Work</a>

        {/* MacBook mockup — centered below headline block */}
        <div className="hero-mockup-wrapper">
          <MacbookPro
            src={motionGraphic}
            width={900}
            className="hero-macbook"
          />
        </div>
      </div>
    </section>
  );
}
