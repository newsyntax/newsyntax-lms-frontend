import heroIllustration from "../assets/img/hero-section-illustration.png";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { SparklesIcon } from "@heroicons/react/24/solid";

const HeroSection = () => {
  return (
    <div className="container mt-14">
      <div className="mt-8 flex flex-col gap-8">
        <span className="p-2  w-fit flex flex-row-reverse items-center gap-2  bg-primery-tint-1 border border-primery text-sm rounded-full text-primery">
          اندکی کنجکاوی، آینده‌ای تازه
          <SparklesIcon className="size-4 text-primery" />
        </span>
        <h1
          style={{ lineHeight: "130%" }}
          className="text-primery text-5xl w-fit font-vazir  font-bold">
          مهارت بیاموزید. آینده را بسازید.
        </h1>
        <img
          className="mx-auto"
          src={heroIllustration}
          alt="hero-section-img"
        />
        <div className="flex flex-col gap-2">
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
          <p className="text-primery-shade-1 text-xs">
            محبوب: طراحی رابط کاربری، پایتون، بازاریابی دیجیتال
          </p>
        </div>
        <span className="text-primery-shade-1  font-light">
          به یادگیری بسپارید! با ما، یادگیری را به یک فرصت ارزشمند و لذت‌بخش
          تبدیل می‌کنیم. با ما، همه‌تلاش‌ها برای دستیابی به هدف یادگیری، به شما
          اهداف بزرگتر و موفق‌تر می‌رسانیم. شروع کنید به رشد!
        </span>

        <div className="flex flex-col gap-2 ">
          <a
            className="flex justify-center items-center  rounded-lg py-4 px-2 bg-primery text-white"
            href="#">
            مشاهده همه دوره‌ها
          </a>
          <p className="text-primery-shade-1 text-xs">
            یادگیری با سرعت دلخواه و دسترسی همیشگی
          </p>
        </div>
      </div>
    </div>
  );
};
export default HeroSection;
