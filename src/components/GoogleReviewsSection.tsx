import React, { useState } from 'react';
import { Star, ChevronDown } from 'lucide-react';

const REVIEWS_DATA = [
  {
    id: 1,
    name: "Nikhil Deshmukh",
    date: "March 13, 2024",
    content: "Had a fantastic experience with Aircon cabs The driver was punctual, polite, and drove safely. The car was clean and comfortable, and the overall ride was smooth. Booking was easy, and the service was incredibly reliable. Highly recommend for anyone looking for a hassle-free and professional cab service.",
    rating: 5,
    initial: "N",
    bgColor: "bg-purple-500"
  },
  {
    id: 2,
    name: "Mausami Das",
    date: "November 14, 2023",
    content: "Ravi the owner full professional and patient talking. Good driving no rush driving. Yuvraj helped telling about the tourist spot. Cooperative driver. 5 out of 5 star",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=mausami"
  },
  {
    id: 3,
    name: "Sasi Kumar",
    date: "March 12, 2024",
    content: "Had a fantastic experience with Aircon cabs The driver was punctual, polite, and drove safely. The car was clean and comfortable.",
    rating: 5,
    initial: "S",
    bgColor: "bg-green-500"
  },
  {
    id: 4,
    name: "ajesh v c",
    date: "November 14, 2023",
    content: "ajesh v c gives Coimbatore Taxi services 5 stars rating",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=ajesh"
  },
  {
    id: 5,
    name: "ANANDPRAKASH K.P",
    date: "October 14, 2023",
    content: "My trip to Ooty with car driver SARATH was excellent Hr is an experienced and well mannered person Such drivers are an asset to the company.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=anand"
  },
  {
    id: 6,
    name: "AMIT KADIAN",
    date: "October 14, 2023",
    content: "Good n professional people,clean n new car provided...highly recommended for Ooty n Coonoor trip.",
    rating: 5,
    initial: "A",
    bgColor: "bg-stone-800"
  },
  {
    id: 7,
    name: "Sreerema B",
    date: "October 14, 2023",
    content: "Booked this service for my father and his friend for their trip from Coimbatore to Ooty and then to Palakkad. Good service from the start with clear communication.",
    rating: 5,
    initial: "S",
    bgColor: "bg-purple-800"
  },
  {
    id: 8,
    name: "Priya Rajan",
    date: "September 02, 2023",
    content: "Excellent service! We booked a family trip to Kodaikanal and the entire experience was seamless. Highly recommended for families!",
    rating: 5,
    initial: "P",
    bgColor: "bg-pink-600"
  }
];

export default function GoogleReviewsSection() {
  const [visibleCount, setVisibleCount] = useState(5); // Show summary + 5 reviews initially

  const visibleReviews = REVIEWS_DATA.slice(0, visibleCount);
  const hasMore = visibleCount < REVIEWS_DATA.length;

  const loadMore = () => {
    setVisibleCount(prev => prev + 4);
  };

  return (
    <section className="py-24 bg-[#FAFAFA] relative border-b border-slate-100 font-sans">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section matching the screenshot */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 bg-yellow-300 text-yellow-950 font-bold text-xs px-3 py-1.5 rounded-full mb-4">
             <div className="flex -space-x-1">
               <img src="https://i.pravatar.cc/150?u=1" className="w-5 h-5 rounded-full border border-yellow-300" alt="user" />
               <img src="https://i.pravatar.cc/150?u=2" className="w-5 h-5 rounded-full border border-yellow-300" alt="user" />
               <img src="https://i.pravatar.cc/150?u=3" className="w-5 h-5 rounded-full border border-yellow-300" alt="user" />
             </div>
             Testimonials
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">Don't take our word for it</h2>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
          
          {/* Summary Card (always first) */}
          <div className="bg-white rounded-xl shadow-[0_2px_12px_rgb(0,0,0,0.04)] border border-slate-100 p-8 mb-6 break-inside-avoid flex flex-col items-center text-center">
            <h3 className="text-xl font-medium text-slate-800 mb-4">Coimbatore Taxi services</h3>
            <div className="flex items-center gap-3 mb-4">
               <span className="text-3xl font-bold text-slate-900">4.8</span>
               <div className="flex gap-1">
                 {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
               </div>
            </div>
            <p className="text-sm text-slate-500 underline decoration-slate-300 underline-offset-4 cursor-pointer hover:text-slate-800 transition-colors">
               Read our 181 Reviews
            </p>
          </div>

          {/* Review Cards */}
          {visibleReviews.map((review) => (
            <div key={review.id} className="bg-white rounded-xl shadow-[0_2px_12px_rgb(0,0,0,0.04)] border border-slate-100 p-6 mb-6 break-inside-avoid">
               <div className="flex items-center gap-3 mb-4">
                 {review.image ? (
                   <img src={review.image} alt={review.name} className="w-10 h-10 rounded-full object-cover" />
                 ) : (
                   <div className={`w-10 h-10 rounded-full text-white font-bold flex items-center justify-center text-sm ${review.bgColor}`}>
                     {review.initial}
                   </div>
                 )}
                 <div>
                   <h4 className="font-bold text-slate-800 text-[15px]">{review.name}</h4>
                   <p className="text-[12px] text-slate-500">{review.date}</p>
                 </div>
               </div>
               
               <div className="flex gap-0.5 mb-4">
                 {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
               </div>

               <p className="text-[14px] text-slate-600 leading-relaxed mb-6">
                 {review.content}
               </p>

               <div className="pt-4 border-t border-slate-50 flex items-center gap-2 text-[13px] text-slate-500 cursor-pointer hover:text-slate-800">
                  <svg width="16" height="16" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  View on Google
               </div>
            </div>
          ))}

        </div>

        {/* Load More Button */}
        {hasMore && (
          <div className="mt-8 flex justify-center">
            <button 
              onClick={loadMore}
              className="flex items-center gap-2 px-6 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium rounded-full shadow-sm transition-all cursor-pointer"
            >
              Load More <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
