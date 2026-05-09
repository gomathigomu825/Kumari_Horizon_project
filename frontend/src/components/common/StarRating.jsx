import React, { useState } from 'react';
import { Star } from 'lucide-react';

const StarRating = ({ rating = 0, size = 16, interactive = false, onRatingChange }) => {
  const [hoverRating, setHoverRating] = useState(0);

  const displayRating = hoverRating || rating;

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type={interactive ? "button" : "div"}
          disabled={!interactive}
          onClick={() => interactive && onRatingChange && onRatingChange(star)}
          onMouseEnter={() => interactive && setHoverRating(star)}
          onMouseLeave={() => interactive && setHoverRating(0)}
          className={`${interactive ? 'cursor-pointer hover:scale-125' : ''} transition-transform duration-200 focus:outline-none`}
        >
          <Star
            size={size}
            fill={star <= displayRating ? (interactive ? '#FFB800' : '#FFB800') : 'none'}
            className={`${
              star <= displayRating 
                ? 'text-[#FFB800]' 
                : 'text-slate-300 dark:text-slate-700'
            } transition-colors duration-200`}
          />
        </button>
      ))}
    </div>
  );
};

export default StarRating;
