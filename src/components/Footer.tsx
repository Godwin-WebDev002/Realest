import { BsDot } from "react-icons/bs";
import image from "../assets/IMG/PicBGRM.png";

export const Footer = () => {
  return (
    <div className="h-fit w-[100%] bg-[#87b8d4] text-white px-8 md:px-22 pt-10 ">
      <div>
        <div className="flex flex-col sm:flex-row justify-between ">
          <div className="pr-5">
            <h1 className="text-2xl font-semibold">Realest</h1>
            <p className="font-semibold">
              Built and crafted for real estate agencies ready{" "}
              <br className="hidden sm:flex" /> to elevate their online
              presence.
            </p>
          </div>

          <div className="flex space-x-5 sm:space-x-20 mt-8 sm:mt-0">
            <div className="space-y-2">
              <h1 className="text-xl font-semibold">Main pages</h1>
              <p className="font-semibold">Home</p>
              <p className="font-semibold">Listings</p>
              <p className="font-semibold">Blog</p>
              <p className="font-semibold">About</p>
              <p className="font-semibold">Contact</p>
            </div>
            <div className="space-y-2">
              <h1 className="text-xl font-semibold">Other pages</h1>
              <p className="font-semibold">Listing</p>
              <p className="font-semibold">Blog</p>
              <p className="font-semibold">Agent</p>
              <p className="font-semibold">Privacy policy</p>
              <p className="font-semibold">404</p>
            </div>
            <div className="space-y-2">
              <h1 className="text-xl font-semibold">Follow US</h1>
              <p className="font-semibold">LinkedIn</p>
              <p className="font-semibold">Youtube</p>
              <p className="font-semibold">X</p>
              <p className="font-semibold">Facebook</p>
              <p className="font-semibold">Tiktok</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between mt-18">
          <h1 className="font-semibold sm:flex items-center">
            Copyright @ All rights reserved <br className="sm:hidden" />{" "}
            <BsDot className="hidden sm:flex" /> Privacy policy
          </h1>
          <h1 className="font-semibold">Built by Godwin Oses</h1>
        </div>
      </div>

      <img src={image} alt="" className="w-[100%] mt-[-1.2vh]" />
    </div>
  );
};
