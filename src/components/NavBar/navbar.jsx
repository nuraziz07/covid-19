import logo from "@/assets/png/logo.png";
import Vector from "@/assets/png/Vector.png";
import {ShoppingCart} from "lucide-react";

const NavBar = () => {

    
  return (
    <div className="w-full flex justify-center bg-none z-100 gap-10 pl-30 pr-10 absolute mt-3 ">
      <ul className="inline-flex p-1  rounded-[20px] shadow-2xl shadow-[#0A236D] bg-blur-xs w-[977px] flex items-center bg-white justify-start leading-[20px] text-[10px] xl:text-[13px] gap-10 font-[500]">
      <li className={'pr-70'}><img className="p-2 w-[81px] h-[48px]" src={logo} alt="" /></li>
          <li><a href="#container1" className={'transition-all ease-in duration-200 hover:text-[#006FF9]'}>Home</a></li>
        <li><a href="#container2" className={'transition-all ease-in duration-200 hover:text-[#006FF9]'}>About</a></li>
        <li><a href="#container3" className={'transition-all ease-in duration-200 hover:text-[#006FF9]'}>The Science</a></li>
        <li><a href="#container4" className={'transition-all ease-in duration-200 hover:text-[#006FF9]'}>Shop Bulk</a></li>
        <li><a href="#container5" className={'transition-all ease-in duration-200 hover:text-[#006FF9]'}>Ordering</a></li>
        <li><a href="#container6" className={'transition-all ease-in duration-200 hover:text-[#006FF9]'}>New</a></li>
      </ul>

      <div className="flex justify-center  items-center gap-7">
        <button className="w-[45px] h-[45px] hover:text-white hover:bg-[#006FF9] transition-all duration-200 hover:scale-105 ease-in flex justify-center p-2 items-center rounded-[50%] text-[#006FF9] bg-white shadow-xs shadow-[#0A236D]">
            <ShoppingCart  />
        </button>
        <button className=" h-[48px] hover:text-white hover:bg-[#006FF9] transition-all duration-200 hover:scale-105 ease-in pl-4 pr-4 pt-4 pb-4 pointer flex items-center bg-white justify-center rounded-[4px] text-[#212529] text-[14px] leading-[20px] shadow-xs shadow-[#0A236D]">
          Contact
        </button>
      </div>
    </div>
  );
};

export default NavBar;
