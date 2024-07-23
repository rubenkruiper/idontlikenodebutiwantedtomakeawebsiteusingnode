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
            My academic research focused on developing Natural Language
            Processing applications to solve domain-specific problems, for more
            details see the projects listed below. My PhD focused on
            cross-domain information transfer between biology and engineering.
            And during my postdoc I worked towards the semantic parsing of
            building regulations.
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
