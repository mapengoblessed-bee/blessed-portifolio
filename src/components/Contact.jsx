import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const { attachment, contact } = personalInfo;

  return (
    <section id="contact" className="section split" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact</h2>
      <div className="prose">
        <p>{attachment} I’d be glad to discuss software development placements.</p>
        <address className="contact-links">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          {contact.phone && <a href={`tel:${contact.phone}`}>{contact.phone}</a>}
          <a href={contact.github}>GitHub</a>
          {contact.linkedin && <a href={contact.linkedin}>LinkedIn</a>}
        </address>
      </div>
    </section>
  );
}