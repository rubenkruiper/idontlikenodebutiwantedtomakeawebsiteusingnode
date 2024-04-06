"use client";
import { Navbar } from "@/app/components/Navbar";
import { ProjectItem } from "@/app/components/ProjectItem";
import LegisLogo from "../../../public/assets/logo_and_newtext.svg";

export default function Legislature() {
  const text_1 = `Behind every plan and policy is a series of human decisions.
  From zoning laws and funding allocation, to disaster response and bar licensing, 
  LegislatureAI helps people all over the country understand when and why these 
  decisions are being made – and to contribute where they can.
  <br><br>
  Our mission is to help unleash the potential of democracy. 
  <br><br>
  LegislatureAI provides the opportunity to efficiently expand and diversify your 
  local political horizon. Our innovative approach enables users to stay ahead of 
  legislative schedules, while increasing your capacity with precision and ease. 
  Improving the transparency of local decision making, and uncovering risks and 
  opportunities that other products miss. <br> <br>
  <a class="text-[#3F51B5] hover:-hue-rotate-180" href="https://legislature.ai/insights" target="_blank">
       Read more on our website!
  </a>

  `;

  return (
    <>
      <Navbar />

      <main>
        <div className=" mt-20">
          {/* Title */}
          <h1 className="text-[#3F51B5] text-center font-inter font-bold">
            <a href="https://www.legislature.ai" target="_blank">
              Legislature
            </a>
          </h1>
        </div>
        <ProjectItem image={LegisLogo} alt="" text={text_1} />
      </main>
    </>
  );
}
