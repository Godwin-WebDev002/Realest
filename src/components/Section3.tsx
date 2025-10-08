import { easeInOut, motion } from "framer-motion";
import { PiArrowRightBold } from "react-icons/pi";
import image from "../assets/IMG/Stepss.jpg";
import images from "../assets/IMG/Image9.jpg";
import images1 from "../assets/IMG/Image10.jpg";
import images2 from "../assets/IMG/Image1.jpeg";

export const Section3 = () => {
  const data = [
    {
      image: images,
      header: "Market trends",
      date: "April 9, 2025",
    },
    {
      image: images1,
      header: "Housing inventory",
      date: "March 10, 2025",
    },
    {
      image: images2,
      header: "The right property",
      date: "April 10, 2024",
    },
  ];

  return (
    <div className="h-fit px-8 md:px-22 py-15 flex flex-col justify-between space-y-12 ">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: easeInOut }}
        className="flex justify-between items-end"
      >
        <h1 className="text-xl sm:text-5xl ">
          Explore our latest blogs for <br /> real estate insights
        </h1>
        <button className="h-fit text-white text-xs sm:text-md font-semibold bg-black w-27 sm:px-5 py-2 rounded-lg flex justify-center items-center">
          View all
          <PiArrowRightBold className="ml-2" />
        </button>
      </motion.div>

      <div className="w-[100%] h-120 bg-gray-200 flex flex-col sm:flex-row justify-between rounded-2xl overflow-auto shadow ">
        <div className="sm:w-[49%] h-[50%] sm:h-[100%]">
          <img src={image} alt="" className="w-[100%] h-[100%]" />
        </div>

        <div className="sm:w-[49%] h-[50%] sm:h-[100%] py-5 px-5 sm:px-0 sm:pr-18 flex flex-col justify-between">
          <div className="space-y-2">
            <p className="px-3 py-0.5 bg-black text-white font-semibold rounded-full w-fit">
              7 min read
            </p>

            <h1 className="text-3xl font--semibold">High-end properties</h1>

            <p className="text-lx leading-5">
              Luxury homebuyers and sellers are navigating changing market
              conditions
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <img src={image} alt="" className="size-8 rounded-full" />
            <div>
              <h1 className="text-sm font-semibold">Dylan Carter</h1>
              <p className="text-xs">Senior Housing Economist</p>
            </div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: easeInOut }}
        className="grid xl:grid-cols-3 md:grid-cols-2 gap-5"
      >
        {data.map((datas, index) => (
          <div
            key={index}
            className=" group hover:bg-gray-100 hover:shadow duration-800 ease-in-out h-85 w-[100%] rounded-2xl overflow-auto"
          >
            <div className="w-[100%] h-[78%] rounded-2xl overflow-hidden">
              <img
                src={datas.image}
                alt=""
                className="w-[100%] h-[100%] group-hover:scale-105 duration-800 ease"
              />
            </div>

            <div className=" w-fit h-[22%] flex flex-col justify-center group-hover:translate-x-3 duration-800 ease ">
              <h1 className="font-semibold">{datas.header}</h1>
              <p className="text-xs">{datas.date}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
