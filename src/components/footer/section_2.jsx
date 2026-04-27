import React from 'react';

const Section2 = () => {
    return (
        <div>
            <h1 className={"border-b-[2px] w-fit pr-9 text-white text-[16px] leading-[21px]  pb-2 border-[#6F7074]"}>
                Navigation
            </h1>

            <ul className={'mt-6'}>
                <li className={'font-[400] text-[14px] transition-all ease duration-400 hover:translate-x-[10px] text-white leading-[30px]'}>Shop</li>
                <li className={'font-[400] text-[14px] transition-all ease duration-400 hover:translate-x-[10px] text-white leading-[30px]'}>About Us</li>
                <li className={'font-[400] text-[14px] transition-all ease duration-400 hover:translate-x-[10px] text-white leading-[30px]'}>Contact Us</li>
                <li className={'font-[400] text-[14px] transition-all ease duration-400 hover:translate-x-[10px] text-white leading-[30px]'}>Privacy Policy</li>
                <li className={'font-[400] text-[14px] transition-all ease duration-400 hover:translate-x-[10px] text-white leading-[30px]'}>Cart</li>
                <li className={'font-[400] text-[14px] transition-all ease duration-400 hover:translate-x-[10px] text-white leading-[30px]'}>Terms And Conditions</li>
                <li className={'font-[400] text-[14px] transition-all ease duration-400 hover:translate-x-[10px] text-white leading-[30px]'}>Recyclable</li>
            </ul>
        </div>
    );
};

export default Section2;