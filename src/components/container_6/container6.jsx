import React from 'react';
import Quotes   from "@/components/container_6/quotes.jsx";
import {Ellipsis} from "lucide-react";
const Container6 = () => {
    return (
        <div className={'pl-10 pr-10 w-full'}>
            <div className={'text-center p-5'}>
                <h1 className={'text-[#212529] capitalize sm:text-[39px] lg:text-[44px] text-[30px] font-[400] leading-[100%]'}>What our client say about us</h1>
                <p className={'text-[#999999] font-[300] lg:px-40 lg:text-[19px] sm:text-[15px] text-[12px] leading-[26px] mt-4'}>British public is required to wear a face mask when on trains, in shops and any enclosed space, 1TcA has launched the first.</p>
            </div>
            <div className={'grid grid-cols-1 lg:grid-cols-3 lg:px-20 md:grid-cols-3 mt-10  w-full'}>
                <Quotes Text={'CEO at Design Space'} />
                <Quotes  Text={'CTO at Google Maps'}/>
                <Quotes Text={'CEO at ABC Corporation'} />
            </div>
            <div className={'flex justify-center text-[#006FF9] mt-5'}>
                <Ellipsis size={40} />
            </div>

        </div>
    );
};

export default Container6;