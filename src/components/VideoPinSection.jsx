import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const VideoPinSection = () => {
    
    useGSAP(() => {
        // First video animation (no pin)
        gsap.to(".video-box", {
            scrollTrigger: {
                trigger: ".vd-pin-section",
                start: "top center",
                end: "bottom center",
                scrub: 1.5,
            },
            scale: 1,
            opacity: 1,
            ease: "power1.inOut"
        })

        // Second video animation (no pin)
        gsap.to(".video-box-2", {
            scrollTrigger: {
                trigger: ".vd-pin-section-2",
                start: "top center",
                end: "bottom center",
                scrub: 1.5,
            },
            scale: 1,
            opacity: 1,
            ease: "power1.inOut"
        })
    });

  return (
    <>
      {/* First Video Section */}
      <section className="vd-pin-section relative w-full min-h-screen flex items-center justify-center py-20 bg-black">
          <div className="relative w-full max-w-6xl mx-auto px-5 md:px-10">
              <div className="video-box relative w-full aspect-video rounded-lg overflow-hidden shadow-2xl scale-95 opacity-0">
                  <video 
                      src="/videos/pin-video.mp4" 
                      playsInline 
                      muted 
                      loop 
                      autoPlay
                      className="w-full h-full object-cover"
                  />
              </div>
          </div>
      </section>

      {/* Second Video Section */}
      <section className="vd-pin-section-2 relative w-full min-h-screen flex items-center justify-center py-20 bg-black">
          <div className="relative w-full max-w-6xl mx-auto px-5 md:px-10">
              <div className="video-box-2 relative w-full aspect-video rounded-lg overflow-hidden shadow-2xl scale-95 opacity-0">
                  <video 
                      src={encodeURI("/videos/pin-video 2.mp4")}
                      playsInline 
                      muted 
                      loop 
                      autoPlay
                      className="w-full h-full object-cover"
                  />
              </div>
          </div>
      </section>
    </>
  )
}

export default VideoPinSection