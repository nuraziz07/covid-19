import Cards from "./card";
import Vector from '@/assets/png/Vector 6.png'

const Container2 = () => {
  return (

<div>
    <div className={'w-full text-center px-20 mt-30'}>
        <h1 className={'text-[26px] lg:text-[43px] md:text-[32px] text-[#212529] leading-[100%]  font-[600]'}>The Unique properties of our 1TCA mask</h1>
        <p className={'text-[#999999] lg:px-40 mt-5 font-[400] lg:text-[18px]  text-[15px] leading-[26px]'}>British public is required to wear a face mask when on trains, in shops and any enclosed space, 1TcA has launched the first.</p>
    </div>
    <div className={'mt-20 '}>
        <Cards />
        <img src={Vector} className={'absolute w-[323px] hidden lg:visible md:visible sm:hidden right-0 top-300'} alt=""/>
    </div>
</div>
  );
};

export default Container2;
