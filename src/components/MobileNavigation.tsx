import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import SideBar from "./SideBar";

const MobileNavigation = () => {
  const [isMenuActive, setIsMenuActive] = useState(false);
  return (
    <nav className="flex justify-between items-center container py-2 bg-white h-12 w-full fixed inset-0">
      <div className="flex items-center gap-2">
        <div className="bg-primery size-8 rounded-sm flex items-center justify-center">
          🔰
        </div>
        <p className="text-primery font-black text-xl">وردنت</p>
      </div>
      <div className="size-8 flex items-center justify-center">
        <Bars3Icon
          onClick={() => setIsMenuActive(true)}
          className={isMenuActive ? "hidden" : "block"}
        />
        <XMarkIcon
          onClick={() => setIsMenuActive(false)}
          className={isMenuActive ? "block" : "hidden"}
        />
      </div>
      {isMenuActive && <SideBar />}
    </nav>
  );
};
export default MobileNavigation;
