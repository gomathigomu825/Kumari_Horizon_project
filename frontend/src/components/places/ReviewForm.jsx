import React, { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';
import StarRating from '../common/StarRating';
import { useAuth } from '../../context/AuthContext';
import reviewService from '../../services/reviewService';
import { toast } from 'react-hot-toast';

const ReviewForm = ({ placeId, accommodationId, onReviewAdded }) => {
  const { user } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to leave a review');
      return;
    }

    if (comment.length < 10) {
      toast.error('Comment must be at least 10 characters');
      return;
    }

    setLoading(true);
    try {
      const reviewData = {
        rating,
        comment,
        ...(placeId ? { placeId: Number(placeId) } : { accommodation: accommodationId })
      };

      await reviewService.addReview(reviewData);
      toast.success('Thank you for your review!');
      setComment('');
      setRating(5);
      onReviewAdded();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return (
    <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl text-center border-2 border-dashed border-slate-200 dark:border-slate-700">
      <p className="text-sm font-bold text-slate-500">Please sign in to share your experience.</p>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-slate-50 dark:bg-slate-800/50 p-6 rounded-3xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h4 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-widest leading-none">
          Write a Review
        </h4>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Your Rating</span>
          <StarRating rating={rating} setRating={setRating} interactive size={20} />
        </div>
      </div>

      <div className="relative">
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="What did you think about this place? Share your pro tips and experiences..."
          className="w-full h-32 p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
          required
        />
        <div className="absolute bottom-4 right-4 text-[10px] font-bold text-slate-300">
          {comment.length} characters
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full btn-primary py-3 rounded-2xl text-sm gap-2 disabled:opacity-50"
      >
        {loading ? (
          <Loader2 className="animate-spin" size={18} />
        ) : (
          <Send size={18} />
        )}
        <span>{loading ? "Publishing..." : "Post Review"}</span>
      </button>
    </form>
  );
};

export default ReviewForm;
