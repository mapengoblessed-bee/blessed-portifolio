import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>{personalInfo.fullName}</span>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  );
}