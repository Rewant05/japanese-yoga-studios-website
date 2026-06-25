export const TestimonialCard = ({ text, author }: { text: string, author: string }) => {
  return (
    <div 
      style={{
        padding: 'clamp(1.5rem, 6vw, 3rem)',
        backgroundColor: 'var(--color-bg-sand)',
        position: 'relative'
      }}
    >
      <span style={{ 
        position: 'absolute', 
        top: '1rem', 
        left: '1rem', 
        fontSize: '4rem', 
        fontFamily: 'var(--font-serif)',
        color: 'var(--color-bg-ivory)',
        lineHeight: 1
      }}>
        "
      </span>
      <p style={{ 
        fontSize: '1rem', 
        lineHeight: 2, 
        position: 'relative', 
        zIndex: 1,
        marginBottom: '2rem'
      }}>
        {text}
      </p>
      <p style={{ 
        fontSize: '0.85rem', 
        color: 'var(--color-text-muted)',
        textAlign: 'right'
      }}>
        — {author}
      </p>
    </div>
  );
};
