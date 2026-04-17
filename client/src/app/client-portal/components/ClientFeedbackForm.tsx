'use client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Star, Send, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface FeedbackFormData {
  overallScore: number;
  deliveryScore: number;
  communicationScore: number;
  qualityScore: number;
  comments: string;
  milestone: string;
}

// Backend integration point: POST /api/client-portal/feedback
export default function ClientFeedbackForm() {
  const [overallScore, setOverallScore] = useState(0);
  const [deliveryScore, setDeliveryScore] = useState(0);
  const [communicationScore, setCommunicationScore] = useState(0);
  const [qualityScore, setQualityScore] = useState(0);
  const [hoveredStar, setHoveredStar] = useState<{ field: string; val: number } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FeedbackFormData>();

  const onSubmit = async (data: FeedbackFormData) => {
    if (!overallScore) {
      toast.error('Please provide an overall score before submitting');
      return;
    }
    setIsSubmitting(true);
    // Backend integration point: POST /api/client-portal/feedback
    await new Promise((r) => setTimeout(r, 1200));
    setIsSubmitting(false);
    toast.success('Feedback submitted successfully! Thank you.');
    setOverallScore(0);
    setDeliveryScore(0);
    setCommunicationScore(0);
    setQualityScore(0);
    reset();
  };

  const StarRating = ({
    field, value, setter, label,
  }: { field: string; value: number; setter: (v: number) => void; label: string }) => (
    <div className="mb-3">
      <label className="block text-xs font-medium text-gray-600 mb-1.5">{label}</label>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => {
          const isActive = hoveredStar?.field === field
            ? star <= hoveredStar.val
            : star <= value;
          return (
            <button
              key={`star-${field}-${star}`}
              type="button"
              onClick={() => setter(star)}
              onMouseEnter={() => setHoveredStar({ field, val: star })}
              onMouseLeave={() => setHoveredStar(null)}
              className="transition-transform hover:scale-110 active:scale-95"
            >
              <Star
                size={22}
                className={`transition-colors ${isActive ? 'fill-amber-400 text-amber-400' : 'text-gray-200 fill-gray-200'}`}
              />
            </button>
          );
        })}
        {value > 0 && (
          <span className="ml-2 text-xs font-semibold text-amber-600 tabular-nums">{value}.0</span>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
      <div className="px-5 py-4 border-b border-gray-100">
        <h3 className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'Plus Jakarta Sans' }}>
          Submit Feedback
        </h3>
        <p className="text-xs text-gray-400 mt-0.5">Rate this milestone delivery</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4">
        {/* Milestone Select */}
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1.5">Feedback For</label>
          <select
            {...register('milestone', { required: 'Please select a milestone' })}
            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
          >
            <option value="">Select milestone or build...</option>
            <option value="ui-phase2">UI Screens – Phase 2</option>
            <option value="api-sprint3">API Integration Sprint 3</option>
            <option value="build-v240">Build v2.4.0</option>
            <option value="overall">Overall Project</option>
          </select>
          {errors.milestone && (
            <p className="text-xs text-red-500 mt-1">{errors.milestone.message}</p>
          )}
        </div>

        {/* Star Ratings */}
        <StarRating field="overall" value={overallScore} setter={setOverallScore} label="Overall Satisfaction *" />
        <StarRating field="delivery" value={deliveryScore} setter={setDeliveryScore} label="Delivery Quality" />
        <StarRating field="communication" value={communicationScore} setter={setCommunicationScore} label="Communication" />
        <StarRating field="quality" value={qualityScore} setter={setQualityScore} label="Technical Quality" />

        {/* Comments */}
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1.5">
            Comments
            <span className="text-gray-400 font-normal ml-1">(optional)</span>
          </label>
          <textarea
            {...register('comments')}
            rows={3}
            placeholder="Share specific feedback, suggestions, or concerns..."
            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting || !overallScore}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
            isSubmitting || !overallScore
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed' :'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
          }`}
          style={{ minWidth: '120px' }}
        >
          {isSubmitting ? (
            <>
              <Loader2 size={14} className="animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send size={14} />
              Submit Feedback
            </>
          )}
        </button>
      </form>
    </div>
  );
}