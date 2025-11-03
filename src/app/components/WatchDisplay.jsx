import Image from "next/image";

const WatchDisplay = ({ source, identity, click }) => {
  return (
    <div className="watch-wrapper" id={identity} onClick={click}>
      <Image src={source} alt="Picture of a mint appl watch" width={125} height={125} />
    </div>
  );
};

export default WatchDisplay;
