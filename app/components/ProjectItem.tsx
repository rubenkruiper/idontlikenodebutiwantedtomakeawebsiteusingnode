import Image, { StaticImageData } from "next/image";

// Actual component and properties
export type ItemProps = {
  image: string | StaticImageData;
  text: string;
};

export function ProjectItem(props: ItemProps) {
  // conver text to HTML
  const paragraphs: string[] = props.text.split("###");
  const html_paragraphs = paragraphs.map((text, index) => {
    return (
      <p
        key={index}
        className="text-[#300000] text-sm font-plusjakarta px-20"
        dangerouslySetInnerHTML={{ __html: text }}
      />
    );
  });

  return (
    <div className="flex flex-col pt-4 lg:px-80">
      <div className="flex float-start w-full ">
        {/* Image */}
        <div className="flex w-1/2 items-center justify-center">
          <Image
            src={props.image}
            title="Visit www.legislature.ai!"
            alt="Legislature logo"
          />
        </div>
        {/* Text 'About section' */}
        <div className="grid grid-cols-1 w-full  gap-y-5">
          {html_paragraphs.map((item, index) => (
            <div key={index}>{item}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
