import React from 'react';
import GroupImg from '@/assets/png/group.png'

const LeftSide = () => {
    return (
        <div className={'px-10 sm:px-20 pb-5 lg:px-30 lg:pt-10'}>
            <img src={GroupImg} alt="Group" className={'w-fit px-10  sm:px-15'} />
        </div>
    );
}

export default LeftSide;