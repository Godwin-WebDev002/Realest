import { motion } from "framer-motion";
import { PiArrowRightBold, PiBathtub } from "react-icons/pi";
import First from "../assets/IMG/Step.jpg";
import Second from "../assets/IMG/Image5.jpg";
import Third from "../assets/IMG/Image6.jpg";
import Forth from "../assets/IMG/Image8.jpeg";
import Fifth from "../assets/IMG/Image7.jpg";
import Sixth from "../assets/IMG/Image2.jpg";

import { BiBed } from "react-icons/bi";

export const Section1 = () => {
  const data = [
    {
      images: First,
      name: "Crestview estate",
      price: "270.000",
      bed: 4,
      bathtub: 2,
      size: "2,650 sq.ft",
    },
    {
      images: Second,
      name: "Sunset bluff",
      price: "22.500",
      bed: 2,
      bathtub: 2,
      size: "1,850 sq.ft",
    },
    {
      images: Third,
      name: "Silver birch",
      price: "12.000",
      bed: 4,
      bathtub: 4,
      size: "1,450 sq.ft",
    },
    {
      images: Forth,
      name: "Nova residence",
      price: "14.500",
      bed: 3,
      bathtub: 3,
      size: "1,550 sq.ft",
    },
    {
      images: Fifth,
      name: "Misty meadows",
      price: "125.000",
      bed: 3,
      bathtub: 3,
      size: "2,150 sq.ft",
    },
    {
      images: Sixth,
      name: "Rosewood manor",
      price: "320.000",
      bed: 3,
      bathtub: 3,
      size: "1,850 sq.ft",
    },
  ];

  return (
    <div className="h-fit w-[100%] px-8 md:px-25 pt-10 sm:pt-40 pb-20 ">
      <div className="flex justify-between items-end">
        <h1 className=" text-xl sm:text-5xl ">
          Find homes that perfectly <br /> match your lifestyle
        </h1>
        <button className="h-fit text-white text-xs sm:text-md font-semibold bg-black w-27 py-2 rounded-lg flex justify-center items-center">
          View all
          <PiArrowRightBold className="ml-2" />
        </button>
      </div>

      <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-5 mt-12">
        {data.map((datas, index) => (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            key={index}
            className=" group h-120 w-[100%] rounded-xl bg-gray-100 overflow-auto shadow"
          >
            <div className="w-[100%] h-[80%] rounded-b-xl overflow-hidden">
              <img
                src={datas.images}
                alt="just"
                className="w-[100%] h-[100%] group-hover:scale-105 duration-800 ease"
              />
            </div>

            <div className="w-fit px-5 flex flex-col justify-evenly h-[20%] group-hover:translate-x-2 duration-800 ease">
              <h1>{datas.name}</h1>
              <h1 className="font-bold">${datas.price}</h1>
              <div className="flex space-x-10">
                <div className="flex items-center gap-2">
                  <BiBed /> {datas.bed}
                </div>

                <div className="flex items-center gap-2">
                  <PiBathtub /> {datas.bathtub}
                </div>

                <div className="flex items-center gap-2">
                  <PiBathtub /> {datas.size}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
