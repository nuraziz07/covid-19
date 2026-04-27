import React from 'react';
import LeftSide from "@/components/container_3/left-container.jsx";
import RightSide  from "@/components/container_3/right-container.jsx";

const Container3 = () => {
    return (
        <div className={'min-h-[70vh] pt-15 pb-10 w-full items-center flex '}>
            <div className={'grid w-full pl-10 pr-10 grid-cols-1 xs:grid-cols-1 lg:grid-cols-2'}>
                <div>
                    <LeftSide />
                </div>
                <div className={'pt-5 lg:pt-37'}>
                    <RightSide />
                </div>
            </div>
        </div>
    );
};

export default Container3;