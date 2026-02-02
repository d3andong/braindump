import Logo from './Logo';

export default function LandingPage({ onGetStarted }) {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#4A3728',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: "'DM Sans', system-ui, sans-serif"
    }}>
      {/* Header */}
      <header style={{
        padding: '1.5rem 2rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem'
      }}>
        <Logo size={36} />
        <span style={{
          fontFamily: 'Georgia, serif',
          fontSize: '1.25rem',
          color: '#FAF6F0',
          letterSpacing: '-0.02em'
        }}>
          braindump
        </span>
      </header>

      {/* Hero */}
      <main style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        textAlign: 'center'
      }}>
        {/* Large Logo */}
        <div style={{ marginBottom: '3rem' }}>
          <Logo size={120} />
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: 'Georgia, serif',
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          color: '#FFFDF9',
          marginBottom: '1rem',
          fontWeight: 'normal',
          lineHeight: '1.2',
          maxWidth: '600px',
          letterSpacing: '-0.02em'
        }}>
          Unload your mind.<br />Start one thing.
        </h1>

        {/* Subheadline */}
        <p style={{
          fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
          color: '#D4C4B5',
          marginBottom: '3rem',
          maxWidth: '500px',
          lineHeight: '1.5'
        }}>
          Turn mental noise into one clear action.
        </p>

        {/* CTA Button */}
        <button
          onClick={onGetStarted}
          style={{
            padding: '1.125rem 3rem',
            fontSize: '1.1rem',
            fontWeight: '500',
            color: '#4A3728',
            backgroundColor: '#E8A0BF',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            boxShadow: '0 4px 20px rgba(232, 160, 191, 0.3)'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 24px rgba(232, 160, 191, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 20px rgba(232, 160, 191, 0.3)';
          }}
        >
          Get started — it's free
        </button>

        {/* Subtle note */}
        <p style={{
          fontSize: '0.85rem',
          color: '#8B7355',
          marginTop: '1.5rem'
        }}>
          No credit card required. Takes 30 seconds.
        </p>
      </main>

      {/* Footer */}
      <footer style={{
        padding: '1.5rem 2rem',
        textAlign: 'center'
      }}>
        <p style={{
          fontSize: '0.8rem',
          color: '#6B5344'
        }}>
          A ritual for the overwhelmed mind.
        </p>
      </footer>
    </div>
  );
}
