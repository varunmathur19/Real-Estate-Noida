import Image from "next/image";
import Hero from "./component/Hero";
import About from "./component/About";
import Experience from "./component/Experience";
import SignatureDevelopments from "./component/SignatureDevelopments";
import Slider from "./component/Slider";
import Success from "./component/Success";
import Highlight from "./component/Highlight";
import Awards from "./component/Awards";
import Stories from "./component/Stories";
import Blog from "./component/Blog";
import Footer from "./component/Footer";
import Form from "./component/Form";

export default function Home() {
    return (
        <>
            <Hero />
            <About />
            <Experience />
            <SignatureDevelopments />
            <Slider />
            <Success />
            <Highlight />
            <Awards />
            <Stories />
            <Blog />
            <Form />
            <Footer />
        </>
    );
}
