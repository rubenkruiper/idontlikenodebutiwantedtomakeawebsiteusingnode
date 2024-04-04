import Image from "next/image";
import Link from "next/link";
import LinkedIn from "../../public/assets/linkedin-icon.png";
import ResearchGate from "../../public/assets/researchgate-icon.png";
import GitHub from "../../public/assets/github-icon.png";
import LegislatureAI from "../../public/assets/logo_only.svg";

const navLinks = [
  { name: "About", link: "/#About" },
  { name: "Projects", link: "/#Projects" },
];

export function Navbar() {
  return (
    <nav className="flex w-full bg-white drop-shadow lg:px-20 lg:mx-auto lg:fixed lg:z-50 top-0 h-10">
      {/* Header comoponents */}
      <div className=" flex container w-1/3 items-center justify-start">
        {/* HOME (about) and projects */}
        <div className="lg:flex pl-[20px] gap-x-10 px-[20px] select-none">
          {navLinks.map((item, index) => (
            <Link key={index} href={item.link}>
              <p className="text-[#3F51B5] font-plusjakarta font-medium filter grayscale hover:grayscale-0">
                {item.name}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* LOGO links */}
      <div className="flex mx-auto mt-1">
        <div className="grid w-full grid-cols-4  gap-x-10 place-items-center py-[5px]">
          <div className="flex h-screen">
            <Link
              href="https://uk.linkedin.com/in/rubenkruiper"
              target="_blank"
            >
              <Image
                className="flex object-cover h-6 w-6 filter grayscale hover:grayscale-0"
                src={LinkedIn}
                alt="LinkedIn"
              />
            </Link>
          </div>
          <div className="flex h-screen">
            <Link
              href="https://www.researchgate.net/profile/Ruben_Kruiper"
              target="_blank"
            >
              <Image
                className="flex object-cover h-6 w-6 filter grayscale hover:grayscale-0"
                src={ResearchGate}
                alt="ResearchGate"
              />
            </Link>
          </div>
          <div className="flex h-screen">
            <Link href="https://www.github.com/rubenkruiper/" target="_blank">
              <Image
                className="flex object-cover h-6 w-6 filter grayscale hover:grayscale-0"
                src={GitHub}
                alt="GitHub"
              />
            </Link>
          </div>
          <div className="flex h-screen">
            <Link href="https://www.legislature.ai/" target="_blank">
              <Image
                className="object-cover h-6 w-7 filter grayscale hover:grayscale-0"
                src={LegislatureAI}
                alt="LegislatureAI"
              />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
