import { IoRocketOutline } from "react-icons/io5";
import avatar from "../../../shared/assets/avatar.svg";
import ugly from "../../../shared/assets/ugly.png";
import old from "../../../shared/assets/old_man.png";
import smile from "../../../shared/assets/smile.png";
import color from "../../../shared/assets/color.png";
import human_robot from "../../../shared/assets/human_robot.png";
import girl from "../../../shared/assets/girl.png";
import angry from "../../../shared/assets/angry.png";
import weird from "../../../shared/assets/weird.png";
import fox from "../../../shared/assets/fox.png";
import hindu from "../../../shared/assets/hindu.png";
import chinese from "../../../shared/assets/chinese.png";
export const Creators = () => {
  return (
    <div className="container mt-20 flex  justify-center">
      <div className="flex flex-col  text-white lg:p-5 ">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-[38px] text-right font-semibold">Top creators</h2>
          <div className="flex items-center justify-center lg:gap-90 gap-20">
            <p className="mt-5 lg:text-[22px] text-[18px]">
              Checkout Top Rated Creators on the NFT Marketplace
            </p>
            <button className="bg-[#A259FF] mt-10 lg:px-12 px-7 py-5 flex border border-transparent hover:border-[#A259FF] text-white hover:bg-transparent rounded-[20px]  items-center gap-3">
              <IoRocketOutline className="" />
              <span className="">View Rankings</span>
            </button>
          </div>
        </div>
        <div className="lg:flex gap-10 container lg:flex-wrap grid md:grid-cols-2  sm:grid-cols-1 ">
          <div className="bg-[#3B3B3B] lg:w-[240px] lg:h-[260px] h-[120px]  gap-10 flex lg:flex-col items-center rounded-[20px] mt-10 justify-center">
            <div>
              <img
                className="lg:w-[120px] lg:h-[120px] w-[100px] h-[100px] rounded-full"
                src={avatar}
                alt=""
              />
            </div>
            <div className="text-center lg:mt-0 mt-3 mb-5">
              <h4>Keepitreal</h4>
              <div className="flex gap-2">
                <span className="text-[#858584] text-[16px]">Total Sales:</span>{" "}
                <h3>34.53 ETH</h3>
              </div>
            </div>
          </div>
          <div className="bg-[#3B3B3B] lg:w-[240px] lg:h-[260px] h-[120px]  gap-10 flex lg:flex-col items-center rounded-[20px] mt-10 justify-center">
            <div>
              <img
                className="lg:w-[120px] lg:h-[120px] w-[100px] h-[100px] rounded-full"
                src={old}
                alt=""
              />
            </div>
            <div className="text-center lg:mt-0 mt-3 mb-5">
              <h4>Keepitreal</h4>
              <div className="flex gap-2">
                <span className="text-[#858584] text-[16px]">Total Sales:</span>{" "}
                <h3>34.53 ETH</h3>
              </div>
            </div>
          </div>
          <div className="bg-[#3B3B3B] lg:w-[240px] lg:h-[260px] h-[120px]  gap-10 flex lg:flex-col items-center rounded-[20px] mt-10 justify-center">
            <div>
              <img
                className="lg:w-[120px] lg:h-[120px] w-[100px] h-[100px] rounded-full"
                src={girl}
                alt=""
              />
            </div>
            <div className="text-center lg:mt-0 mt-3 mb-5">
              <h4>Keepitreal</h4>
              <div className="flex gap-2">
                <span className="text-[#858584] text-[16px]">Total Sales:</span>{" "}
                <h3>34.53 ETH</h3>
              </div>
            </div>
          </div>
          <div className="bg-[#3B3B3B] lg:w-[240px] lg:h-[260px] h-[120px]  gap-10 flex lg:flex-col items-center rounded-[20px] mt-10 justify-center">
            <div>
              <img
                className="lg:w-[120px] lg:h-[120px] w-[100px] h-[100px] rounded-full"
                src={angry}
                alt=""
              />
            </div>
            <div className="text-center lg:mt-0 mt-3 mb-5">
              <h4>Keepitreal</h4>
              <div className="flex gap-2">
                <span className="text-[#858584] text-[16px]">Total Sales:</span>{" "}
                <h3>34.53 ETH</h3>
              </div>
            </div>
          </div>
          <div className="bg-[#3B3B3B] lg:w-[240px] lg:h-[260px] h-[120px]  gap-10 flex lg:flex-col items-center rounded-[20px]  justify-center">
            <div>
              <img
                className="lg:w-[120px] lg:h-[120px] w-[100px] h-[100px] rounded-full"
                src={weird}
                alt=""
              />
            </div>
            <div className="text-center lg:mt-0 mt-3 mb-5">
              <h4>Keepitreal</h4>
              <div className="flex gap-2">
                <span className="text-[#858584] text-[16px]">Total Sales:</span>{" "}
                <h3>34.53 ETH</h3>
              </div>
            </div>
          </div>
          <div className="bg-[#3B3B3B] lg:w-[240px] lg:h-[260px] h-[120px]  gap-10 flex lg:flex-col items-center rounded-[20px]  justify-center">
            <div>
              <img
                className="lg:w-[120px] lg:h-[120px] w-[100px] h-[100px] rounded-full"
                src={fox}
                alt=""
              />
            </div>
            <div className="text-center lg:mt-0 mt-3 mb-5">
              <h4>Keepitreal</h4>
              <div className="flex gap-2">
                <span className="text-[#858584] text-[16px]">Total Sales:</span>{" "}
                <h3>34.53 ETH</h3>
              </div>
            </div>
          </div>
          <div className="bg-[#3B3B3B] lg:w-[240px] lg:h-[260px] h-[120px]  gap-10 flex lg:flex-col items-center rounded-[20px] justify-center">
            <div>
              <img
                className="lg:w-[120px] lg:h-[120px] w-[100px] h-[100px] rounded-full"
                src={hindu}
                alt=""
              />
            </div>
            <div className="text-center lg:mt-0 mt-3 mb-5">
              <h4>Keepitreal</h4>
              <div className="flex gap-2">
                <span className="text-[#858584] text-[16px]">Total Sales:</span>{" "}
                <h3>34.53 ETH</h3>
              </div>
            </div>
          </div>
          <div className="bg-[#3B3B3B] lg:w-[240px] lg:h-[260px] h-[120px]  gap-10 flex lg:flex-col items-center rounded-[20px] justify-center">
            <div>
              <img
                className="lg:w-[120px] lg:h-[120px] w-[100px] h-[100px] rounded-full"
                src={ugly}
                alt=""
              />
            </div>
            <div className="text-center lg:mt-0 mt-3 mb-5">
              <h4>Keepitreal</h4>
              <div className="flex gap-2">
                <span className="text-[#858584] text-[16px]">Total Sales:</span>{" "}
                <h3>34.53 ETH</h3>
              </div>
            </div>
          </div>
          <div className="bg-[#3B3B3B] lg:w-[240px] lg:h-[260px] h-[120px]  gap-10 flex lg:flex-col items-center rounded-[20px] justify-center">
            <div>
              <img
                className="lg:w-[120px] lg:h-[120px] w-[100px] h-[100px] rounded-full"
                src={smile}
                alt=""
              />
            </div>
            <div className="text-center lg:mt-0 mt-3 mb-5">
              <h4>Keepitreal</h4>
              <div className="flex gap-2">
                <span className="text-[#858584] text-[16px]">Total Sales:</span>{" "}
                <h3>34.53 ETH</h3>
              </div>
            </div>
          </div>
          <div className="bg-[#3B3B3B] lg:w-[240px] lg:h-[260px] h-[120px]  gap-10 flex lg:flex-col items-center rounded-[20px] justify-center">
            <div>
              <img
                className="lg:w-[120px] lg:h-[120px] w-[100px] h-[100px] rounded-full"
                src={human_robot}
                alt=""
              />
            </div>
            <div className="text-center lg:mt-0 mt-3 mb-5">
              <h4>Keepitreal</h4>
              <div className="flex gap-2">
                <span className="text-[#858584] text-[16px]">Total Sales:</span>{" "}
                <h3>34.53 ETH</h3>
              </div>
            </div>
          </div>
          <div className="bg-[#3B3B3B] lg:w-[240px] lg:h-[260px] h-[120px]  gap-10 flex lg:flex-col items-center rounded-[20px] justify-center">
            <div>
              <img
                className="lg:w-[120px] lg:h-[120px] w-[100px] h-[100px] rounded-full"
                src={color}
                alt=""
              />
            </div>
            <div className="text-center lg:mt-0 mt-3 mb-5">
              <h4>Keepitreal</h4>
              <div className="flex gap-2">
                <span className="text-[#858584] text-[16px]">Total Sales:</span>{" "}
                <h3>34.53 ETH</h3>
              </div>
            </div>
          </div>
          <div className="bg-[#3B3B3B] lg:w-[240px] lg:h-[260px] h-[120px]  gap-10 flex lg:flex-col items-center rounded-[20px]  justify-center">
            <div>
              <img
                className="lg:w-[120px] lg:h-[120px] w-[100px] h-[100px] rounded-full"
                src={chinese}
                alt=""
              />
            </div>
            <div className="text-center lg:mt-0 mt-3 mb-5">
              <h4>Keepitreal</h4>
              <div className="flex gap-2">
                <span className="text-[#858584] text-[16px]">Total Sales:</span>{" "}
                <h3>34.53 ETH</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
