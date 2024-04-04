import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Image, { StaticImageData } from "next/image";
import type { ProjImg, ProjText } from "../pages/types";

export function ProjectImage(prop: ProjImg) {
  return (
    <>
      <div className="flex w-1/2 select-none items-center justify-center ">
        <DialogTrigger>
          <Image src={prop.image} alt={prop.alt} />
        </DialogTrigger>
      </div>
      <DialogContent className="flex flex-col antialiased max-w-[100%] sm:max-w-[425px] lg:max-w-[1000px] ">
        <DialogHeader>
          <DialogTitle>{prop.alt}</DialogTitle>
        </DialogHeader>
        <div className="flex justify-center object-cover ">
          <Image src={prop.image} alt={prop.alt} />
        </div>
      </DialogContent>
    </>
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
        <Dialog>
          <ProjectImage {...currentImage} />
          <ProjectText {...currentText} />
        </Dialog>
      </div>
    </section>
  );
}
