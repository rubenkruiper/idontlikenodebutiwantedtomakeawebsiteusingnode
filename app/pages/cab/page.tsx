"use client";
import { Navbar } from "@/app/components/Navbar";
import { ProjectItem } from "@/app/components/ProjectItem";
import irec_1 from "../../../public/assets/p-thesis.jpg";
import irec_2 from "../../../public/assets/p-acl2020.jpg";
import irec_3 from "../../../public/assets/p-mdpi2018.jpg";
import irec_4 from "../../../public/assets/p-lm2016.jpg";

export default function Cab() {
  const text_1 = `Biomimetis refers to solving engineering problems by abstracting and studying
  biological systems.
  ###
  Engineering inspired by biology has led to various ground-breaking technological
  developments. Example areas of application include aerospace engineering and robotics.
  However, Biomimetics is not always successful and only sporadically applied in industry.
  The reason is that a systematic approach to biomimetics remains at large, despite
  the existence of a plethora of methods and design tools. In recent years computational
  tools have been proposed as well, which can potentially support a systematic integration
  of relevant biological knowledge during biomimetics. However, these so-called
  Computer-Aided Biomimetics (CAB) tools have not been able to fill all the gaps in
  the entire design process.
###
  During this PhD project I investigated why existing CAB tools fail, proposed a novel
  approach – based on Information Extraction – and developedd a proof-of-concept for a
  CAB tool that makes it possible to work towards systematically applying biomimetics.
  <br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://www.researchgate.net/publication/368289075_Computer-Aided_Biomimetics_Semi-Open_Relation_Extraction_from_Scientific_Biological_Texts" target="_blank">
      &#128195; Link to thesis
  </a>`;
  const text_2 = `Designed and built a Natural Language Processing tool to identify relevant
  open-ended information in scientific texts. The aim was to significantly reduce
  the time spent on manual ontology curation for Computer-Aided Biomimetics.
<br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://aclanthology.org/2020.acl-main.137/" target="_blank">
      &#128195; System paper (ACL 2020)
  </a><br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://aclanthology.org/2020.lrec-1.255/" target="_blank">
      &#128195; Dataset paper (LREC 2020)
  </a> <br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://slideslive.com/38928870/in-laymans-terms-semiopen-relation-extraction-from-scientific-texts" target="_blank">
      &#128249; System slides and presentation (SlidesLive)
  </a> <br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://youtu.be/PwnxzEXpec0" target="_blank">
      &#128249; Short presentation SciNLP @ AKBC 2020 (Youtube)
  </a> <br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://github.com/rubenkruiper/FOBIE" target="_blank">
      &#128187; Code and data (GitHub)
  </a>`;
  const text_3 = `Work towards a systematic and scalable approach to Biomimetics. The aim is to support
  engineers during their search for relevant information in biology texts. What information
  would an engineer ideally retrieve? And is that type of information actually available?
  <br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href='https://www.youtube.com/watch?v=gPyTb_-qhgo&t=4590s' target='_blank'>
      &#128249; Knowledge Transfer Network presentation (Youtube)
  </a><br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://www.mdpi.com/2313-7673/3/3/14" target="_blank">
      &#128195; Paper (MDPI Biomimetics 2018)
  </a>`;

  const text_4 = `The interdisciplinary character of biomimetics has resulted in a plethora of approaches
  and methods that propose different types of design processes. There are even plenty of
  names that are semantically very similar: biomimetics/ Bio-Inspired Design (BID) / biomimicry
  / bionics / ... Although sustainable, creative and complex system design processes are
  not mutually incompatible, they do focus on different aspects of design. These papers
  explore the requirements for Computer-Aided Biomimetics. The focus is on reviewing existing
  literature and establishing potential directions of research.
  <br>>
  <a  class="text-[#3F51B5] hover:-hue-rotate-180" href="https://www.researchgate.net/publication/318449646_Towards_Identifying_Biological_Research_Articles_in_Computer-Aided_Biomimetics" target="_blank">
      &#128195; Paper (Living Machines 2017)
  </a> <br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://www.researchgate.net/publication/305214515_Computer-Aided_Biomimetics" target="_blank">
      &#128195; Paper (Living Machines 2016)
  </a>`;

  return (
    <main>
      <Navbar />
      <section>
        <div className="mt-20">
          <h1 className=" text-[#3F51B5] text-center font-inter font-bold">
            Computer-Aided Biomimetics
          </h1>
        </div>
        <>
          <ProjectItem image={irec_1} alt="" text={text_1} />
          <ProjectItem image={irec_2} alt=" " text={text_2} />
          <ProjectItem image={irec_3} alt=" " text={text_3} />
          <ProjectItem image={irec_4} alt=" " text={text_4} />
        </>
      </section>
    </main>
  );
}
