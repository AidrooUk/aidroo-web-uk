import DesktopMenu from "../DesktopMenu";
 

export default async function Header() {
  return (
    <div className="w-full sticky top-0 z-20 bg-[#002A64] ">
      <div className="max-w-7xl mx-auto">
        <DesktopMenu />
       
      </div>
    </div>
  );
}
