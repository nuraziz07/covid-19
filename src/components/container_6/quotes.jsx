import React from 'react';
import {Quote} from "lucide-react";
import Testamonial from '@/assets/png/testamonial.png'

const Quotes = ({Text}) => {
    return (
      <div className={'text-center transition-all easy duration-450 hover:scale-107 pl-10 pr-10 hover:translate-y-[-20px]'}>
          <div className={'p-auto p-6 h-auto rounded-[10px] text-center inline-block justify-center items-center shadow-gray-150 shadow-xl'}>
              <div className={'w-fit shadow-[#D4D9E833] shadow-xl h-[54px] text-centea rounded-[50%]  bg-white text-[#006FF9] ]'}>
                  <Quote />
              </div>
              <p className={'mt-4 text-[#18191F] font-[300]  text-[14px] leading-[24px]'}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Auctor neque sed imperdiet nibh lectus feugiat nunc sem. when an unknown printer took a galley.</p>
          </div>
          <div>
              <div className={'flex justify-center mt-8'}>
                  <img src={Testamonial} alt="Testamonial" className={'w-[56px]  h-[56px] rounded-[50%]'} />
              </div>
              <h2 className={'mt-2 text-[#212529] text-[18px] leading-[28px] font-[400]'}>Jane Cooper</h2>
              <h4 className={'text-[#6F7074] font-[300] text-[14px] leading-[24px]'}>{Text}</h4>
          </div>
      </div>
    );
};

export default Quotes;