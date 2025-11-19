import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(SplitText, ScrollTrigger);

const OptionTitle = () => {
  useGSAP(() => {
    let firstSplit = null;
    let secondSplit = null;

    try {
      // create split instances (works with both SplitText.create and constructor)
      if (typeof SplitText.create === "function") {
        firstSplit = SplitText.create(".first-text-split h1", { type: "chars" });
        secondSplit = SplitText.create(".second-text-split h1", { type: "chars" });
      } else {
        firstSplit = new SplitText(".first-text-split h1", { type: "chars" });
        secondSplit = new SplitText(".second-text-split h1", { type: "chars" });
      }

      // animate if chars available, otherwise animate the whole element as fallback
      const firstTarget = (firstSplit && firstSplit.chars) ? firstSplit.chars : ".first-text-split h1";
      const secondTarget = (secondSplit && secondSplit.chars) ? secondSplit.chars : ".second-text-split h1";

      gsap.from(firstTarget, {
        yPercent: 200,
        stagger: 0.02,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: ".flavor-section",
          start: "top 30%",
        
        },
      });

      
      gsap.set(".flavor-text-scroll", {
        clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
      });

      // animate clipPath when the section scrolls into view
      gsap.to(".flavor-text-scroll", {
        duration: 1,
        ease: "power2.out",
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        scrollTrigger: {
          trigger: ".flavor-section",
          start: "top 10%",
          
        },
      });

      gsap.from(secondTarget, {
        yPercent: 200,
        stagger: 0.02,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: ".flavor-section",
          start: "top 1%",
          markers: false,
        },
      });
    } catch (err) {
      console.warn("SplitText animation skipped:", err);
    }

    // cleanup: revert DOM changes made by SplitText and kill related tweens
    return () => {
      try {
        firstSplit?.revert && firstSplit.revert();
        secondSplit?.revert && secondSplit.revert();
      } catch (e) {}
      gsap.killTweensOf(firstSplit?.chars || ".first-text-split h1");
      gsap.killTweensOf(secondSplit?.chars || ".second-text-split h1");
    };
  });

  return (
    <div className="general-title col-center h-full 2xl:gap-32 xl:gap-24 gap-16">
      <div className="overflow-hidden 2xl:py-0 py-3 first-text-split">
        <h1>“Choose what</h1>
      </div>
      <div
        style={{
          clipPath: "polygon(0 0, 0 0, 100%, 0% 100%)",
        }} 
        className="flavor-text-scroll"
      >
        <div className="bg-mid-brown pb-5 2xl:pt-0 pt-3 2xl:px-5 px-3">
          <h2 className="text-milk">you love.</h2>
        </div>
      </div>

      <div className="overflow-hidden 2xl:py-0 py-3 second-text-split">
        <h1>Live in comfort.”</h1>
      </div>
    </div>
  );
};

export default OptionTitle;