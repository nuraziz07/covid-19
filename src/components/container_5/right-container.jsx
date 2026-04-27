import React from 'react';
import Reusable from '@/assets/png/reusable.jpg'
import Checked from '@/assets/png/checked.png'

const RightSide = () => {
    return (
        <div className={'transition-all easy-in duration-500 hover:scale-105 hover:translate-y-[60px]'}>
           <img src={Reusable} className={'w-[481px] lg:h-[590px] lg:w-[550px] h-[530px]'} alt="Reusable" />
            <img className={'relative pr-10 sm:right-0 bottom-30'} src={Checked} alt="Checked" />
        </div>
    );
};

export default RightSide;