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
    <nav className="items-center w-full bg-white drop-shadow lg:px-20 md:px-10 md:fixed z-50 top-0 h-10">
      <section className="flex flex-initial justify-between max-w-[1050px] mt-2 ml-2">
        {/* Header comoponents */}
        <div className="flex left-0 gap-x-3 select-none">
          {/* HOME (about) and projects */}
          {navLinks.map((item, index) => (
            <Link key={index} href={item.link}>
              <p className="text-[#3F51B5] font-plusjakarta font-medium filter grayscale hover:grayscale-0">
                {item.name}
              </p>
            </Link>
          ))}
        </div>

        {/* LOGO links */}
        <div className="flex md:gap-x-8 gap-x-4 mr-2">
          <Link href="https://uk.linkedin.com/in/rubenkruiper" target="_blank">
            <Image
              className="flex object-cover h-6 w-6 filter grayscale hover:grayscale-0"
              src={LinkedIn}
              alt="LinkedIn"
            />
          </Link>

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

          <Link href="https://www.github.com/rubenkruiper/" target="_blank">
            <Image
              className="flex object-cover h-6 w-6 filter grayscale hover:grayscale-0"
              src={GitHub}
              alt="GitHub"
            />
          </Link>

          <Link href="https://www.legislature.ai/" target="_blank">
            <Image
              className="object-cover h-6 w-7 filter grayscale hover:grayscale-0"
              src={LegislatureAI}
              alt="LegislatureAI"
            />
          </Link>
        </div>
      </section>
    </nav>
  );
}
