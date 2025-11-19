
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import ClipPathTitle from '../ClipPathTitle'
import VideoPinSection from '../VideoPinSection'

const BenefitSection = () => {
    useGSAP(()=>{
        const revealTl = gsap.timeline({
            delay: 1,
            scrollTrigger:{
                trigger: ".benefit-section",
                start: "top 60%",
                end: "top top",
                scrub: 1.5,
                
            },
        });

        revealTl.to(".benefit-section .first-title", {
            duration: 1,
            opacity: 1,
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', 
            ease: "circ.out",
        }).to(".benefit-section .second-title", {
            duration: 1,
            opacity: 1,
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', 
            ease: "circ.out",
        }).to(".benefit-section .third-title", {
            duration: 1,
            opacity: 1,
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', 
            ease: "circ.out",
        }).to(".benefit-section .fourth-title", {
            duration: 1,
            opacity: 1,
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', 
            ease: "circ.out",
        })
        
    });



  return (
    <section className='benefit-section'>
        <div className="container mx-auto pt-20">
            <div className="col-center">
                <p>
                    Experience the perfect blend of comfort<br />and <br />style with our expertly crafted furniture, designed to elevate your living space and enhance your lifestyle.
                </p>

                <div className="mt-20 col-center">
                    <ClipPathTitle title={"Perfect comfort"}
                        color={"#faeade"} 
                        bg={"#c88e64"}
                        className={"first-title"}
                        borderColor={"#222123"}
                    />

                     <ClipPathTitle title={"100% guaranteed"}
                        color={"#222123"} 
                        bg={"#faeade"}
                        className={"second-title"}
                        borderColor={"#222123"}
                    />

                     <ClipPathTitle title={"Durable design"}
                        color={"#faeade"} 
                        bg={"#7f3b2d"}
                        className={"third-title"}
                        borderColor={"#222123"}
                    />

                     <ClipPathTitle title={"Affordable price"}
                        color={"#2e2b2f"} 
                        bg={"#fed775"}
                        className={"fourth-title"}
                        borderColor={"#222123"}
                    />
                </div>

                <div className="md:mt-0 mt-10">
                    <p>And much more...</p>
                </div>
            </div>
        </div>

        <div className="relative overlay-box">
         <VideoPinSection />
        </div>
    </section>
  )
}

export default BenefitSection