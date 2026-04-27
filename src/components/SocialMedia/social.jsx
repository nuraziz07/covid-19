import React from 'react';
import SvgFaceBook from "@/assets/svg/facebook.svg?react";
import SvgYouTube from "@/assets/svg/youtube.svg?react";
import SvgLinkedin from "@/assets/svg/linkedin.svg?react";
import SvgInstagram from "@/assets/svg/instagram.svg?react";

const Social = () => {
    const netWork = [
        {
            icon: <SvgFaceBook />,
        },

        {
            icon: <SvgYouTube />,
        },
        {
            icon: <SvgLinkedin />,
        },
        {
            icon: <SvgInstagram />
        }
    ];
    return (
        <div className={"relative"}>
            {netWork.map((item, index) => (
                //   <li key={index}>{item.icon}</li>
                <ul className="inline-flex  w-[40px] items-center :hover transform-translate-x-[20px]  transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 " key={index}>
                    <li className="text-[30px] cursor-pointer">{item.icon}</li>
                </ul>
            ))}
        </div>
    );
};

export default Social;