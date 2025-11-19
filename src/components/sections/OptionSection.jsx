import OptionSlider from "../OptionSlider";
import OptionTitle from "../OptionTitle";


const OptionSection = () => {
  return (
    <section className="flavor-section">
        <div className="h-full flex lg:flex-row flex-col items-center relative">
        <div className="lg:w-[57%] flex-none h-80 lg:h-full md:mt-20 xl:mt-0">
            <OptionTitle />
        </div>
        <div className="h-full ">
          <OptionSlider />
        </div>
        </div>
    </section>
  )
};

export default OptionSection