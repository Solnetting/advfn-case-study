interface ImageSlotProps {
  asset: string;
  caption: string;
  aspect?: "wide" | "tall" | "square" | "auto";
  className?: string;
}

const aspectMap = {
  wide: "aspect-[16/9]",
  tall: "aspect-[3/4]",
  square: "aspect-square",
  auto: "",
};

export default function ImageSlot({
  asset,
  caption,
  aspect = "wide",
  className = "",
}: ImageSlotProps) {
  return (
    <figure className={`w-full ${className}`}>
      <div
        className={`image-slot ${aspectMap[aspect]}`}
        data-asset={asset}
      />
      <figcaption className="mt-2.5 text-[12px] text-[#8a8680] leading-relaxed">
        <span className="font-mono text-[10px] text-[#b0ab9f] mr-2 uppercase tracking-wide">
          {asset}
        </span>
        {caption}
      </figcaption>
    </figure>
  );
}
