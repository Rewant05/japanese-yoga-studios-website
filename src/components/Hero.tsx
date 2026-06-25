import { Link } from '../router';
import { siteData } from '../config/siteData';

export const Hero = () => {
  return (
    <section 
      className="hero-section"
      style={{ 
        minHeight: '100svh', 
        display: 'flex', 
        alignItems: 'center', 
        position: 'relative',
        paddingTop: '80px',
        overflow: 'hidden'
      }}
    >
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: -1,
        }}
      >
        <img 
          src="/images/hero_studio_1782198911606_960.webp"
          srcSet="/images/hero_studio_1782198911606_640.webp 640w, /images/hero_studio_1782198911606_960.webp 960w, /images/hero_studio_1782198911606.webp 1024w"
          sizes="100vw"
          alt="Studio Background" 
          width="960"
          height="960"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }}
        />
        {/* Soft overlay to ensure text readability */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(to right, rgba(250,248,245,0.95) 0%, rgba(250,248,245,0.7) 50%, rgba(250,248,245,0.3) 100%)'
        }}></div>
      </div>
      
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          
          <h1 
            style={{ 
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', 
              marginBottom: '2rem',
              color: 'var(--color-text-charcoal)',
              lineHeight: 1.3
            }}
          >
            深く息をして、<br />今日の自分に戻る。
          </h1>

          <p 
            style={{ 
              fontSize: 'clamp(1rem, 2vw, 1.2rem)', 
              color: 'var(--color-text-muted)',
              marginBottom: '3rem',
              lineHeight: 1.8
            }}
          >
            {siteData.studioName}は、初心者から経験者まで、<br />
            自分のペースで身体と心を整えられる自由が丘の小さなヨガスタジオです。
          </p>

          <div 
            className="hero-actions"
            style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <Link to="/contact" className="btn">
              体験レッスンを予約する
            </Link>
            <Link to="/classes" className="btn btn-outline">
              クラスを見る
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};
