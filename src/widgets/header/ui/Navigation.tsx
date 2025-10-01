import { useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { RxCross2 } from "react-icons/rx"; // for close icon

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <div className="md:hidden cursor-pointer" onClick={() => setIsOpen(true)}>
        <RxHamburgerMenu className="text-white text-2xl" />
      </div>

      <div
        className={`fixed top-0 right-0 h-full w-64 bg-[#1b1b1b] text-white p-6 z-50 transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end mb-6">
          <RxCross2
            className="text-2xl cursor-pointer"
            onClick={() => setIsOpen(false)}
          />
        </div>
        <ul className="flex flex-col gap-6">
          <li className="hover:text-[#A259FF] cursor-pointer font-semibold">
            Marketplace
          </li>
          <li className="hover:text-[#A259FF] cursor-pointer font-semibold">
            Rankings
          </li>
          <li className="hover:text-[#A259FF] cursor-pointer font-semibold">
            Connect a wallet
          </li>
        </ul>
      </div>

      <ul className="hidden md:flex text-white gap-10">
        <li className="hover:text-[#A259FF] cursor-pointer font-semibold">
          Marketplace
        </li>
        <li className="hover:text-[#A259FF] cursor-pointer font-semibold">
          Rankings
        </li>
        <li className="hover:text-[#A259FF] cursor-pointer font-semibold">
          Connect a wallet
        </li>
      </ul>
    </div>
  );
};
