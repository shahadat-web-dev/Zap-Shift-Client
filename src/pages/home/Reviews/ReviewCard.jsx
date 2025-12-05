import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';

const ReviewCard = ({ review }) => {
  const {userName , review: testimonial, user_photoURL } = review;
  return (
    <div className="card w-full max-w-lg bg-base-100 shadow-md p-8 rounded-2xl">
      {/* Quote Icon */}
      <FaQuoteLeft className="text-primary text-3xl mb-4" />

      {/* Message */}
      <p className="text-gray-600 leading-relaxed">
       {testimonial}
      </p>

      {/* Divider */}
      <div className="border-t border-dashed border-primary/40 my-6"></div>

      {/* Author Section */}
      <div className="flex items-center gap-4">
        {/* Avatar Placeholder */}
        <div className="w-12 h-12 rounded-full bg-primary">
          <img className='rounded-full' src={user_photoURL} alt="" />
        </div>

        <div>
          <h3 className="text-lg font-bold text-primary">{userName}</h3>
          <p className="text-sm text-gray-500">Senior Product Designer</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;