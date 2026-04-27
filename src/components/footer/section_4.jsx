import React from 'react';
import Checked from '@/assets/png/checked.png'
// import {twMerge} from "tailwind-merge";
const Section4 = () => {
    return (
        <div>
            <h1 className={"border-b-[2px] w-fit pr-9 text-white text-[16px] leading-[21px]  pb-2 border-[#6F7074]"}>Company Details</h1>

            <ul className={'mt-6'}>
                <li className={'font-[400] transition-all duration-400 ease-in hover:translate-x-[10px] text-[14px] text-[#FAFAFA] opacity-[80%] leading-[30px]'}>HeiQ</li>
                <li className={'font-[400] transition-all ease-in duration-400 hover:translate-x-[10px] text-[14px] text-[#FAFAFA] opacity-[80%] leading-[30px]'}>Project Plan B</li>
                <li><img src={Checked} className={'w-[120px] h-[120px] mt-2'} alt=""/></li>
            </ul>
        </div>
    );
};

export default Section4;