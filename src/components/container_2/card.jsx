import React, { useState } from "react";
import {ArrowDownToLineIcon, DatabaseZap, RollerCoaster, Settings} from "lucide-react";
import {twMerge} from "tailwind-merge";

const data = [
  {
    icon: <Settings />,
    title: "Effective",
    description: "HeiQ viroblock works to deactivate",
  },
  {
    icon: <DatabaseZap />,
    title: "Recyclable",
    description: "HeiQ viroblock works to deactivate",
  },
  {
    icon: <RollerCoaster />,
    title: "Practical",
    description: "HeiQ viroblock works to deactivate",
  },
];



const Cards = () => {
  const [active, setActive] = useState(0);
  return (
    <div

        className={twMerge(
            "grid grid-cols-1 gap-13 pl-20 pr-20",
            "lg:grid-cols-3",
            "md:grid-cols-2",  "md:pl-20", "md:px-20",
            "sm:grid-cols-1",
            "xs:grid-cols-1 "
        )}
        >
      {data.map((item, index) => (
        <div key={index}
          className={`p-5 border-solid-gray-100 border lg:pr-30 lg:pl-10 rounded-[10px] inline-block h-auto flex items-center justify-start ${active === index ? "bg-[#006FF9] border-none transition-all duration-300 -translate-y-[10px] ease-in" : "bg-white-800"}`}
          onClick={() => setActive(index)}
        >
          <div  className={`bg-[#006FF9] w-fit p-4 mt-3 items-center rounded-[8px] flex justify-center ${active === index ? "bg-[white] text-[#006FF9]" : "bg-[#006FF9] text-white"}`}>
            {item.icon}
          </div>
          <h3 className={`mt-8  font-[400] text-[22px] leading-[22px]  ${active === index ? 'text-[#FFFFFF]' : "text-black"}`}>
            {item.title}
          </h3>
          <p className={`font-[300]  text-grey text-[15px] leading-[28px] mt-4 ${active === index ? 'text-[#FFFFFF]' : "text-black"}`}>
            {item.description}
          </p>
          <button className={`mt-9 text-[16px] leading-[15px] font-[400] ${active === index ? 'text-[#FFFFFF]' : "text-black"}`}>
            Learn more →
          </button>
        </div>
      ))}
    </div>
  );
};

export default Cards;
