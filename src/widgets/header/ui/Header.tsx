import logo from "../../../shared/assets/logo.svg";
import { Navigation } from "./Navigation";
import { PiSignInBold } from "react-icons/pi";

export const Header = () => {
  return (
    <div className="bg-[#2B2B2B] w-full h-[100px] border flex items-center ">
      <div className="container flex justify-between items-center">
        <img src={logo} alt="" />

        <Navigation />

        <div className="w-30 flex items-center justify-center gap-2 bg-[#A259FF] text-white h-14 rounded-[24px]">
          <PiSignInBold />
        </div>
      </div>
    </div>
  );
};
