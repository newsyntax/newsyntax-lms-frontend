import {
  ArrowLeftIcon,
  MagnifyingGlassIcon,
  SunIcon,
  MoonIcon,
} from "@heroicons/react/24/outline";
import { useState } from "react";

const SideBar = () => {
  const [themeMode, setThemeMode] = useState("light");
  return (
    <aside
      className={`w-full overflow-scroll h-screen pb-20  bg-primery-bg-color fixed  left-0 right-0 bottom-0 top-12 `}>
      <div className="container">
        <div className="flex flex-col gap-8 mt-8">
          <div className="flex justify-between items-center bg-white rounded-lg p-3">
            <MagnifyingGlassIcon className="size-6 text-primery-shade-1" />
            <input
              type="text"
              placeholder="چه میخواهید یاد بگیرید؟"
              className="outline-none text-primery placeholder:text-primery-shade-1"
            />
            <div className="bg-primery rounded-sm size-10 flex justify-center items-center">
              <ArrowLeftIcon className="size-5 text-white" />
            </div>
          </div>
          <ul className="flex flex-col gap-4">
            <a
              className="flex items-center gap-2 text-xl text-primery"
              href="#">
              <span>کاوش دوره‌‌ها</span>
              <ArrowLeftIcon className="size-6 text-primery" />
            </a>
            <a
              className="flex items-center gap-2 text-xl text-primery"
              href="#">
              <span>مسیر های یادگیری</span>
              <ArrowLeftIcon className="size-6 text-primery" />
            </a>
            <a
              className="flex items-center gap-2 text-xl text-primery"
              href="#">
              <span>منابع</span>
              <ArrowLeftIcon className="size-6 text-primery" />
            </a>
            <a
              className="flex items-center gap-2 text-xl text-primery"
              href="#">
              <span>ویژه تیم‌ها</span>
              <ArrowLeftIcon className="size-6 text-primery" />
            </a>
          </ul>
          <div className="flex flex-col gap-1">
            <span className="text-primery-shade-1 text-sm">
              کاوش بر اساس دسته بندی
            </span>
            <a
              href="#"
              className="flex items-center gap-2 text-lg text-primery">
              طراحی رابط کاربری
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-lg text-primery">
              برنامه نویسی
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-lg text-primery">
              کسب و کار و بازاریابی
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-lg text-primery">
              رشد فردی
            </a>
          </div>
          <div className="flex items-center justify-between bg-primery-tint-1 p-2 rounded-lg">
            <button
              id="light"
              onClick={() => {
                setThemeMode("light");
                localStorage.setItem("themeMode", "light");
              }}
              className={`outline-none flex items-center justify-center gap-2  w-1/2 text-primery  rounded-md py-4 px-8 ${themeMode === "light" ? "bg-white" : "bg-none"}`}>
              <SunIcon className="size-8" />
              <span>روشن</span>
            </button>
            <button
              id="dark"
              onClick={() => {
                setThemeMode("dark");
                localStorage.setItem("themeMode", "dark");
              }}
              className={`outline-none flex items-center justify-center gap-2  w-1/2 text-primery  rounded-md py-4 px-8 ${themeMode === "dark" ? "bg-white" : "bg-none"}`}>
              <MoonIcon className="size-8" />
              <span>تیره</span>
            </button>
          </div>
          <div className="flex flex-col gap-2 w-full">
            <a
              href="#"
              className="text-center rounded-lg py-4 bg-primery text-white">
              ثبت نام رایگان
            </a>
            <a
              href="#"
              className="text-center rounded-lg py-4 text-primery border border-primery-shade-1 ">
              ورود
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
};
export default SideBar;
