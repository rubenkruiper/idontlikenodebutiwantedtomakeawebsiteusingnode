import { Navbar } from "@/app/components/Navbar";
import { ProjectItem, ItemProps } from "../../components/ProjectItem";
import irec_1 from "../../../public/assets/p-dissertation.jpg";
import irec_2 from "../../../public/assets/p-design2016.jpg";

export default function Ehdt() {
  const text_1 = `Computer Aided Design (CAD) tools do not really support ideation, despite the importance
  of ideation to any design process.
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://www.rawshaping.com" target="_blank">Rawshaping Technology (RST)</a>
  proposes heuristic shape ideation to support creativity, intuition, tacit knowing and
  reflection-in-action. During this research project I investigated the possibility of
  developing a novel approach to 3-D modeling. Key features included real-time,
  bimanual 3-D interaction and the use of commercial-of-the-shelves components. The aim
  was to create a CAD tool that enables heuristic shape ideation. To explore how such a
  tool might influence the enjoyment of a design process, I conducted a set of
  cognitive, emotive, and haptic experiments.
  <br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://www.researchgate.net/publication/371912581_Enhanced_Hybrid_Design_Tool_Environment"  target="_blank">
      &#128195; Link to dissertation
  </a>`;
  const text_2 = `Research towards the interaction design of novel Computer-Aided Design tools. The aim
  is to support creativity during 3-D modeling. The approach we suggest and follow is to ease
  and speed up shape and form-finding during the creative early design stages.<br>
<br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://www.researchgate.net/publication/318013773_IDETC2017-67240_ROBUST_UNCONVENTIONAL_INTERACTION_DESIGN_AND_HYBRID_TOOL_ENVIRONMENTS_FOR_DESIGN_AND_ENGINEERING_PROCESSES" target="_blank">
      &#128195; Paper (IDETC-CIE 2017)
  </a><br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://www.researchgate.net/publication/303629700_KEEP_IT_REAL_ON_TOOLS_EMOTION_COGNITION_AND_INTENTIONALITY_IN_DESIGN" target="_blank">
      &#128195; Paper (DESIGN 2016)
  </a>`;

  return (
    <div>
      <div>
        <Navbar />
      </div>

      <div className=" mt-20">
        {/* Title */}
        <h1 className="text-[#3F51B5]  text-center font-inter font-bold">
          Enhancing Computer Aided Design
        </h1>
      </div>

      <div>
        <ProjectItem image={irec_1} alt="" text={text_1} />
        <ProjectItem image={irec_2} alt="" text={text_2} />
      </div>
    </div>
  );
}
