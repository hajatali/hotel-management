import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

export default function StarRating({ rating, max = 5, size = 'sm' }) {
  const sizeClass = size === 'sm' ? 'text-xs' : size === 'md' ? 'text-sm' : 'text-base';
  const stars = Array.from({ length: max }, (_, i) => {
    if (i + 1 <= Math.floor(rating)) return 'full';
    if (i < rating && rating < i + 1) return 'half';
    return 'empty';
  });

  return (
    <div className={`flex items-center gap-0.5 ${sizeClass}`}>
      {stars.map((type, i) => (
        <span key={i} className={type === 'empty' ? 'text-[#D4AF37]/30' : 'text-[#D4AF37]'}>
          {type === 'full' ? <FaStar /> : type === 'half' ? <FaStarHalfAlt /> : <FaRegStar />}
        </span>
      ))}
    </div>
  );
}
