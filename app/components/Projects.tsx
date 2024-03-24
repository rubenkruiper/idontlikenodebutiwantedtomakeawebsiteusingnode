import Image from "next/image";
import Link from "next/link";
import LegislatureLogo from "../../public/assets/logo_and_newtext.svg";
import BuildingRegulations from "../../public/assets/project-irec.jpg";
import Phd from "../../public/assets/project-phd.jpg";
import Msc from "../../public/assets/project-dissertation.jpg";

const projectImages = [
  { image: LegislatureLogo, alt: "LegislatureAI", link: "pages/legislature" },
  {
    image: BuildingRegulations,
    alt: "Intelligent Regulatory Compliance (I-ReC)",
    link: "pages/irec",
  },
  { image: Phd, alt: "PhD on Computer-Aided Biomimetics", link: "pages/cab" },
  {
    image: Msc,
    alt: "MsC project on Enhancing Digital Design Tools",
    link: "pages/ehdt",
  },
];

export function Projects() {
  return (
    <div
      id="Projects"
      className="grid grid-cols-1 justify-items-center lg:px-80"
    >
      <div className=" flex flex-col max-w-[50%] max-w-[600px] my-20 justify-center items-center">
        {/* Title projects */}

        <h1 className="text-[#3F51B5]  text-center font-inter font-bold text-center text-[20px]">
          Projects
        </h1>

        {/* Images for projects */}
        <div className="">
          {projectImages.map((item, index) => (
            <div
              className="bg-white my-5 rounded-2xl drop-shadow-md shadow-[#d50032] overflow-hidden  hover:scale-105"
              key={index}
            >
              <Link href={item.link}>
                <Image
                  src={item.image}
                  alt={item.alt}
                  title={item.alt}
                  className=" w-auto h-auto p-4 object-contain "
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
