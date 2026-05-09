import React, { useState } from 'react';
import { MessageSquare, Star, Filter, ArrowUpDown, ChevronDown } from 'lucide-react';
import ReviewCard from './ReviewCard';
import ReviewForm from '../common/ReviewForm';
import StarRating from '../common/StarRating';
import { motion } from 'framer-motion';
const ReviewSection = ({ placeId, rating, totalReviews }) => {
  const [sortBy, setSortBy] = useState('newest');
  const [reviews, setReviews] = useState([
    {
      id: 1,
      user: { name: "Anjali Sharma", avatar: null, verified: true },
      rating: 5,
      date: "2 days ago",
      comment: "Absolutely breathtaking! The ferry ride was smooth and the view of the ocean meeting the horizon is something I will never forget. Highly recommended for early morning visits.",
      helpfulCount: 24
    },
    {
      id: 2,
      user: { name: "David Miller", avatar: null, verified: true },
      rating: 4,
      date: "1 week ago",
      comment: "Great experience but can get very crowded. The architecture is stunning and the atmosphere is very spiritual. Make sure to carry a hat!",
      helpfulCount: 15
    }
  ]);

  const ratingCounts = [
    { star: 5, percentage: 75, count: 8500 },
    { star: 4, percentage: 15, count: 2100 },
    { star: 3, percentage: 6, count: 800 },
    { star: 2, percentage: 3, count: 400 },
    { star: 1, percentage: 1, count: 700 }
  ];

  React.useEffect(() => {
    const fetchReviews = async () => {
      try {
        const { default: reviewService } = await import('../../services/reviewService');
        const data = await reviewService.getReviews(placeId);
        if (data && data.success && data.data && data.data.length > 0) {
          setReviews(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch reviews");
      }
    };
    if (placeId) {
      fetchReviews();
    }
  }, [placeId]);

  return (
    <div className="space-y-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Rating Summary Bar */}
        <div className="lg:w-1/3 space-y-8">
          <div className="bg-slate-50 dark:bg-slate-900/50 p-10 rounded-[3rem] text-center space-y-4 border border-slate-100 dark:border-slate-800">
            <h3 className="text-6xl font-black text-slate-800 dark:text-white leading-none tracking-tighter">
              {rating || '4.8'}
            </h3>
            <div className="flex justify-center">
              <StarRating rating={Math.round(rating || 4.8)} size={24} />
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              Based on {totalReviews || '12.5k'} Experiences
            </p>
          </div>

          <div className="space-y-4 px-2">
            {ratingCounts.map((rc) => (
              <div key={rc.star} className="flex items-center gap-4 group">
                <span className="text-[10px] font-black text-slate-400 w-6 tracking-widest">{rc.star}★</span>
                <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${rc.percentage}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-primary group-hover:brightness-110 transition-all" 
                  />
                </div>
                <span className="text-[10px] font-black text-slate-500 w-10 text-right">{rc.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Review Form & List */}
        <div className="lg:w-2/3 space-y-10">
          <ReviewForm placeId={placeId} />

          <div className="space-y-8">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-6">
              <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest flex items-center gap-2">
                <MessageSquare size={16} className="text-secondary" /> Recent Stories
              </h4>
              
              <div className="flex items-center gap-3">
                <ArrowUpDown size={14} className="text-slate-400" />
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-[10px] font-black text-slate-500 uppercase tracking-widest outline-none cursor-pointer"
                >
                  <option value="newest">Newest First</option>
                  <option value="highest">Highest Rated</option>
                  <option value="helpful">Most Helpful</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {reviews.map(review => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>

            <button className="w-full py-4 rounded-2xl border-2 border-slate-100 dark:border-slate-800 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:border-primary/30 hover:text-primary transition-all flex items-center justify-center gap-2">
              Load More Reviews <ChevronDown size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewSection;
