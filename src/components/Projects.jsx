import { projectsData } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <div className="project-grid">
        {projectsData.map(project => (
          <article key={project.id} className={project.featured ? 'project featured' : 'project'}>
            <div className="project-copy">
              <p className="eyebrow">{project.status}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.contribution && <p>{project.contribution}</p>}
              {project.stack && <p className="project-stack">{project.stack.join(' · ')}</p>}
              {project.details && (
                <details>
                  <summary>Project details</summary>
                  <p>{project.details}</p>
                </details>
              )}
              {(project.github || project.demo) && (
                <div className="links">
                  {project.github && <a href={project.github} aria-label={`${project.title} on GitHub`}>GitHub</a>}
                  {project.demo && <a href={project.demo} aria-label={`${project.title} live demo`}>Live demo</a>}
                </div>
              )}
            </div>
            {project.image && (
              <img src={project.image.src} alt={project.image.alt} width={project.image.width}
                height={project.image.height} loading="lazy" />
            )}
          </article>
        ))}
      </div>
    </section>
  );
}