import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

// Register the SplitText plugin
gsap.registerPlugin(SplitText);

const HeroSection = () => {
  const duration = '900ms'

  useGSAP(() => {
    // Create the timeline
    const tl = gsap.timeline({ delay: 0.5 });

    // Split the text
    const splitTitle = new SplitText(".hero-title", {
      type: "chars,words",
      position: "relative"
    });

    // Initial state setup
    gsap.set('.hero-content', { opacity: 0, y: 50 });
    gsap.set(splitTitle.chars, { y: 100, opacity: 0 });
    gsap.set('.hero-text-scroll', { opacity: 0 });

    // Animation sequence
    tl.to('.hero-content', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power2.out"
    })
    .to(splitTitle.chars, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.02,
      ease: "power2.out"
    }, "-=0.5")
    .to('.hero-text-scroll', {
      opacity: 1,
      duration: 0.8,
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      ease: 'power2.out'
    }, "-=0.3");

    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: '.hero-container',
        start: "1% top",
        end: "bottom top",
        scrub: true,
        
      }
    });
     heroTl.to(".hero-container",{
      rotate: 7,
      scale: 0.9,
      yPercent: 30,
      ease: "power1.inOut",
     })

  }, []);

  return (
    <section className='bg-black relative overflow-hidden'>
      {/* custom keyframes + small animation classes (Tailwind used for layout/sizing) */}
      <style>{`
        .animate-slide-left { animation: slideInLeft ${duration} cubic-bezier(.22,.9,.32,1) forwards; }
        .animate-slide-right { animation: slideInRight ${duration} cubic-bezier(.22,.9,.32,1) forwards; }

        @keyframes slideInLeft {
          0%   { transform: translateX(-120%); opacity: 0; }
          100% { transform: translateX(0);      opacity: 1; }
        }
        @keyframes slideInRight {
          0%   { transform: translateX(120%); opacity: 0; }
          100% { transform: translateX(0);   opacity: 1; }
        }
      `}</style>

      <div className="hero-container relative min-h-[420px] md:min-h-[540px] lg:min-h-[640px]">
        {/* left sofa chair (slides in from right) */}
        <img
          src={encodeURI('/images/right sofa chair.png')}
          alt="right sofa chair"
          className="absolute bottom-0 p-7 left-6 sm:left-8 md:left-12 lg:left-16 pointer-events-none z-10
                     w-auto max-h-[360px] md:max-h-[480px] lg:max-h-[560px] object-contain animate-slide-left"
          draggable={false}
        />

        {/* right sofa chair (slides in from left) */}
        <img
          src={encodeURI('/images/left sofa chair.png')}
          alt="left sofa chair"
          className="absolute bottom-0 p-7 right-6 sm:right-8 md:right-12 lg:right-16 pointer-events-none z-10
                     w-auto max-h-[360px] md:max-h-[480px] lg:max-h-[560px] object-contain animate-slide-right"
          draggable={false}
        />

        {/* main centered sofa - kept as in your original file */}
        <img
          src="/images/sofa1.png"
          alt="hero img"
          className='absolute left-1/2 bottom-0 -translate-x-1/2 object-contain pointer-events-none
                     w-[92%] sm:w-[80%] md:w-[60%] lg:w-[50%] xl:w-[42%] 2xl:w-[40%] z-10'
        />

        <div className='hero-content opacity-0'>
          <div className='overflow-hidden'>
            <h1 className='hero-title'>Choose Your LifeStyle</h1>
          </div>
          <div
            //style={{ clipPath: "polygon(50% 0, 50% 100%, 50% 100%)" }}
            className='hero-text-scroll'
          >
              <div className='hero-subtitle'>
              <h1>With Your Comfort</h1>
              </div>
          </div>
          .
          
          <h2>
           - Discover our exclusive collection of furniture that combines style, comfort, and functionality to transform your living space.
          </h2>

          <div className='hero-button'>
            <p>Click here</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection