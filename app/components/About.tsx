import Image from "next/image";
import Me from "../../public/assets/me.jpg";
import { Bullets } from "./Bullets";

export function About() {
  return (
    <section id="About" className="flex flex-col pt-4 lg:px-80">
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
            <code>&#8212;</code> a tracking tool for legislation that is
            uniquely focused on local governments. Our aim is for you to quickly
            understand the impacts of proposed legislative changes, and expand
            your local political horizon.
          </p>
          <p>
            I get excited about creative projects and technology that aim to
            make the world a better place. Feel free to get in touch, either
            through{" "}
            <a
              href="https://uk.linkedin.com/in/rubenkruiper"
              className="text-[#3F51B5] hover:-hue-rotate-180"
              target="_blank"
            >
              LinkedIn
            </a>{" "}
            or my email [firstname][lastname]@gmail.com!
          </p>
        </div>
      </div>
      <div className="my-5">
        {/* Bullets */}
        <Bullets />
      </div>
      <div className="flex-1"></div>
    </section>
  );
}
