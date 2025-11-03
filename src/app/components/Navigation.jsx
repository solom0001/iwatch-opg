import LinkButton from "./LinkButton";
// import WatchDisplay from "./WatchDisplay";
// import NavyImage from "../../../public/navy.png";
import Image from "next/image";
import ShoppingBag from "../../../public/shopping-bag.png";
import SearchImage from "../../../public/search.png";
import { DiApple } from "react-icons/di";

const Navigation = () => {
  return (
    <nav>
      <DiApple className="apple-icon" size={45} />
      <ul>
        <li>
          <LinkButton text="Mac" link="#0" styling="" />
        </li>
        <li>
          <LinkButton text="iPhone" link="#0" styling="" />
        </li>
        <li>
          <LinkButton text="iPad" link="#0" styling="" />
        </li>
        <li>
          <LinkButton text="iWatch" link="#0" styling="" />
        </li>
        <li>
          <LinkButton text="Support" link="#0" styling="" />
        </li>
      </ul>

      <div>
        <Image src={SearchImage} className="search" alt="Picture of a mint appl watch" width={25} height={25} />
        <Image src={ShoppingBag} alt="Picture of a mint appl watch" width={25} height={25} />
      </div>
    </nav>
  );
};

export default Navigation;
