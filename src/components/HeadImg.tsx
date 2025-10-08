import { motion, useScroll, useTransform } from "framer-motion";
import HeadII from "../assets/IMG/PicBGP.png";

export const HeadImg = () => {
  const { scrollY } = useScroll();
  const marginTop = useTransform(scrollY, [0, 350], ["-11vh", "-20%"]);

  return (
    <motion.div
      className="bg-gradient-to-b from-70% to-30% from-[#87b8d4] to-white  "
      style={{ marginTop }}
    >
      <motion.img
        src={HeadII}
        alt="House Image"
        className="w-screen"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8 }}
      />
    </motion.div>
  );
};
