import LinkButton from "./LinkButton";
// import WatchDisplay from "./WatchDisplay";
// import NavyImage from "../../../public/navy.png";
import Image from "next/image";
import ShoppingBag from "../../../public/shopping-bag.png";
import SearchImage from "../../../public/search.png";
import { DiApple } from "react-icons/di";
import { AiOutlineSearch } from "react-icons/ai";
import { LuShoppingBag } from "react-icons/lu";

const Navigation = () => {
  return (
    <nav className="col-span-3 flex flex-nowrap items-start justify-between [&>div>*]:px-2">
      <DiApple
        className="apple-icon cursor-pointer transition-transform duration-200 ease-in-out hover:scale-105"
        size={45}
      />
      <ul className="flex list-none flex-nowrap min-w-[50%] justify-between">
        <li>
          <LinkButton text="Mac" link="#0" styling="p-4 py-2 rounded-4xl" />
        </li>
        <li>
          <LinkButton text="iPhone" link="#0" styling="p-4 py-2 rounded-4xl" />
        </li>
        <li>
          <LinkButton text="iPad" link="#0" styling="p-4 py-2 rounded-4xl" />
        </li>
        <li>
          <LinkButton text="iWatch" link="#0" styling="p-4 py-2 rounded-4xl" />
        </li>
        <li>
          <LinkButton text="Support" link="#0" styling="p-4 py-2 rounded-4xl" />
        </li>
      </ul>

      <div className="flex flex-nowrap justify-between">
        <AiOutlineSearch
          size={40}
          className="transform duration-200 ease-in-out hover:scale-105 hover:cursor-pointer"
        />
        <LuShoppingBag
          size={40}
          className="transform duration-200 ease-in-out hover:scale-105 hover:cursor-pointer"
        />
      </div>
    </nav>
  );
};

export default Navigation;
