import { personalInfo } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section split" aria-labelledby="about-title">
      <h2 id="about-title">About</h2>
      <div className="prose">
        {personalInfo.fullBio.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </section>
  );
}