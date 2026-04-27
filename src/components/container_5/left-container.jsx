import React from 'react';
import LeftDesc from '@/components/container_5/leftDesc.jsx';

const LeftSide = () => {
    return (
        <div>
           <h2 className={'text-[#212529] pb-6 capitalize leading-[100%] lg:text-[50px] text-[39px] font-[500]'}>5 Reasons to use <br /> 1TcA Masks</h2>
            <LeftDesc text={"Enhanced with HeiQ Viroblock"} />
            <LeftDesc text={"Reduce cross contamination from hand to face covering"} />
            <LeftDesc text={"Sustanable - protecting you and your planet"} />
            <LeftDesc text={"Briting Manufacturing - helping the economy"} />
            <LeftDesc text={"Cost-effective with all profits donated to  our chosen charities"} />
        </div>
    );
};

export default LeftSide;