interface ClassCardProps {
  name: string;
  difficulty: string;
  duration: string;
  audience: string;
  description: string;
  benefits: string;
}

export const ClassCard = ({ name, difficulty, duration, audience, description, benefits }: ClassCardProps) => {
  return (
    <div 
      style={{
        backgroundColor: 'var(--color-bg-ivory)',
        border: '1px solid var(--color-accent-clay)',
        padding: 'clamp(1.4rem, 5vw, 2.5rem)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        boxShadow: '0 10px 30px rgba(0,0,0,0.02)'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{name}</h3>
        <span style={{ color: 'var(--color-accent-sage)', letterSpacing: '0.2em' }}>{difficulty}</span>
      </div>
      
      <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem', display: 'flex', gap: '0.75rem 1rem', flexWrap: 'wrap' }}>
        <span>⏱ {duration}</span>
        <span>👥 {audience}</span>
      </div>
      
      <p style={{ fontSize: '0.95rem', marginBottom: '1.5rem', flex: 1 }}>{description}</p>
      
      <div style={{ 
        paddingTop: '1.5rem', 
        borderTop: '1px solid rgba(0,0,0,0.05)', 
        fontSize: '0.85rem', 
        color: 'var(--color-text-muted)' 
      }}>
        <strong style={{ fontWeight: 500, color: 'var(--color-text-charcoal)' }}>期待できる効果：</strong> {benefits}
      </div>
    </div>
  );
};
