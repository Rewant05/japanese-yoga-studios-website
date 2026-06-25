interface InstructorCardProps {
  name: string;
  specialty: string;
  profile: string;
  style: string;
  message: string;
  image?: string;
}

export const InstructorCard = ({ name, specialty, profile, style, message, image }: InstructorCardProps) => {
  return (
    <div 
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'clamp(1rem, 4vw, 2rem)'
      }}
    >
      <div style={{
        width: '100%',
        aspectRatio: '3/4',
        backgroundColor: 'var(--color-bg-sand)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {image ? (
          <img 
            src={image} 
            alt={name} 
            width="1024"
            height="1024"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
        ) : (
          <div style={{ padding: '2rem', textAlign: 'center' }}>No Image</div>
        )}
      </div>
      
      <div>
        <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{name}</h3>
        <p style={{ color: 'var(--color-accent-sage)', fontSize: '0.9rem', marginBottom: '1.5rem', letterSpacing: '0.05em' }}>{specialty}</p>
        
        <p style={{ fontSize: '0.95rem', marginBottom: '1.5rem' }}>{profile}</p>
        
        <div style={{ marginBottom: '1.5rem' }}>
          <strong style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.5rem' }}>レッスンスタイル</strong>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>{style}</p>
        </div>
        
        <blockquote style={{ 
          borderLeft: '2px solid var(--color-accent-clay)', 
          paddingLeft: '1rem',
          fontSize: '0.95rem',
          fontStyle: 'italic',
          color: 'var(--color-text-charcoal)'
        }}>
          「{message}」
        </blockquote>
      </div>
    </div>
  );
};
