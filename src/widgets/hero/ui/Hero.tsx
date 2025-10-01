import { IoRocketOutline } from "react-icons/io5";
import sky from "../../../shared/assets/sky.png";
import avatar from "../../../shared/assets/avatar.svg";

export const Hero = () => {
  return (
    <div>
      <div className="container gap-[100px] text-white flex flex-col mt-30 lg:flex-row items-center justify-center lg:w-full">
        <div className="flex flex-col items-start">
          <h2 className="font-semibold leading-[110%] mb-5 text-[40px] sm:text-[50px] md:text-[60px] lg:text-[67px] max-w-[470px]">
            Discover Digital art & Collect NFTs
          </h2>
          <p className="text-[18px] sm:text-[20px] md:text-[22px] leading-7 max-w-[430px]">
            NFT marketplace UI created with Anima For Figma. Collect, buy and
            sell art from more than 20k NFT artists.
          </p>
          <div className="w-[224px] flex items-center justify-center gap-4 mt-6 bg-[#A259FF] text-white h-14 rounded-[24px]">
            <IoRocketOutline /> Get Started
          </div>

          <div className="mt-10 flex flex-wrap gap-6">
            <div className="w-[150px]">
              <b className="text-[26px]">240k+</b>
              <h4 className="text-[22px]">Total Sale</h4>
            </div>
            <div className="w-[150px]">
              <b className="text-[26px]">100k+</b>
              <h4 className="text-[22px]">Auctions</h4>
            </div>
            <div className="w-[150px]">
              <b className="text-[26px]">240k+</b>
              <h4 className="text-[22px]">Artists</h4>
            </div>
          </div>
        </div>
        <div className="rounded-[20px] w-full max-w-[510px] bg-[#3B3B3B] mt-10 lg:mt-0">
          <img
            className="h-[300px] sm:h-[350px] md:h-[400px] rounded-t-[20px] w-full object-cover"
            src={sky}
            alt=""
          />
          <div className="ml-7 flex flex-col gap-2 mb-5">
            <h3 className="mt-[22px] font-bold text-[22px]">Space Walking</h3>
            <div className="flex gap-2">
              <img width={24} height={24} src={avatar} alt="" />
              <h5 className="text-[14px]">Animakid</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
