"use client";

import { homeCategories, videos } from "@/lib/homepage-data";
import { useState, useRef } from "react";
import VideoCard from "./videocard";
// import { videos } from "@/lib/cardvideo-data";

type HomePageProps = {
  collapsed: boolean;
};

const HomePage = ({ collapsed }: HomePageProps) => {
  const [active, setActive] = useState("All");

  const handleCategoryClick = (
    category: string,
    e: React.MouseEvent<HTMLButtonElement>,
  ) => {
    setActive(category);
    e.currentTarget.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest",
    });
  };

  const categoryRef = useRef<HTMLDivElement>(null);
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    categoryRef.current!.scrollLeft += e.deltaY;
  };

  if (collapsed) {
    return (
      <div className="flex flex-col flex-1 overflow-x-hidden mt-16 md:ml-[80px]">
        <div
          className="flex shrink-0 z-10 gap-3 fixed md:left-[80px] md:right-2 overflow-x-auto scrollbar-hide scroll-padding"
          ref={categoryRef}
          onWheel={handleWheel}
        >
          {homeCategories.map((categories) => (
            <button
              key={categories}
              onClick={(e) => handleCategoryClick(categories, e)}
              className={`flex items-center justify-center w-auto h-[30px] p-3 rounded-md whitespace-nowrap hover:cursor-pointer md:text-[15px] ${active === categories ? "bg-black text-white" : "bg-[#ededed]"}`}
            >
              {categories}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8 px-4 pt-16 pb-8">
          {videos.map((video) => (
            <VideoCard key={video.id} {...video} />
          ))}
        </div>
      </div>
    );
  } else {
    return (
      <div className="flex flex-col flex-1 overflow-x-hidden mt-16 md:ml-[250px] ">
        <div
          className="flex shrink-0 z-10 gap-3 fixed md:left-[250px] md:right-2 overflow-x-auto scrollbar-hide scroll-padding"
          ref={categoryRef}
          onWheel={handleWheel}
        >
          {homeCategories.map((categories) => (
            <button
              key={categories}
              onClick={(e) => handleCategoryClick(categories, e)}
              className={`flex items-center justify-center w-auto h-[30px] p-3 rounded-md whitespace-nowrap hover:cursor-pointer md:text-[15px] ${
                active === categories ? "bg-black text-white" : "bg-[#EDEDED]"
              }`}
            >
              {categories}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8 px-4 pt-16 pb-8">
          {videos.map((video) => (
            <VideoCard key={video.id} {...video} />
          ))}
        </div>
      </div>
    );
  }
};

export default HomePage;
