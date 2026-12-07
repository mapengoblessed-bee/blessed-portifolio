import { educationData } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section split" aria-labelledby="education-title">
      <h2 id="education-title">Education</h2>
      <div className="education-list">
        {educationData.map(record => (
          <article key={record.qualification}>
            <p className="eyebrow">{record.period}</p>
            <h3>{record.qualification}</h3>
            <p>{record.institution}</p>
            {record.stage && <p>{record.stage}</p>}
            {record.modules && (
              <details>
                <summary>Selected modules</summary>
                <ul>{record.modules.map(module => <li key={module}>{module}</li>)}</ul>
              </details>
            )}
            {record.grades && (
              <details>
                <summary>{record.qualification} subject results</summary>
                <dl className="grade-list">
                  {Object.entries(record.grades).map(([subject, grade]) => (
                    <div key={subject}><dt>{subject}</dt><dd>{grade}</dd></div>
                  ))}
                </dl>
              </details>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}