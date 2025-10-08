import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { HeadImg } from "./components/HeadImg";
import { Section1 } from "./components/Section1";
import { Section2 } from "./components/Section2";
import { Section3 } from "./components/Section3";
import { Section4 } from "./components/Section4";

const App = () => {
  return (
    <div>
      <Header />
      <HeadImg />
      <Section1 />
      <Section2 />
      <Section3 />

      <div className="relative">
        <Section4 />

        <div className="relative z-[-1]">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default App;
