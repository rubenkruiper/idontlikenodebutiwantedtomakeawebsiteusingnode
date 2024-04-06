import { createPortal } from "react-dom";
import Image from "next/image";

export type TModalProps = {
  image: string;
  alt: string;
  closeModal: () => void;
};

export default function ImageModal({ props }: { props: TModalProps }) {
  return createPortal(
    <div
      onClick={props.closeModal}
      className="flex fixed top-0 left-0 w-screen h-screen bg-black bg-opacity-50 items-center justify-center "
    >
      <div
        onClick={props.closeModal}
        className="flex relative p-10 rounded-sm z-10 lg:max-w-[1000px] m-auto object-cover bg-white shadow-md"
      >
        <Image src={props.image} alt={props.alt} />
      </div>
    </div>,
    document.body
  );
}

// ImageModal.displayName = "ImageModal";
// export default ImageModal;
