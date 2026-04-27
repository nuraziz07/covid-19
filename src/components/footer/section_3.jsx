import React from 'react';
import {Mail, MapPinned, Phone} from "lucide-react";

const Section3 = () => {
    return (
        <div>
            <h1 className={"border-b-[2px] w-fit pr-9 text-white text-[16px] leading-[21px]  pb-2 border-[#6F7074]"}>Company Details</h1>

            <div className={'grid grid-rows-3'}>
                <div className={'inline-flex transition-all ease-in duration-400 hover:translate-x-[10px] gap-3 text-white mt-6 items-center'}>
                    <Phone size={16} />
                    <h3>020 7520 9260</h3>
                </div>
                <div className={'inline-flex transition-all ease-in duration-400 hover:translate-x-[10px] gap-3 text-white mt-1 items-center'}>
                    <Mail size={16} />
                    <h3>Contact@1tca.com</h3>
                </div>
                <div className={'inline-flex transition-all ease-in duration-400 hover:translate-x-[10px] gap-3 text-white mt-1 items-center'}>
                    <MapPinned size={19} />
                    <h3>Adam House, 7 – 10 Adams Street, <br/>
                        The Strand, London WC2N 6AA</h3>
                </div>
            </div>
        </div>
    );
};

export default Section3;