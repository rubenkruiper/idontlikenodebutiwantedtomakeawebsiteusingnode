"use client";
import Image, { StaticImageData } from "next/image";
import type { ProjImg, ProjText } from "../pages/types";
import { useState } from "react";
import * as React from "react";
import ImageModal, { TModalProps } from "./ImageModal";

export function ProjectImage(props: ProjImg) {
  const [isOpen, setIsOpen] = useState(false);
  const modalProps: TModalProps = {
    image: props.image as string,
    alt: props.alt as string,
    closeModal: () => setIsOpen(false),
  };

  return (
    <section className="flex items-center justify-center select-none lg:px-0 lg:py-0 md:px-20 md:py-10 py-3 px-3 ">
      <div onClick={() => setIsOpen((prev) => !prev)}>
        <Image src={props.image} alt={props.alt} className="hover:scale-105" />
      </div>

      {isOpen && <ImageModal props={modalProps} />}
    </section>
  );
}

export function ProjectText(prop: ProjText) {
  // conver text to HTML
  const paragraphs: string[] = prop.text.split("###");
  // Prepare the HTML tags for the paragraphs
  const htmlParagraphs = paragraphs.map((text, index) => {
    return (
      <p
        key={index}
        className="text-[#300000] text-sm font-plusjakarta  px-3"
        dangerouslySetInnerHTML={{ __html: text }}
      />
    );
  });

  return (
    <div className="w-full gap-y-5">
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
    <section className="grid grid-cols-1 lg:grid-cols-2 p-4 lg:px-80">
      <ProjectImage {...currentImage} />
      <ProjectText {...currentText} />
    </section>
  );
}
