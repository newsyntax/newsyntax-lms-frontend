import MobileNavigation from "./components/MobileNavigation";

const App = () => {
  return (
    <div>
      <MobileNavigation />
      <div className="container">
        <div className="mt-8 flex flex-col gap-8">
          <span className="p-2 block w-fit   bg-primery-tint-1 border border-primery text-sm rounded-full text-primery">
            اندکی کنجکاوی، آینده‌ای تازه
          </span>
          <h1
            style={{ lineHeight: "130%" }}
            className="text-primery text-5xl w-fit font-vazir  font-bold">
            مهارت بیاموزید. آینده را بسازید.
          </h1>
          <img
            src="src\assets\img\hero-section-illustration.png"
            alt="hero-section-img"
          />
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center bg-white rounded-lg py-4 px-2">
              🔍
              <input
                type="text"
                placeholder="چه میخواهید یاد بگیرید؟"
                className="outline-none text-primery placeholder:text-primery-shade-1"
              />
              <div className="bg-primery rounded-sm size-8 flex justify-center items-center">
                ⬅️
              </div>
            </div>
            <p className="text-primery-shade-1 text-xs">
              محبوب: طراحی رابط کاربری، پایتون، بازاریابی دیجیتال
            </p>
          </div>
          <span className="text-primery-shade-1  font-light">
            به یادگیری بسپارید! با ما، یادگیری را به یک فرصت ارزشمند و لذت‌بخش
            تبدیل می‌کنیم. با ما، همه‌تلاش‌ها برای دستیابی به هدف یادگیری، به
            شما اهداف بزرگتر و موفق‌تر می‌رسانیم. شروع کنید به رشد!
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
    </div>
  );
};
export default App;
