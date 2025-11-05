"use client";
import WatchDisplay from "./WatchDisplay";
import { useState } from "react";
import Image from "next/image";
// import ColIndicator from "../../../public/color-Indicator.png";
import NavyImage from "../../../public/navyWatch.png";
import OceanImage from "../../../public/ocean.png";
import MintImage from "../../../public/mint.png";

const WatchGrid = () => {
  const [currentImg, setCurrentImg] = useState(NavyImage);

  // const images =[NavyImage,OceanImage,MintImage];

  const handleSelect = (id) => {
    if (id === 1) {
      setCurrentImg(NavyImage);
    } else if (id === 2) {
      setCurrentImg(MintImage);
    } else if (id === 3) {
      setCurrentImg(OceanImage);
    }
  };

  return (
    <div className="col-span-2 col-start-2 row-span-full grid grid-cols-[1fr_0.3fr] grid-rows-subgrid gap-0">
      {/* <Image src={NavyImage} alt="Picture of a mint appl watch" width={500} height={500} /> */}
      <WatchDisplay
        source={currentImg}
        // identity="displayedImg"
        className="[&>img]:!group-hover:translate-y-0 [&>img]:!group-hover:scale-100 col-start-1 row-start-1 w-full [&>img]:h-full [&>img]:w-full [&>img]:object-cover"
      />

      <div className="col-start-1 row-start-3 flex flex-nowrap justify-between gap-2.5">
        <WatchDisplay
          source={NavyImage}
          click={() => handleSelect(1)}
          className="before:bg-dark"
        />
        <WatchDisplay
          source={MintImage}
          click={() => handleSelect(2)}
          className="before:bg-teal"
        />
        <WatchDisplay
          source={OceanImage}
          click={() => handleSelect(3)}
          className="before:bg-ocean"
        />
      </div>
      {/* <Image src={ColIndicator} alt="Color swatcher" className="color-swatch" width={45} height="auto" /> */}
      <div className="col-start-2 row-start-1 ml-auto flex min-h-[150px] flex-col justify-between self-center duration-300 ease-in-out [&>*]:aspect-square [&>*]:w-[25px] [&>*]:cursor-pointer [&>*]:rounded-full [&>*]:transition-transform [&>*:hover]:scale-105">
        <span
          onClick={() => handleSelect(1)}
          className={`bg-dark ${currentImg === NavyImage ? "isActive" : ""}`}
        ></span>
        <span
          onClick={() => handleSelect(2)}
          className={`bg-teal ${currentImg === MintImage ? "isActive" : ""}`}
        ></span>
        <span
          onClick={() => handleSelect(3)}
          className={`bg-ocean ${currentImg === OceanImage ? "isActive" : ""}`}
        ></span>
      </div>
    </div>
  );
};

export default WatchGrid;
