import Image from "next/image";

export default function DevotionalPhoto({
  src,
  alt,
  width,
  height,
  className = "",
  maxHeightClassName = "max-h-[min(65vh,600px)]",
}: {
  src: string;
  alt: string;
  width: number | null;
  height: number | null;
  className?: string;
  maxHeightClassName?: string;
}) {
  return (
    <div className={`flex w-full items-center justify-center overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width ?? 1200}
        height={height ?? 800}
        sizes="(max-width: 768px) 100vw, 50vw"
        className={`h-auto max-w-full object-contain ${maxHeightClassName}`}
      />
    </div>
  );
}
