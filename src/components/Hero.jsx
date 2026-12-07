import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const { fullName, title, shortIntro, attachment, contact, avatar } = personalInfo;

  return (
    <section id="home" className="hero" aria-labelledby="home-title">
      <div>
        <p className="eyebrow">National University of Science and Technology · Zimbabwe</p>
        <h1 id="home-title">{fullName}</h1>
        <p className="hero-title">{title}</p>
        <p className="intro">{shortIntro}</p>
        <p className="availability">{attachment}</p>
        <div className="actions">
          <a className="button primary" href="#projects">View projects</a>
          <a className="button" href={contact.cvDownloadPath} download={contact.cvFileName}>Download CV <span>(PDF)</span></a>
        </div>
        <div className="links">
          <a href={contact.github}>GitHub</a>
          {contact.linkedin && <a href={contact.linkedin}>LinkedIn</a>}
        </div>
      </div>
      <img className="portrait" src={avatar.imageSrc} alt={fullName} />
    </section>
  );
}