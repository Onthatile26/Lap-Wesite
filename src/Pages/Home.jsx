import Hero from "../Layout/Hero";
import Counter from "../Layout/Counter"
import About from "../Layout/About";
import Brands from "../Layout/Brands";
import Services from "../Layout/Services";
import Cta from "../Layout/Cta";
import Approach from "../Layout/Approach";
import Feedback from "../Layout/Feedback";
export default function Home() {
  return (
    <>
      <Hero />
      <Counter /> 
        <About />
        <Brands />
        <Services />
        <Cta />
        <Approach />
        <Feedback />
    </>
  );
}