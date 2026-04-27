import React from 'react';
import {ArrowRight} from "lucide-react";

const RightSide = () => {
    return (
        <div className={'pl-15 pr-15 md:px-25 md:text-center sm:text-center xl:pt-15'}>
            <h4 className={'text-[#006FF9] font-[600] lg:text-[16px]  text-[12px] leading-[18px] tracking-[2px]'}>Enhanced with HeiQ Viroblock</h4>
            <h1 className={'text-[#212529] mt-3 md:text-[28px] lg:text-[36px] xl:text-[34px] text-[24px] leading-[36px] font-[600]'}>The UK’s First Fully Recyclable &  Sustainable Face Mask</h1>
            <p className={'text-[#6F7074] mt-4 font-[400] xl:text-[17px] text-[15px] pr-5 leading-[28px]'}>At a time when the British public is required to wear a face mask  when on trains, in shops and any enclosed space, 1TcA has launched the first British made reusable, sustainable face masks and snoods, manufactured using GRS fabric, woven from recycled waste plastic and treated</p>
            <div>
                <button className={'text-[#212529] mt-8'}>Learn More </button>
                <button className={'transition-all duration-400 easy-in hover:translate-x-[6px] ml-3'}>→</button>
            </div>
        </div>
    );
};

export default RightSide;