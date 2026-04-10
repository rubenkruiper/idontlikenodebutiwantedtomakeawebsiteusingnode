import Image from "next/image";
import Me from "../../public/assets/me.jpg";
import { Bullets } from "./Bullets";

export function About() {
  return (
    <div id="About" className="flex flex-col pt-4 lg:px-80">
      {/* Image and About */}
      <div className="flex float-start w-full mt-10 ">
        {/* Image first */}
        <div className="flex w-1/4 items-center justify-center">
          <Image src={Me} className="rounded-3xl" alt="Ruben Kruiper" />
        </div>
        {/* Text 'About section' */}
        <div className="flex  flex-col w-3/4 text-[#300000] font-plusjakarta whitespace-pre-line px-20 gap-y-5 line-clamp-4">
          <div>
            <h1 className="text-[#3F51B5]  text-center font-inter font-bold text-center text-[20px] ">
              About
            </h1>
          </div>
          <p className="text-start">
            <b className="flex w-full ">Hi, I&apos;m Ruben Kruiper</b>
          </p>
          <p>
            I am currently working on{" "}
            <a
              className="text-[#3F51B5] hover:-hue-rotate-180"
              href="https://www.legislature.ai"
              target="_blank"
            >
              Legislature.AI
            </a>{" "}
            <code>&#8212;</code> a tool that helps you track proposed
            legislative changes for local governments. We aim to help you
            understand the impacts of local politics in a timely manner, so that
            they can get involved if changes pose a risk or opportunity to their
            interests.
          </p>
          <p>
            Before co-founding{" "}
            <a
              href="https://www.legislature.ai"
              className="text-[#3F51B5] hover:-hue-rotate-180"
              target="_blank"
            >
              Legislature.AI
            </a>{" "}
            I worked in academia, where my research in the past few years
            focussed on processing building regulations. You can find more
            details and publications on the research topics I worked on below.
          </p>
        </div>
      </div>
      <div className="my-5">
        {/* Bullets */}
        <Bullets />
      </div>
      <div className="flex-1">
        {/* Invite to reach out */}
        <p className="text-[#300000] font-plusjakarta whitespace-pre-line gap-y-5 line-clamp-4">
          I get excited about creative projects and technology that aim to make
          the world a better place. Feel free to get in touch, send me a message
          at [firstname][lastname]@gmail.com or message me on{" "}
          <a
            href="https://uk.linkedin.com/in/rubenkruiper"
            className="text-[#3F51B5] hover:-hue-rotate-180"
            target="_blank"
          >
            LinkedIn
          </a>
          !
        </p>
      </div>
    </div>
  );
}
