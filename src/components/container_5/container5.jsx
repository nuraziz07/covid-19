import React from 'react';
import RightSide from '@/components/container_5/right-container.jsx'
import LeftSide from "@/components/container_5/left-container.jsx";

const Container5 = () => {
    return (
        <div className={'min-h-[65vh] w-full flex justify-center items-start'}>
            <div className={'grid grid-cols-1 lg:gap-50 lg:pt-20 p-10 lg:grid-cols-2 gap-20'}>
                <div className={'pt-20'}>
                   <LeftSide />
                </div>

                <div>
                   <RightSide />
                </div>
            </div>
        </div>
    );
};

export default Container5;