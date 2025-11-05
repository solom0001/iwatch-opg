import Image from "next/image";

const WatchDisplay = ({ source, identity, click, className="" }) => {
  return (
    <div
      className={`group relative h-fit min-h-0 min-w-0 transition-transform before:absolute 
      before:bottom-[-9] before:z-[-1] before:h-2/3 before:w-full 
      before:rounded-2xl before:content-[''] 
      ${className}`}
      id={identity}
      onClick={click}
    >
      <Image
        src={source}
        alt="Picture of a apple watch"
        width={125}
        height={125}
        className="group-hover:translate-y-2 hover:scale-110
         cursor-pointer transition-transform duration-300 ease-in-out"
      />
    </div>
  );
};

export default WatchDisplay;
