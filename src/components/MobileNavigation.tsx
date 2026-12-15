import { Bars3Icon } from "@heroicons/react/24/outline";

const MobileNavigation = () => {
  return (
    <nav className="flex justify-between items-center container py-2 bg-white">
      <div className="flex items-center gap-2">
        <div className="bg-primery size-8 rounded-sm flex items-center justify-center">
          🔰
        </div>
        <p className="text-primery font-black text-xl">وردنت</p>
      </div>

      <div className="size-8 flex items-center justify-center">
        <Bars3Icon />
      </div>
    </nav>
  );
};
export default MobileNavigation;
