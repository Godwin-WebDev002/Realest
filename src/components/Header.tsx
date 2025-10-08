import { easeInOut, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { BiX } from "react-icons/bi";
import { PiArrowRightBold } from "react-icons/pi";

export const Header = () => {
  const [pass, setPass] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const com1Top = document.getElementById("comp1")?.offsetTop || 0;

    const handleScroll = () => {
      if (window.scrollY > com1Top + 800) {
        setPass(true);
      } else {
        setPass(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className=" w-[100%] h-[88vh] sm:h-[100vh] bg-[#87b8d4] text-white flex justify-center items-center px-8 ">
      <nav
        className={` w-[100%] h-11 pb-1 flex justify-between items-end px-5 sm:px-10 fixed top-0 z-30 ${
          pass ? "text-black backdrop-blur-xs " : "text-white"
        } `}
      >
        <h1 className="text-3xl font-semibold">Realest</h1>

        <ul className=" hidden sm:flex space-x-10 font-semibold ">
          <li>Listings</li>
          <li>Blog</li>
          <li>About</li>
          <li>Contact</li>
        </ul>

        <button onClick={toggleMenu} className="sm:hidden p-1 rounded-lg ">
          <svg
            className="w-8 h-8 "
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16m-7 6h7"
            />
          </svg>
        </button>
      </nav>

      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: isMenuOpen ? "0%" : "100%" }}
        transition={{ duration: 0.5 }}
        className={` sm:hidden fixed h-screen right-0 top-0 w-55 backdrop-blur-lg z-30 flex flex-col items-start px-8 space-y-6 ${
          pass ? "text-black " : "text-white"
        }`}
      >
        <button
          onClick={toggleMenu}
          className="self-end mt-2 rounded-lg hover:ring-2 "
        >
          <BiX size={38} />
        </button>

        <ul className="flex flex-col space-y-6 text-xl">
          <li
            onClick={toggleMenu}
            className="hover:cursor-pointer hover:text-blue-400"
          >
            Listings
          </li>
          <li
            onClick={toggleMenu}
            className="hover:cursor-pointer hover:text-blue-400"
          >
            Blog
          </li>
          <li
            onClick={toggleMenu}
            className="hover:cursor-pointer hover:text-blue-400"
          >
            About
          </li>
          <li
            onClick={toggleMenu}
            className="hover:cursor-pointer hover:text-blue-400"
          >
            Contact
          </li>
        </ul>
      </motion.div>

      <main className=" flex flex-col justify-center items-center">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className=" text-4xl sm:text-6xl md:text-7xl text-center font-semibold"
        >
          Discover the perfect <br /> place to call home
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: easeInOut }}
          className="text-center mt-7 font-semibold"
        >
          Your trusted real estate agency for luxury homes, offering{" "}
          <br className="hidden sm:flex" />
          personalized service and exquisite properties.
        </motion.p>

        <motion.button
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-black font-semibold bg-white px-5 py-2 rounded-lg mt-5 flex items-center"
        >
          Explore more
          <PiArrowRightBold className="ml-2" />
        </motion.button>
      </main>
    </header>
  );
};
