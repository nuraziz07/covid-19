import React from 'react';
import Mask1 from  '@/assets/png/mask2.jpg'
import Mask2 from '@/assets/png/mask1.png'
import Mask3 from '@/assets/png/mask3.jpg'


    const data = [
        {
            img: Mask1,
            title: "Protect your family",
            desc: 'Purchase our family packs of masks online'
        },
        {
            img: Mask2,
            title: "Protect the public",
            desc: 'Purchase our family packs of masks online'
        },


        {
            img: Mask3,
            title: "Protect the Employess",
            desc: 'Purchase our family packs of masks online'
        }
    ]
const CardPhoto = () => {

    return (
      <div  className="grid pl-23 pr-23  md:grid-cols-2 xl:px-30 xl:grid-cols-3 lg:grid-cols-3 pt-15 grid-cols-1 lg:gap-30 gap-16">
          {data.map((item, index) => (
              <div className={'text-center transition-all easy hover:scale-104 duration-400 hover:translate-y-[-10px]'} key={index}>
                  <img className={'w-full max-w-[360px] h-auto aspect-[360/370] mx-auto rounded-[9px] object-cover'} src={item.img} alt={item.desc}/>
                  <h2 className={'text-[#212529] font-[500] text-[26px] leading-[22px] capitalize mt-7'} key={index}>{item.title}</h2>
                  <h4 className={'text-[#6F7074] mt-3 text-[16px] leading-[24px] font-[300]'} key={index}>{item.desc}</h4>
                  <button className={'w-[120px] h-[38px]  bg-[#006FF9] rounded-[4px] text-white mt-5 transition-all ease-in-out hover:bg-[#0A236D] active:scale-95 duration-400'}>Shop Now</button>
              </div>
          ))}</div>
    );
};

export default CardPhoto;