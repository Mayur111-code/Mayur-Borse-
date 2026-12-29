import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import ScrollProgress from "./components/ScrollProgress";
import CustomCursor from "./utils/CursorAnimation";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="font-sora scroll-smooth relative overflow-x-clip">
        <Loader />
        <ScrollProgress />
        <CustomCursor />
        <Navbar />
        <main className="relative">
          <Home />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
