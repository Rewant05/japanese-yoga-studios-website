import { Link } from '../router';
import { siteData } from '../config/siteData';

export const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--color-text-charcoal)', color: 'var(--color-bg-ivory)', padding: '4rem 0 2rem 0' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-bg-ivory)' }}>
              {siteData.studioName}
            </h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '2rem' }}>
              {siteData.tagline}
            </p>
            <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>
              {siteData.address}<br />
              {siteData.phone}<br />
              <a href={`mailto:${siteData.email}`} style={{ textDecoration: 'underline' }}>{siteData.email}</a>
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--color-bg-sand)' }}>メニュー</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {siteData.navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} style={{ fontSize: '0.9rem', opacity: 0.8 }}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--color-bg-sand)' }}>ご案内</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li>
                <span style={{ fontSize: '0.9rem', opacity: 0.8, display: 'block', marginBottom: '0.3rem' }}>営業時間</span>
                <span style={{ fontSize: '0.9rem', opacity: 0.9 }}>{siteData.businessHours}</span>
              </li>
              <li style={{ marginTop: '1rem' }}>
                <a href={siteData.socials.instagram} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.9rem', opacity: 0.8, textDecoration: 'underline' }}>
                  インスタグラム
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem', fontSize: '0.8rem', opacity: 0.72 }}>
          <p>&copy; {new Date().getFullYear()} {siteData.studioName}。無断転載を禁じます。</p>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            {siteData.footerLinks.map((link) => (
              <Link key={link.path} to={link.path}>
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
