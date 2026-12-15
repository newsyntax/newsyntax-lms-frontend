const MobileNavigation = () => {
  return (
    <nav className="flex justify-between items-center container py-2 bg-white">
      <div className="flex items-center gap-2">
        <div className="bg-primery size-8 rounded-sm flex items-center justify-center">
          🔰
        </div>
        <p className="text-primery font-black text-xl">وردنت</p>
      </div>

      <div className="border border-primery size-8 rounded-sm flex items-center justify-center">
        🟰
      </div>
    </nav>
  );
};
export default MobileNavigation;
