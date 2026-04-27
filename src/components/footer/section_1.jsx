import React from 'react';
import Logo from '@/assets/png/0730886797f9448b3f344359fa24d49667f87aa7.png'
import Social from "@/components/SocialMedia/social.jsx";
import { twMerge} from "tailwind-merge";

const Section1 = () => {
    return (
        <div className={'w-[242px]'}>
            <img src={Logo} className={twMerge('w-[69px], h-[40px]')} alt="Logo"/>
            <p className={'text-[#FFFFFF] font-[300] mt-4 opacity-[80%] text-[14px] leading-[22px] pb-4'}>Textiles are one of the main vectors <br/> for viruses and bacteria. Textiles <br/> treat with HeiQ viroblock.</p>
            <Social />
        </div>
    );
};

export default Section1;