import NavBar from "../src/components/NavBar/navbar";
import '../src/app.css'
import Left_Container from "../src/components/container_1.jsx/left-container";
import Right_Container from "@/components/container_1.jsx/right-container";
import Container3   from "@/components/container_3/container3.jsx";
import Container2 from "./components/container_2/container2.jsx";
import Container4 from "@/components/container_4/container4.jsx";
import Container5 from "./components/container_5/container5.jsx";
import Container6 from "./components/container_6/container6.jsx";
import Footer from "@/components/footer/footer.jsx";
import {twMerge} from "tailwind-merge";
import {TextAlignJustify} from "lucide-react";
// import {twMerge} from "tailwind-merge";



function App() {
  return (
    <div>
        <div className="w-full z-10 p-[20px] bg-[#0A236D] visible xl:hidden lg:visible md:visible sm:visible xs:visible">
            <div className={"flex justify-end"}>
                <button className={"text-white"}>
                    <TextAlignJustify />
                </button>
            </div>
        </div>


        <div className="w-full  container" id={"container1"}>
          <div className="fixed container top-0 right-0 left-0 z-10 xl:block hidden md:hidden lg:hidden">
              <NavBar />
          </div>
      </div>

        <div className="font-[500] px-30" >
        <div className={twMerge(
            "grid grid-cols-1",
            "xl:grid-cols-2",
            "lg:grid-cols-1",
            "md:grid-cols-1",
            "sm:grid-cols-1 ",
            "xs:grid-cols-1 "
        )} >
            <Left_Container />
            <div className={"hidden pl-40 md:hidden xl:block lg:hidden"}>
                <Right_Container  />
            </div>

        </div>

      </div>
        <div className={""}>
            <div className="min-h-[60vh] w-full  flex justify-center" id={"container2"}>
                <Container2 />
            </div>

            <div id={"container3"}>
                <Container3 />
            </div>

            <div id={"container4"}>
                <Container4 />
            </div>

            <div  id={"container5"}>
                <Container5 />
            </div>

            <div className={"pb-[50px] lg:pb-20"} id={"container6"}>
                <Container6 />
            </div>
        <Footer />
        </div>
    </div>
  );
}

export default App;
