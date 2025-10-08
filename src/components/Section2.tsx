import { easeInOut, motion } from "framer-motion";
import image from "../assets/IMG/Image4.jpeg";

export const Section2 = () => {
  return (
    <div className="h-fit w-[100%] bg-gray-100 flex flex-col lg:flex-row justify-between px-8 md:px-22 py-10 sm:py-20 ">
      <div className=" lg:w-[48%] flex flex-col justify-between space-y-20 sm:space-y-50">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: easeInOut }}
          className=" space-y-4 "
        >
          <button className="text-white text-sm font-semibold bg-blue-300 px-5 py-1.5 rounded-full ">
            Features
          </button>

          <h1 className="text-3xl sm:text-5xl">Discover our features</h1>

          <p className="text-xl">Features built to simplyfy your journey.</p>
        </motion.div>

        <div>
          <div className=" border-b border-gray-300 py-4 ">
            <h1 className="text-2xl font-semibold">Expert market knowledge</h1>
            <p>
              A real estate company with strong market expertise can offer
              valuable insights.
            </p>
          </div>

          <div className=" border-b border-gray-300 py-4 ">
            <h1 className="text-2xl font-semibold">Strong communication</h1>
          </div>
          <div className=" border-b border-gray-300 py-4 ">
            <h1 className="text-2xl font-semibold">Professionalism</h1>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: easeInOut }}
        className=" h-[50vh] lg:h-auto  lg:w-[50%] mt-10 lg:mt-0 "
      >
        <img
          src={image}
          alt="Appartment"
          className="h-[100%] w-[100%] rounded-2xl "
        />
      </motion.div>
    </div>
  );
};
