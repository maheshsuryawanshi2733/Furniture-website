import React, { useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useNavigate } from 'react-router-dom'

gsap.registerPlugin(ScrollTrigger)

const CategorySection = () => {
  const [activeCategory, setActiveCategory] = useState('sofa')
  const [selectedImage, setSelectedImage] = useState(null)
  const navigate = useNavigate()

  const categories = ['Sofa', 'Sofa Chair', 'Closet', 'Bed', 'Dining Table', 'Kitchen']

  const products = {
    sofa: [
      { id: 1, image: '/images/sofa-1.png', name: 'Modern Sofa' },
      { id: 2, image: '/images/sofa-2.png', name: 'Classic Sofa' },
      { id: 3, image: '/images/sofa-3.png', name: 'Luxury Sofa' },
      { id: 4, image: '/images/sofa-4.png', name: 'Compact Sofa' },
      { id: 5, image: '/images/sofa-6.png', name: 'L-Shape Sofa' },
      { id: 6, image: '/images/sofa-7.png', name: 'Corner Sofa' },
    ],
    sofachair: [
      { id: 1, image: '/images/chair-1.png', name: 'Armchair 1' },
      { id: 2, image: '/images/chair-2.png', name: 'Armchair 2' },
      { id: 3, image: '/images/chair-3.png', name: 'Recliner Chair' },
      { id: 4, image: '/images/chair-4.png', name: 'Wing Chair' },
      { id: 5, image: '/images/chair-5.png', name: 'Accent Chair' },
      { id: 6, image: '/images/chair-6.png', name: 'Lounge Chair' },
    ],
    closet: [
      { id: 1, image: '/images/closet-1.png', name: 'Wooden Closet' },
      { id: 2, image: '/images/closet-2.png', name: 'Modern Closet' },
      { id: 3, image: '/images/closet-3.png', name: 'Sliding Closet' },
      { id: 4, image: '/images/closet-4.png', name: 'Glass Closet' },
      { id: 5, image: '/images/closet-5.png', name: 'Wardrobe' },
      { id: 6, image: '/images/closet-6.png', name: 'Cabinet' },
    ],
    bed: [
      { id: 1, image: '/images/bed-1.png', name: 'Queen Bed' },
      { id: 2, image: '/images/bed-2.png', name: 'King Bed' },
      { id: 3, image: '/images/bed-3.png', name: 'Platform Bed' },
      { id: 4, image: '/images/bed-4.png', name: 'Storage Bed' },
      { id: 5, image: '/images/bed-5.png', name: 'Canopy Bed' },
      { id: 6, image: '/images/bed-6.png', name: 'Daybed' },
    ],
    diningtable: [
      { id: 1, image: '/images/dining-1.png', name: 'Wood Dining Table' },
      { id: 2, image: '/images/dining-2.png', name: 'Glass Dining Table' },
      { id: 3, image: '/images/dining-6.png', name: 'Marble Dining Table' },
      { id: 4, image: '/images/dining-4.png', name: 'Expandable Table' },
      { id: 5, image: '/images/dining-5.png', name: 'Round Dining Table' },
      { id: 6, image: '/images/dining-3.png', name: 'Square Dining Table' },
    ],
    kitchen: [
      { id: 1, image: '/images/kitchen-1.png', name: 'Modern Kitchen' },
      { id: 2, image: '/images/kitchen-2.png', name: 'Classic Kitchen' },
      { id: 3, image: '/images/kitchen-3.png', name: 'Island Kitchen' },
      { id: 4, image: '/images/kitchen-4.png', name: 'Compact Kitchen' },
      { id: 5, image: '/images/kitchen-5.png', name: 'Luxury Kitchen' },
      { id: 6, image: '/images/kitchen-6.jpeg', name: 'Minimalist Kitchen' },
    ],
  }

  useGSAP(() => {
    gsap.to(".category-title", {
      scrollTrigger: {
        trigger: ".category-title",
        start: "top 60%",
        end: "top 20%",
        scrub: 1.5,
      },
      opacity: 1,
      y: 0,
      ease: "power2.out"
    })

    gsap.to(".category-content", {
      scrollTrigger: {
        trigger: ".category-content",
        start: "top 50%",
        end: "top 10%",
        scrub: 1.5,
      },
      opacity: 1,
      y: 0,
      ease: "power2.out"
    })

    gsap.to(".product-card", {
      scrollTrigger: {
        trigger: ".products-grid",
        start: "top 70%",
        end: "top 20%",
        scrub: 1.5,
      },
      opacity: 1,
      y: 0,
      stagger: 0.1,
      ease: "power2.out"
    })
  })

  const currentProducts = products[activeCategory.toLowerCase().replace(/\s+/g, '')] || products.sofa

  const handleImageClick = (product) => {
    setSelectedImage(product)
    // Smooth fade-in animation
    gsap.from(".lightbox-overlay", {
      opacity: 0,
      duration: 0.3,
      ease: "power2.out"
    })
    gsap.from(".lightbox-image", {
      opacity: 0,
      scale: 0.8,
      duration: 0.5,
      ease: "back.out"
    })
  }

  const handleCloseModal = () => {
    // Smooth fade-out animation
    gsap.to(".lightbox-overlay", {
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => setSelectedImage(null)
    })
    gsap.to(".lightbox-image", {
      opacity: 0,
      scale: 0.8,
      duration: 0.4,
      ease: "back.in"
    })
  }

  return (
    <div className="relative w-full py-20 md:py-32 bg-gradient-to-b from-black via-main-bg to-black min-h-screen">
      <div className="container mx-auto px-5 md:px-10">
        
        {/* Title */}
        <div className="category-title opacity-0 translate-y-10 text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-light-brown mb-4">
            Welcome to Our Categories
          </h2>
          <p className="text-lg md:text-xl text-milk-yellow max-w-2xl mx-auto">
            Explore our wide range of premium furniture collections
          </p>
        </div>

        {/* Category Tabs */}
        <div className="category-content opacity-0 translate-y-10 mb-16 md:mb-24">
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 pb-6 border-b-2 border-light-brown/30 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 md:px-6 py-2 md:py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                  activeCategory === category
                    ? 'bg-light-brown text-dark-brown shadow-lg scale-105'
                    : 'bg-dark-brown text-milk-yellow border-2 border-light-brown/50 hover:border-light-brown'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-8 px-6 py-2 bg-light-brown text-dark-brown rounded-full font-bold hover:bg-yellow-brown transition-all duration-300"
        >
          ← Back
        </button>

        {/* Products Grid */}
        <div className="products-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {currentProducts.map((product) => (
            <div
              key={product.id}
              className="product-card opacity-0 translate-y-10"
            >
              <div
                className="relative group cursor-pointer overflow-hidden rounded-lg aspect-square bg-dark-brown shadow-lg"
                onClick={() => handleImageClick(product)}
              >
                <img
                  src={encodeURI(product.image)}
                  alt={product.name}
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.style.opacity = '0.6'
                    e.currentTarget.style.backgroundColor = '#523122'
                  }}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="bg-light-brown text-dark-brown px-6 py-3 rounded-full font-bold flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
                    </svg>
                    View
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="mt-4">
                <h3 className="text-lg md:text-xl font-bold text-milk">{product.name}</h3>
                <p className="text-milk-yellow text-sm mt-1">Click to zoom</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="lightbox-overlay fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={handleCloseModal}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 z-10 bg-light-brown hover:bg-yellow-brown text-dark-brown p-2 rounded-full transition-all duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Image Container */}
            <img
              src={encodeURI(selectedImage.image)}
              alt={selectedImage.name}
              className="lightbox-image max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              onError={(e) => {
                e.currentTarget.style.opacity = '0.6'
              }}
            />

            {/* Product Name */}
            <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-4">
              <h3 className="text-2xl font-bold text-light-brown">{selectedImage.name}</h3>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scale-in {
          from {
            transform: scale(0.95);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  )
}

export default CategorySection