const myBullets = [
  {
    text: "Named researcher on a 2yr grant to improve the accessibility of building regulations. I authored 5 peer-reviewed publications and published corresponding code. Topics included open-ended Information Extraction, Knowledge Graph generation and Information Retrieval.",
  },
  {
    text: "Collaborated on long-term projects with domain-experts in biology, computer science, construction and more.",
  },
  {
    text: "Designed and deployed machine learning models and rule-based algorithms to achieve practical tools. Adding value in small and specific domains, where LLMs underperform.",
  },
];

export function Bullets() {
  return (
    <div className="max-w-[975px] my-5 text-[#300000] font-plusjakarta whitespace-pre-line ">
      <div className="w-auto bg-gray-100 rounded-2xl mx-2">
        <ul className="list-none list-inside space-y-2 text-[#300000] gap-y-5 p-5 mx-5">
          <li>
            Before co-founding{" "}
            <a
              href="https://www.legislature.ai"
              className="text-[#3F51B5] hover:-hue-rotate-180"
              target="_blank"
            >
              Legislature.AI
            </a>{" "}
            I researched Natural Language Processing applications in academia
            for 7+ years. In the past few years I specifically focussed on
            semantic parsing of building regulations. You can find more details
            and publications on the research topics I worked on below.
          </li>

          {myBullets.map((item, index) => (
            <li className='before:content-["\025B6\00a0\00a0"] ' key={index}>
              {item.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
