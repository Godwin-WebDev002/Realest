import { BiChevronUp } from "react-icons/bi";
import { PiArrowRightBold } from "react-icons/pi";
import { easeInOut, motion, useScroll, useTransform } from "framer-motion";

export const Section4 = () => {
  const data = [
    {
      question: "What services does your agency provide?",
      answer:
        "Our agency offers a whide range of services, including buying, selling, and renting residential and commercial properties.",
    },
    {
      question: "How do you determine the value of a property?",
      answer:
        "We use a combination of comparative market analysis, property condition assessment, and local market trends to determine the most accurate value for your property.",
    },
    {
      question: "What are the fees for your services?",
      answer:
        "Our fees and commissions vary depending on the type of service and the value of the property. Typically, real estate commissions range from 5% to 6% of the sale price.",
    },
    {
      question: "How long does it typically take to sell a property?",
      answer:
        "We use a combination of comparative market analysis, property condition assessment, and local market trends to determine the most accurate value for your property.",
    },
    {
      question: "What areas do you specialize in?",
      answer:
        "We use a combination of comparative market analysis, property condition assessment, and local market trends to determine the most accurate value for your property.",
    },
  ];

  const { scrollY } = useScroll();
  const marginBottom = useTransform(scrollY, [0, 4600], ["-80%", "0rem"]);

  return (
    <motion.div
      style={{ marginBottom }}
      className="h-fit flex flex-col sm:flex-row justify-between px-8 md:px-22 py-15 bg-white"
    >
      <div className="sm:w-[24%] space-y-5 mb-8 sm:mb-0 ">
        <h1 className=" w-fit bg-blue-300 text-white text-sm font-semibold px-3 py-1 rounded-full">
          FAQ
        </h1>

        <h1 className="text-4xl font-semibold">Your questions answered</h1>

        <p>Here are the most common questions.</p>

        <button className="h-fit w-38 text-white font-semibold bg-black py-1.5 rounded-lg flex justify-center items-center">
          Get in touch
          <PiArrowRightBold className="ml-2" />
        </button>
      </div>

      <div className="sm:w-[70%] ">
        {data.map((datas, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: easeInOut }}
            className="group bg-gray-100 w-[100%] h-fit px-4 py-6 rounded-xl mb-2"
          >
            <div className="flex justify-between">
              <h1 className="text-xl font-semibold">{datas.question}</h1>

              <div className="p-1 w-fit h-fit bg-gray-300 rounded-full">
                <BiChevronUp
                  size={23}
                  className="group-hover:rotate-180 duration-500 ease-in-out"
                />
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: easeInOut }}
              className="mt-3 hidden group-hover:flex  "
            >
              {datas.answer}
            </motion.p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
