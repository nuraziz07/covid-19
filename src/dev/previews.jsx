import {ComponentPreview, Previews} from '@react-buddy/ide-toolbox'
import {PaletteTree} from './palette'
import Container2 from "@/components/container_2/container2.jsx";
import Cards from "@/components/container_2/card.jsx";
import Container3 from "@/components/container_3/container3.jsx";
import App from "@/App.jsx";
import RightSide from "@/components/container_3/right-container.jsx";
import Left_Container from "@/components/container_1.jsx/left-container.jsx";
import Section1 from "@/components/footer/section_1.jsx";

const ComponentPreviews = () => {
    return (
        <Previews palette={<PaletteTree/>}>
            <ComponentPreview path="/Container2">
                <Container2/>
            </ComponentPreview>
            <ComponentPreview path="/Cards">
                <Cards/>
            </ComponentPreview>
            <ComponentPreview path="/Container3">
                <Container3/>
            </ComponentPreview>
            <ComponentPreview path="/App">
                <App/>
            </ComponentPreview>
            <ComponentPreview path="/RightSide">
                <RightSide/>
            </ComponentPreview>
            <ComponentPreview path="/Left_Container">
                <Left_Container/>
            </ComponentPreview>
            <ComponentPreview path="/Section1">
                <Section1/>
            </ComponentPreview>
        </Previews>
    )
}

export default ComponentPreviews