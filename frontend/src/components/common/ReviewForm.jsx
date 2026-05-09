import React, { useState } from 'react';
import { Send, MessageSquare, AlertCircle } from 'lucide-react';
import StarRating from './StarRating';
import { toast } from 'react-hot-toast';

const ReviewForm = ({ placeId, accommodationId, onReviewAdded }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      toast.error('Please select a rating');
      return;
    }
    if (!comment.trim()) {
      toast.error('Please share your experience in words');
      return;
    }

    setSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success('Thank you for your review!');
      setRating(0);
      setComment('');
      if (onReviewAdded) onReviewAdded();
    } catch (err) {
      toast.error('Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900/50 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
          <MessageSquare size={24} />
        </div>
        <div>
          <h4 className="text-lg font-black text-slate-800 dark:text-white leading-none mb-1 uppercase tracking-tight">Write a Review</h4>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Share your horizon with the world</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Your Rating</p>
          <StarRating 
            rating={rating} 
            size={32} 
            interactive={true} 
            onRatingChange={setRating} 
          />
        </div>

        <div className="space-y-3">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Your Experience</p>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="What was the highlight of your visit? Any tips for other travelers?"
            className="w-full bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-3xl p-6 min-h-[150px] outline-none focus:border-primary transition-all text-sm font-medium text-slate-600 dark:text-slate-300 placeholder:text-slate-400"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-[1.5rem] font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:opacity-90 transition-all shadow-xl disabled:opacity-50"
        >
          {submitting ? 'Sharing...' : 'Share Review'}
          <Send size={16} />
        </button>

        <div className="flex items-center gap-2 justify-center pt-2">
          <AlertCircle size={12} className="text-slate-400" />
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Your review will be verified by our team</p>
        </div>
      </form>
    </div>
  );
};

export default ReviewForm;
