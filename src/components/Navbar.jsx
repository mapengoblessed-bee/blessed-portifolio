import { personalInfo, navLinks } from '../data/portfolioData';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="#home">{personalInfo.fullName}</a>
        <nav aria-label="Main navigation">
          {navLinks.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}