import React from "react";
import SvgFaceBook from "@/assets/svg/facebook.svg?react";
import SvgYouTube from "@/assets/svg/youtube.svg?react"
import SvgLinkedin from "@/assets/svg/linkedin.svg?react"
import SvgInstagram from "@/assets/svg/instagram.svg?react"
import Social from "@/components/SocialMedia/social.jsx";

const Left_Container = () => {

  return (
    <div className={"h-full flex flex-col items-center justify-center pr-20  pl-20 pt-20"}>
     <div className={"flex flex-col items-start lg:justify-start"}>
         <h3 className="text-[#006FF9] text-[14px] font-[600] tracking-[2px] leading-[12px]">
             MADE IN BRITAIN
         </h3>
         <h1 className="sm:text-[48px] text-[38px] md:pr-90 xl:pr-10 mt-5 leading-[52px] font-[500] text-[#212529]">
             A game changer in the ethical fight against Covid-19
         </h1>
         <p className="text-[#6F7074] mt-4 font-[400] text-[16px] leading-[25px]">
             Textiles are one of the main vectors for viruses and bacteria. <br />{" "}
             Textiles treat with HeiQ viroblock help stop cross- contamination <br />{" "}
             from surface to face covering
         </p>

         <div className="grid gap-4 mt-7 inline-flex justify-start grid-cols-2">
             <button className="w-[140px] transition-all ease duration-300 hover:scale-107 h-[48px] rounded-[4px] font-[400] text-[16px] leading-[24px] flex justify-center bg-[#006FF9] text-white items-center">
                 SHOP NOW
             </button>
             <button className="w-[140px] transition-all ease duration-300 hover:scale-107  h-[48px] rounded-[4px] font-[400] text-[16px] leading-[24px] flex justify-center bg-white text-[#006FF9] border border-[#006FF9] items-center">
                 LEARN MORE
             </button>
         </div>

         <div className="mt-30">
             <Social />
         </div>
     </div>
    </div>
  );
};

export default Left_Container;
