interface CategoryBadgeProps {
  label: string;
  className?: string;
}

export default function CategoryBadge({ label, className = '' }: CategoryBadgeProps) {
  return (
    <span
      className={`inline-block text-xs font-medium tracking-widest uppercase px-3 py-1 rounded-full ${className}`}
      style={{ background: '#E7E7E3', color: '#777777' }}
    >
      {label}
    </span>
  );
}
