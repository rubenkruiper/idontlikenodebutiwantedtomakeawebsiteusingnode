import Image, { StaticImageData } from "next/image";
import type { ProjImg, ProjText } from "../pages/types";
import { useRef, useState } from "react";
import * as React from "react";
import ImageModal, { TModalProps } from "./ImageModal";

export function ProjectImage(props: ProjImg) {
  const [isOpen, setIsOpen] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);
  const modalProps: TModalProps = {
    image: props.image as string,
    alt: props.alt as string,
    closeModal: () => setIsOpen(false),
  };

  return (
    <section className="flex w-1/2 select-none items-center justify-center">
      <div
        ref={imageRef}
        onClick={() => setIsOpen((prev) => !prev)}
        className="hover:scale-105"
      >
        <Image src={props.image} alt={props.alt} />
      </div>

      {isOpen && <ImageModal props={modalProps} />}
    </section>
  );
}

export function ProjectText(prop: ProjText) {
  // conver text to HTML
  const paragraphs: string[] = prop.text.split("###");
  const htmlParagraphs = paragraphs.map((text, index) => {
    return (
      <p
        key={index}
        className="text-[#300000] text-sm font-plusjakarta px-20"
        dangerouslySetInnerHTML={{ __html: text }}
      />
    );
  });

  return (
    <div className="grid grid-cols-1 w-full  gap-y-5">
      {htmlParagraphs.map((item, index) => (
        <div key={index}>{item}</div>
      ))}
    </div>
  );
}

export function ProjectItem({
  image,
  alt,
  text,
}: {
  image: string | StaticImageData;
  alt: string;
  text: string;
}) {
  const currentImage: ProjImg = { image: image, alt: alt };
  const currentText: ProjText = { text: text };

  return (
    <section className="flex flex-col pt-4 lg:px-80">
      <div className="flex float-start w-full ">
        <ProjectImage {...currentImage} />
        <ProjectText {...currentText} />
      </div>
    </section>
  );
}
