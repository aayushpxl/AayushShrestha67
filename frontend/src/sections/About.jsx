import Lanyard from '../components/Lanyard/Lanyard';
import cardFront from '../assets/3dimage/front.jpg';
import cardBack from '../assets/3dimage/back.jpg';
import './About.css';

export default function About() {
  return (
    <section className="about-section" id="about">
      {/* Left column — text */}
      <div className="about-text">
        <span className="about-eyebrow">About me</span>
        <h2 className="about-heading">
          Crafting clarity<br />from complexity.
        </h2>
        <p className="about-body">
          I'm Aayush — a designer and creative developer who works at the
          intersection of visual systems, interaction design, and front-end
          engineering. I believe great design is invisible: it removes friction,
          builds trust, and makes the complex feel obvious.
        </p>
        <p className="about-body">
          When I'm not designing digital products I'm exploring type, motion,
          and the quiet details that separate good from memorable.
        </p>
      </div>

      {/* Right column — Lanyard card */}
      <div className="about-lanyard-wrapper">
        <Lanyard
          position={[0, 0, 14]}
          gravity={[0, -40, 0]}
          fov={20}
          transparent={true}
          lanyardWidth={1}
          wrapperClassName="lanyard-embed-wrapper"
          wrapperStyle={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          frontImage={cardFront}
          backImage={cardBack}
        />
      </div>
    </section>
  );
}
