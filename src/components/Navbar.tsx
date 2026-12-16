import { useState } from 'react';

export interface NavbarProps {
  appName: string;
  links: string[];
  activeLink: string;
  onSelectLink: (link: string) => void;
}

/**
 * Top navigation bar with brand logo/name, navigation links,
 * and a responsive mobile menu toggle.
 */
function Navbar({ appName, links, activeLink, onSelectLink }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (link: string) => {
    onSelectLink(link);
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <a
          href="#home"
          className="navbar-brand"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('Home');
          }}
        >
          <span className="brand-logo" aria-hidden="true">
            S
          </span>
          <span className="brand-name">{appName}</span>
        </a>

        <button
          type="button"
          className="navbar-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="toggle-bar" />
          <span className="toggle-bar" />
          <span className="toggle-bar" />
        </button>

        <nav
          className={`navbar-links ${menuOpen ? 'navbar-links--open' : ''}`}
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`nav-link ${activeLink === link ? 'nav-link--active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link);
              }}
            >
              {link}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
