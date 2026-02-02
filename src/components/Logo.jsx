export default function Logo({ size = 48 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        backgroundColor: '#FAF6F0',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 2px 8px rgba(74, 55, 40, 0.1)'
      }}
    >
      <svg
        width={size * 0.6}
        height={size * 0.6}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 4C8.5 4 6 6.5 6 9.5C6 11 6.5 12 7 13C6 13.5 5 14.5 5 16C5 18 6.5 19 8 19C8.5 19 9 18.9 9.5 18.7C10 19.5 11 20 12 20C13 20 14 19.5 14.5 18.7C15 18.9 15.5 19 16 19C17.5 19 19 18 19 16C19 14.5 18 13.5 17 13C17.5 12 18 11 18 9.5C18 6.5 15.5 4 12 4Z"
          stroke="#E8A0BF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M12 4V20"
          stroke="#E8A0BF"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M9 8C9 8 10 9 10 10.5"
          stroke="#E8A0BF"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M15 8C15 8 14 9 14 10.5"
          stroke="#E8A0BF"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M8 13C8 13 9.5 14 12 14C14.5 14 16 13 16 13"
          stroke="#E8A0BF"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
