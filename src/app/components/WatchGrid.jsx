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
    <div className="watch-grid">
      {/* <Image src={NavyImage} alt="Picture of a mint appl watch" width={500} height={500} /> */}
      <WatchDisplay source={currentImg} identity="displayedImg" />

      <div className="watch-holder">
        <WatchDisplay source={NavyImage} click={() => handleSelect(1)} identity="navy" className="watch-swatch" />
        <WatchDisplay source={MintImage} click={() => handleSelect(2)} identity="mint" className="watch-swatch" />
        <WatchDisplay source={OceanImage} click={() => handleSelect(3)} identity="ocean" className="watch-swatch" />
      </div>
      {/* <Image src={ColIndicator} alt="Color swatcher" className="color-swatch" width={45} height="auto" /> */}
      <div className="color-swatch">
        <span onClick={() => handleSelect(1)} className={currentImg == NavyImage ? "isActive" : ""}></span>
        <span onClick={() => handleSelect(2)} className={currentImg == MintImage ? "isActive" : ""}></span>
        <span onClick={() => handleSelect(3)} className={currentImg == OceanImage ? "isActive" : ""}></span>
      </div>
    </div>
  );
};

export default WatchGrid;
