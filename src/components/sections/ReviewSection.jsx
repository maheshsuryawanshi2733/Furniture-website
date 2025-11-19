import React, { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const ReviewSection = () => {
  const videoRefs = useRef({})

  const reviews = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Interior Designer",
      rating: 5,
      comment: "Absolutely stunning furniture! The quality and craftsmanship exceeded my expectations. Perfect for my modern apartment.",
      video: "/videos/pin1.mp4",
      image: "/images/p1.png"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Homeowner",
      rating: 5,
      comment: "Best investment for my living room. Comfortable, durable, and stylish. My whole family loves it!",
      video: "/videos/pin2.mp4",
      image: "/images/p2.png"
    },
    {
      id: 3,
      name: "Emma Williams",
      role: "Architect",
      rating: 5,
      comment: "I recommend this furniture to all my clients. The design is timeless and the build quality is exceptional.",
      video: "/videos/pin3.mp4",
      image: "/images/p3.png"
    },
    {
      id: 4,
      name: "David Martinez",
      role: "Home Enthusiast",
      rating: 5,
      comment: "Outstanding customer service and product quality. The sofa is incredibly comfortable and looks premium.",
      video: "/videos/pin4.mp4",
      image: "/images/p4.png"
    },
  ]

  useGSAP(() => {
    // Animate title on scroll
    gsap.to(".review-title", {
      scrollTrigger: {
        trigger: ".review-section",
        start: "top 60%",
        end: "top 20%",
        scrub: 1.5,
      },
      opacity: 1,
      y: 0,
      ease: "power2.out"
    })

    // Stagger animate review cards
    gsap.to(".review-card", {
      scrollTrigger: {
        trigger: ".review-cards-wrapper",
        start: "top 70%",
        end: "top 20%",
        scrub: 1.5,
      },
      opacity: 1,
      y: 0,
      stagger: 0.2,
      ease: "power2.out"
    })

    // Video clip-path reveal animation
    gsap.to(".review-video-clip", {
      scrollTrigger: {
        trigger: ".review-video-container",
        start: "top 60%",
        end: "top 20%",
        scrub: 1.5,
      },
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      ease: "power2.out"
    })
  })

  const handlePlayClick = (reviewId) => {
    const video = videoRefs.current[reviewId]
    if (video) {
      if (video.paused) {
        video.play()
      } else {
        video.pause()
      }
    }
  }

  const renderStars = (rating) => {
    return (
      <div className="flex gap-1">
        {[...Array(rating)].map((_, i) => (
          <svg
            key={i}
            className="w-5 h-5 fill-yellow-400"
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
      </div>
    )
  }

  return (
    <section className="review-section relative w-full py-20 md:py-32 bg-gradient-to-b from-black via-dark-brown to-black overflow-hidden">
      <div className="container mx-auto px-5 md:px-10">
        
        {/* Section Title */}
        <div className="review-title opacity-0 translate-y-10 text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-6xl font-bold text-milk mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg md:text-xl text-milk-yellow max-w-2xl mx-auto">
            Experience the comfort and quality that thousands of satisfied customers have discovered
          </p>
        </div>

        {/* Review Videos Grid */}
        <div className="review-video-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {reviews.map((review) => (
            <div key={review.id} className="relative group">
              <div className="review-video-clip relative overflow-hidden rounded-lg aspect-video bg-dark-brown shadow-xl"
                style={{
                  clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                }}
              >
                <video
                  ref={(el) => (videoRefs.current[review.id] = el)}
                  src={review.video}
                  className="w-full h-full object-cover"
                  playsInline
                  muted
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button 
                    onClick={() => handlePlayClick(review.id)}
                    className="bg-light-brown hover:bg-yellow-brown text-dark-brown px-6 py-2 rounded-full font-bold transition-all flex items-center gap-2"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M4 2l12 8-12 8V2z" />
                    </svg>
                    Play
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Reviews Cards */}
        <div className="review-cards-wrapper grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="review-card opacity-0 translate-y-10 bg-gradient-to-br from-mid-brown/20 to-dark-brown/40 backdrop-blur-sm border border-light-brown/30 rounded-lg p-8 hover:border-light-brown/60 transition-all duration-300"
            >
              {/* Stars Rating */}
              <div className="mb-4">
                {renderStars(review.rating)}
              </div>

              {/* Comment */}
              <p className="text-milk-yellow text-base md:text-lg mb-6 leading-relaxed italic">
                "{review.comment}"
              </p>

              {/* User Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-light-brown/20">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-light-brown to-mid-brown overflow-hidden flex-shrink-0">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none"
                    }}
                  />
                </div>
                <div>
                  <h4 className="text-milk font-bold text-lg">{review.name}</h4>
                  <p className="text-light-brown text-sm">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-16 md:mt-24">
          <button className="bg-light-brown hover:bg-yellow-brown text-dark-brown px-8 md:px-12 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105">
            Read All Reviews
          </button>
        </div>
      </div>
    </section>
  )
}

export default ReviewSection