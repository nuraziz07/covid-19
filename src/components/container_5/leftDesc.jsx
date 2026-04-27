import React from 'react';
import {Check} from "lucide-react";

const LeftDesc = ({text}) => {
    return (
        <div className={'flex transition-all easy duration-400 hover:scale-105 mt-3 gap-3 mt-2'}>
            <div className={'min-w-[26px] h-[26px] bg-[#006FF9] rounded-full p-1 text-white flex justify-center items-center'}>
                <Check  size={14}/>
            </div>
            <h4 className={'font-[300] leading-[36px] text-[16px] lg:text-[20px] text-[#6F7074]'}>{text}</h4>
        </div>
    );
};

export default LeftDesc;