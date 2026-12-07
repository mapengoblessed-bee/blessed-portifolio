import { skillCategories } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="section split" aria-labelledby="skills-title">
      <h2 id="skills-title">Skills</h2>
      <dl className="skill-list">
        {skillCategories.map(({ title, used, learning }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{used}</dd>
            {learning && <dd className="muted">Learning · {learning}</dd>}
          </div>
        ))}
      </dl>
    </section>
  );
}