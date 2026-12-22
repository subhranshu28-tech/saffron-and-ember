import { Star } from './Icons';

interface StarsProps {
  rating?: number;
  className?: string;
}

export function Stars({ rating = 5, className = '' }: StarsProps) {
  return (
    <span
      className={`stars ${className}`.trim()}
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} width={15} height={15} className={index < rating ? 'star star--on' : 'star'} />
      ))}
    </span>
  );
}
