import { Navbar } from "@/app/components/Navbar";
import { ProjectItem } from "@/app/components/ProjectItem";
import irec_1 from "../../../public/assets/p-irec.jpg";
import irec_2 from "../../../public/assets/p-egice2023.jpg";
import irec_3 from "../../../public/assets/p-ldac2023.jpg";
import irec_4 from "../../../public/assets/p-emnlp2021.jpg";

export default function Irec() {
  const text_1 = `Building regulations are generally hard to work with. The Intelligent Regulatory Compliance
  (I-ReC) project aims to develop computational tools that improve the usability of
  regulatory documents. An example of a simple issue is retrieving relevant documents, which
  is complicated because of the specific language used in regulations, as well as  licensing
  restrictions. A more complex issue is Compliance Checking, e.g., checking
  whether a building or building product complies with the relevant regulations. In the I-ReC
  project I worked towards decomposing and resolving both of these problems.
  ###
  The I-ReC project was a collaboration between
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://hw.ac.uk/" target="_blank">
  Heriot-Watt University (HWU)</a>,
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://northumbria.ac.uk/" target="_blank">
  Northumbria University (NUU)</a> and
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://bregroup.com/" target="_blank">
  Building Research Establishment (BRE)</a>. It was funded by NUU, as well as by BRE under the
  the <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://constructioninnovationhub.org.uk/" target="_blank">
  Construction Innovation Hub</a>. The project was part of research towards an online
  compliance tool as part of the UK government's
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://www.ukri.org/what-we-offer/browse-our-areas-of-investment-and-support/transforming-construction/" target="_blank">
  'Transforming Construction Challenge'<a/>
  <br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://www.sciencedirect.com/science/article/pii/S147403462400301X" target="_blank">
      &#128195; Journal article describing the envisioned strategy to make ACC possible, as well as our work done in this direction (Advanced Engineering Informatics, 2024)
  </a>
  `;
  const text_2 = `Designed and developed a passage retrieval system over building regulations in PDF format. This proof-of-concept systems relies on work described below 
  (text-to-KG and SPaR.txt). Evaluation relies on a carefully crafted dataset, based on thorough end-user interviews that were conducted in collaboration with 
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://www.bimacademy.global/" target="_blank">BIM academy</a>. 
  The system achieves 65 Mean Average Precision @ top-3 results and allowed exploring various approaches to query and document expansion.
  <br>> <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://www.ucl.ac.uk/bartlett/construction/sites/bartlett_construction/files/document_and_query_expansion_for_information_retrieval_on_building_regulations.pdf" target="_blank"> <!--TODO: ADD LINK -->
  &#128195; Paper (EG-ICE 2023) </a> <br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://github.com/rubenkruiper/IRReC" target="_blank">
  &#128187; Code and data (GitHub)
</a>`;
  const text_3 = `Despite decades of work towards Automated Compliance Checking (ACC), there are currently
  no end-to-end solutions. And there may well never be an end-to-end solution for many of the
  rules captured in building regulations. Instead, we argue that research towards Compliance
  Checking should focus on feasible tools that add value now. One step in this direction is
  the collection of a domain lexicon. To this end, we developed a text-to-KG (Knowledge Graph)
  tool. Preliminary results show that the tool can reduce the time spent on manually collecting
  a lexicon by more than 90%.
  <br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://linkedbuildingdata.net/ldac2023/files/papers/papers/LDAC2023_paper_2636.pdf" target="_blank">
      &#128195; Paper on the difficulty of ACC (LDAC 2023)
  </a> <br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://linkedbuildingdata.net/ldac2023/files/papers/papers/LDAC2023_paper_4692.pdf" target="_blank">
      &#128195; Paper text-to-KG (LDAC 2023)
  </a> <br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://linkedbuildingdata.net/ldac2023/files/recordings/LDAC_Friday_PlenarySession3.mp4" target="_blank">
      &#128249; Presentations (Plenary session 3 recording, last 2)
  </a> <br>>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://github.com/rubenkruiper/irec" target="_blank">
      &#128187; Code and data text-to-KG (GitHub)
  </a>`;

  const text_4 = `Short 3-month project to investigate the use of Natural Language Processing over building
    regulations. This study focuses on discovering Multi-Word Expressions in building regulations
    to improve and enable work on downstream tasks. Specifically, we introduce a shallow parsing
    task for which training data is relatively cheap to create. Based on a small domain-specific
    dataset of 200 sentences, we train a sequence tagger that achieves 79,93 F1-score
    on the test set. We then show through manual evaluation that the model identifies most
    (89,84) defined terms in a set of building regulation documents, and that both
    contiguous and discontiguous Multi-Word Expressions (MWE) are discovered
    with reasonable accuracy (70,3).
    <br>> 
    <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://aclanthology.org/2021.nllp-1.14/" target="_blank">
        &#128195; Paper (NLLP @ EMNLP 2021)
    </a> 
    <br>>
    <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://youtu.be/7hy-EPpQfAw" target="_blank">
        &#128249; Presentation (Youtube) 
    </a>
    <br>> 
    <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://github.com/rubenkruiper/spar.txt" target="_blank">
        &#128187; Code and data (GitHub)
    </a>`;

  return (
    <main>
      <Navbar />

      <div className=" mt-20">
        {/* Title */}
        <h1 className="text-[#3F51B5] font-inter font-bold text-center text-[20px]">
          Intelligent Regulatory Compliance
        </h1>
      </div>

      <>
        <ProjectItem image={irec_1} alt="" text={text_1} />
        <ProjectItem image={irec_2} alt="" text={text_2} />
        <ProjectItem image={irec_3} alt="" text={text_3} />
        <ProjectItem image={irec_4} alt="" text={text_4} />
      </>
    </main>
  );
}
