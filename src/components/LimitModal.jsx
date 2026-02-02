export default function LimitModal({ onClose }) {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(74, 55, 40, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: '#FFFDF9',
        borderRadius: '16px',
        padding: '2.5rem',
        maxWidth: '420px',
        width: '100%',
        textAlign: 'center',
        boxShadow: '0 20px 40px rgba(74, 55, 40, 0.2)'
      }}>
        {/* Icon */}
        <div style={{
          width: '64px',
          height: '64px',
          backgroundColor: '#F5F0E8',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem',
          fontSize: '2rem'
        }}>
          ☕
        </div>

        {/* Title */}
        <h2 style={{
          fontFamily: 'Georgia, serif',
          fontSize: '1.5rem',
          color: '#4A3728',
          marginBottom: '0.75rem',
          fontWeight: 'normal'
        }}>
          API limit reached
        </h2>

        {/* Message */}
        <p style={{
          color: '#6B5344',
          fontSize: '1rem',
          lineHeight: '1.6',
          marginBottom: '2rem'
        }}>
          We've hit our API limit for now. Will reup soon!
          <br /><br />
          If Braindump has been helpful and you'd like to support development, consider buying me a coffee.
        </p>

        {/* Ko-fi Button */}
        <a
          href="https://ko-fi.com/braindump"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            padding: '1rem 2rem',
            backgroundColor: '#E8A0BF',
            color: '#4A3728',
            fontWeight: '500',
            fontSize: '1rem',
            borderRadius: '8px',
            textDecoration: 'none',
            marginBottom: '1rem',
            transition: 'transform 0.2s ease'
          }}
        >
          Support on Ko-fi →
        </a>

        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            display: 'block',
            width: '100%',
            padding: '0.875rem',
            backgroundColor: 'transparent',
            border: '1px solid #D4C4B5',
            borderRadius: '8px',
            color: '#6B5344',
            fontSize: '0.95rem',
            cursor: 'pointer',
            marginTop: '0.5rem'
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}
