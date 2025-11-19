import { useGSAP } from "@gsap/react";
import { useNavigate } from "react-router-dom";
import { flavorlists } from "./constants";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const getGradientFor = (key) => {
  const map = {
    vanilla: "linear-gradient(180deg,#f8ecd6 0%,#f2d9b0 100%)",
    chocolate: "linear-gradient(180deg,#4b2b1a 0%,#8b5a3c 100%)",
    strawberry: "linear-gradient(180deg,#ffd5dd 0%,#ff8fa6 100%)",
    mint: "linear-gradient(180deg,#dff7f0 0%,#86e6c9 100%)",
    coffee: "linear-gradient(180deg,#2f1b12 0%,#6b4a39 100%)",
    default: null,
  };

  if (!key) return map.default || "linear-gradient(180deg,#111111 0%,#333333 100%)";
  const lower = key.toLowerCase();
  if (map[lower]) return map[lower];

  let hash = 0;
  for (let i = 0; i < lower.length; i++) hash = lower.charCodeAt(i) + ((hash << 5) - hash);
  const h1 = Math.abs(hash) % 360;
  const h2 = (h1 + 40) % 360;
  return `linear-gradient(180deg, hsl(${h1} 60% 85%) 0%, hsl(${h2} 55% 60%) 100%)`;
};

const OptionSlider = () => {
  const sliderRef = useRef();
  const navigate = useNavigate();

  useGSAP(() => {
    if (!sliderRef.current) return;
    const sliderEl = sliderRef.current;
    const scrollAmount = sliderEl.scrollWidth - window.innerWidth;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "2% top",
        end: `+=${scrollAmount + 1500}px`,
        scrub: true,
        pin: true,
      },
    });
    tl.to(".flavor-section", {
      x: `-${scrollAmount + 1500}px`,
      ease: "power1.inOut",
    });

    const slides = Array.from(sliderEl.querySelectorAll(".flavors > div"));
    if (slides[0]) {
      const firstColor = slides[0].getAttribute("data-color") || slides[0].dataset.color || "";
      gsap.set("body", { background: getGradientFor(firstColor) });
    }

    slides.forEach((slide, i) => {
      const colorKey = slide.getAttribute("data-color") || slide.dataset.color || flavorlists[i]?.color;
      const gradient = getGradientFor(colorKey);

      ScrollTrigger.create({
        trigger: slide,
        start: "center center",
        end: "center center",
        onEnter: () => {
          gsap.to("body", { background: gradient, duration: 0.6, ease: "power1.inOut" });
        },
        onEnterBack: () => {
          gsap.to("body", { background: gradient, duration: 0.6, ease: "power1.inOut" });
        },
      });
    });

    const titleTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top top",
        end: "bottom 80%",
        scrub: true,
      },
    });
    titleTl
      .to(".first-text-split", { xPercent: -30, ease: "power1.inOut" })
      .to(".flavor-text-scroll", { xPercent: -22, ease: "power1.inOut" }, "<")
      .to(".second-text-split", { xPercent: -10, ease: "power1.inOut" }, "<");
  });

  const handleImageClick = (e) => {
    const imgElement = e.currentTarget;
    const rect = imgElement.getBoundingClientRect();

    // Animate image before navigation
    gsap.to(imgElement, {
      x: window.innerWidth / 2 - (rect.left + rect.width / 2),
      y: window.innerHeight / 2 - (rect.top + rect.height / 2),
      scale: 1.2,
      opacity: 0.5,
      duration: 0.6,
      ease: "power2.inOut",
      onComplete: () => {
        navigate("/category");
      },
    });

    // Fade in overlay effect
    gsap.to("body", {
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      duration: 0.6,
      ease: "power2.inOut",
    });
  };

  return (
    <div ref={sliderRef} className="slider-wrapper">
      <div className="flavors flex">
        {flavorlists.map((flavor) => (
          <div
            key={flavor.name}
            className="relative z-30 lg:w-[50vw] w-96 lg:h-[70vh] md:w-[90vw] md:h-[50vh] h-80 flex-none"
            data-color={flavor.color}
          >
            <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
              <img
                src={encodeURI(`/images/${flavor.color}-bg.png`)}
                alt={flavor.name}
                draggable={false}
                style={{ cursor: "pointer" }}
                onClick={handleImageClick}
                className="w-full h-auto object-contain transform transition-transform duration-500 ease-in origin-center hover:scale-105"
                onError={(e) => {
                  console.warn("Image failed to load:", e.currentTarget.src);
                  e.currentTarget.style.opacity = "0.5";
                }}
              />
            </div>
            
            <h1>{flavor.name}</h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OptionSlider;