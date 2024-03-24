"use client";
import { Navbar } from "@/app/components/Navbar";
import { ProjectItem } from "@/app/components/ProjectItem";
import LegisLogo from "../../../public/assets/logo_and_newtext.svg";

export default function Legislature() {
  const text_1 = `Behind every plan and policy is a series of human decisions.
### From zoning laws and funding allocation, to disaster response and bar
licensing, LegislatureAI helps people all over the country understand when
and why these decisions are being made - and to contribute where they can.
###  Our mission is to help unleash the potential of democracy. Our innovative
approach empowers clients to diversify and expand their activities, with
precision and ease.`;

  return (
    <div>
      <div>
        <Navbar />
      </div>

      <div className=" mt-20">
        {/* Title */}
        <h1 className="text-[#3F51B5]  text-center font-inter font-bold text-center">
          <a href="https://www.legislature.ai" target="_blank">
            Legislature
          </a>
        </h1>
      </div>

      <div>
        <ProjectItem image={LegisLogo} alt="" text={text_1} />
      </div>
    </div>
  );
}
