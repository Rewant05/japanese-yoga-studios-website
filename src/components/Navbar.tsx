import { useState, useEffect } from 'react';
import { Link } from '../router';
import { siteData } from '../config/siteData';
import { Menu, X } from 'lucide-react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      const nextScrolled = window.scrollY > 24;
      setIsScrolled((current) => (current === nextScrolled ? current : nextScrolled));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 50,
        transition: 'background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
        backgroundColor: isScrolled ? 'rgba(250, 248, 245, 0.99)' : 'rgba(250, 248, 245, 0.96)',
        borderBottom: isScrolled ? '1px solid var(--color-accent-clay)' : '1px solid rgba(44, 44, 42, 0.08)',
        boxShadow: isScrolled ? '0 8px 24px rgba(44, 44, 42, 0.08)' : 'none',
        padding: '1rem 0'
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" onClick={closeMobileMenu} style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 800, letterSpacing: '0.08em', color: 'var(--color-nav-text)' }}>
          {siteData.studioName}
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: 'none', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
          {siteData.navLinks.map((link) => (
            <Link key={link.path} to={link.path} style={{ fontSize: '0.9rem', color: 'var(--color-nav-text)', fontWeight: 700 }}>
              {link.name}
            </Link>
          ))}
          <Link to="/contact" className="btn" style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem' }}>
            体験予約
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
          style={{ display: 'block', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-nav-text)' }}
          aria-label="Toggle Menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        aria-hidden={!mobileMenuOpen}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100svh',
          backgroundColor: 'var(--color-bg-ivory)',
          zIndex: 40,
          display: mobileMenuOpen ? 'flex' : 'none',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '2rem',
          overflowY: 'auto'
        }}
      >
        <button 
          onClick={closeMobileMenu}
          aria-label="メニューを閉じる"
          style={{ position: 'absolute', top: '1.5rem', right: '2rem', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <X size={28} color="var(--color-nav-text)" />
        </button>
        {siteData.navLinks.map((link) => (
          <Link 
            key={link.path} 
            to={link.path} 
            onClick={closeMobileMenu}
            style={{ fontSize: '1.25rem', fontFamily: 'var(--font-serif)', color: 'var(--color-nav-text)', fontWeight: 700 }}
          >
            {link.name}
          </Link>
        ))}
        <Link to="/contact" onClick={closeMobileMenu} className="btn" style={{ marginTop: '1rem' }}>
          体験レッスンを予約する
        </Link>
      </div>
      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
    </header>
  );
};
