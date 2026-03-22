import './VerificationBadge.css';

export default function VerificationBadge({ rank, className = '' }) {
  if (!rank || rank > 3) return null;
  const tier = rank === 1 ? 'gold' : rank === 2 ? 'silver' : 'bronze';
  return (
    <span
      className={`verified-badge verified-badge-${tier} ${className}`}
      title={`Rank #${rank}`}
      aria-label="Verified"
    >
      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor">
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
      </svg>
    </span>
  );
}
