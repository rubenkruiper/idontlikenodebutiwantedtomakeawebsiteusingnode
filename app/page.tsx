import { Navbar } from "./components/Navbar";
import { About } from "./components/About";
import { Projects } from "./components/Projects";

export default function Home() {
  return (
    <>
      <div>
        <Navbar />
      </div>
      <div>
        <About />
      </div>
      <div>
        <Projects />
      </div>
    </>
  );
}
