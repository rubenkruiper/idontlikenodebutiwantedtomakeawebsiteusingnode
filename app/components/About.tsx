import Image from "next/image";
import Me from "../../public/assets/me.jpg";
import { Bullets } from "./Bullets";

export function About() {
  return (
    <section
      id="About"
      className="flex flex-col justify-center items-center mt-10"
    >
      {/* Image and About */}
      <div className="md:flex max-w-[950px] items-center justify-center float-start mx-2">
        {/* Image first */}
        <div className="max-w-[200px] mx-auto">
          <Image src={Me} className="rounded-3xl" alt="Ruben Kruiper" />
        </div>
        {/* Text 'About section' */}
        <div className="max-w-[750px] text-[#300000] font-plusjakarta whitespace-pre-line px-20 gap-y-5">
          <div>
            <h1 className="text-[#3F51B5] text-center font-inter font-bold text-[20px] pt-2 ">
              About
            </h1>
          </div>
          <p className="text-start">
            <b className="flex w-full ">Hi, I&apos;m Ruben Kruiper</b>
          </p>
          <p>
            I am currently working at{" "}
            <a
              className="text-[#3F51B5] hover:-hue-rotate-180"
              href="https://claraanalytics.com/"
              target="_blank"
            >
              Clara Analytics
            </a>{" "}
            as a senior NLP data scientist. Clara Analytics' mission is to
            empower insurance claims managers and improve the processing and
            outcomes dramatically for both insurance providers and claimants.
            This means I get to work on challenging problems, ranging from
            text-to-KG and Information Retrieval, over a variety of input types
            -- structured/unstructured data, images, medical domain texts, legal
            texts, and so on.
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

      {/* Bullets */}
      <Bullets />

      <div className="flex-1"></div>
    </section>
  );
}
