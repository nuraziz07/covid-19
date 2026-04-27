import React from 'react';
import Section1 from "@/components/footer/section_1.jsx";
import Section2 from "@/components/footer/section_2.jsx";
import Section3 from "@/components/footer/section_3.jsx";
import Section4 from "@/components/footer/section_4.jsx";
import Background from "@/assets/png/Vector 7.png"
import Line from "@/assets/png/Line 2 (1).png"

import Top from "@/assets/png/top.png"
import Bottom from "@/assets/png/bottom.png"

const Footer = () => {
    return (
        <div className={'pt-10 px-30 w-full bg-[#212529] '}>

            <div className={"relative w-[100%] hidden md:hidden lg:block"}>
                <div className={"absolute h-auto right-0 left-0 bg-[#006FF9] pt-5 rounded-[10px] pb-5 top-[-100px] p-[0px] flex justify-center items-center z-[1000px] p-[10px]"}>
                    <img src={Top} className={' bottom-41 right-0'} alt=""/>
                   <div className={"flex justify-center items-center flex-col"}>
                       <h1 className={'font-[500] text-[36px] leading-[44px] text-white text-center'}>All 1TCA profits are donated to charitable Causes <br/>and community projects </h1>
                       <button className={'mt-5 pl-[20px] pr-[20px] pt-[10px] pb-[10px] bg-white transition-all easy duration-400  hover:scale-105  text-black font-[400]'}>Shop Now →</button>
                   </div>
                    <img src={Bottom} className={' bottom-0 transition-all easy duration-500 hover:scale-105'} alt=""/>
                </div>
            </div>

            <div className={""}>
                <div className={'grid pl-10 pr-10 p-10 gap-20 mt-10 grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 lg:pt-40'}>
                    <Section1 />
                    <Section2/>
                    <Section3 />
                    <Section4 />
                </div>
                <img src={Background} className={'absolute right-px bottom-px'} alt=""/>
            </div>
        </div>
    );
};

export default Footer;