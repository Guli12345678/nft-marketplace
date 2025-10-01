import doggy from "../../../shared/assets/doggy.png";
import catty from "../../../shared/assets/cat_with_headphones.png";
import bear from "../../../shared/assets/bear.png";
import mushroom from "../../../shared/assets/mushroom.png";
import mushroom2 from "../../../shared/assets/mushroom2.png";
import robot from "../../../shared/assets/robot.png";
import robot2 from "../../../shared/assets/robot2.png";

export const TrendingCollection = () => {
  return (
    <div className="container mt-[180px] text-white flex flex-col justify-center">
      <div className="flex flex-col justify-center items-center">
        <h2 className="text-[38px] font-semibold">Trending Collection</h2>
        <h3 className="text-[22px]">
          Checkout our weekly updated trending collection.
        </h3>
      </div>

      <div className=" mt-10  flex  gap-[30px]  flex-wrap justify-center ">
        <div className="flex flex-col gap-3 ">
          <img
            className="rounded-[20px] object-cover w-[330px] h-[330px]"
            src={doggy}
            alt=""
          />
          <div className="flex gap-4">
            <img
              className="rounded-[20px] object-cover w-[100px] h-[100px]"
              src={catty}
              alt=""
            />
            <img
              className="rounded-[20px] object-cover w-[100px] h-[100px]"
              src={bear}
              alt=""
            />
            <button className="rounded-[20px] w-[100px] h-[100px] bg-[#A259FF] font-bold text-[22px]">
              1025+
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-3 ">
          <img
            className="rounded-[20px] object-cover w-[330px] h-[330px]"
            src={mushroom}
            alt=""
          />
          <div className="flex gap-4">
            <img
              className="rounded-[20px] object-cover w-[100px] h-[100px]"
              src={mushroom2}
              alt=""
            />
            <img
              className="rounded-[20px] object-cover w-[100px] h-[100px]"
              src={mushroom}
              alt=""
            />
            <button className="rounded-[20px] object-cover w-[100px] h-[100px] bg-[#A259FF] font-bold text-[22px]">
              1025+
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-3 ">
          <img
            className="rounded-[20px] object-cover w-[330px] h-[330px]"
            src={robot2}
            alt=""
          />
          <div className="flex gap-4">
            <img
              className="rounded-[20px] object-cover w-[100px] h-[100px]"
              src={robot}
              alt=""
            />
            <img
              className="rounded-[20px] object-cover w-[100px] h-[100px]"
              src={robot2}
              alt=""
            />
            <button className="rounded-[20px] object-cover w-[100px] h-[100px] bg-[#A259FF] font-bold text-[22px]">
              1025+
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
