export default function ResponsiveImage({
  image,
  className = "",
  imageClassName = "",
  priority = false,
  sizes = "(min-width: 1280px) 480px, (min-width: 768px) 50vw, 100vw",
  aspectClassName = "aspect-[4/3]",
}) {
  const widths = [480, 768, 1024, 1440];
  const srcSet = widths.map((width) => `${image.src}&w=${width} ${width}w`).join(", ");
  const fallbackSrc = `${image.src}&w=1024`;

  return (
    <figure className={`overflow-hidden rounded-3xl ${className}`}>
      <div className={`relative ${aspectClassName}`}>
        <img
          src={fallbackSrc}
          srcSet={srcSet}
          sizes={sizes}
          alt={image.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={`h-full w-full object-cover ${imageClassName}`}
        />
        {image.caption ? (
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent px-5 py-4 text-sm font-medium text-white">
            {image.caption}
          </figcaption>
        ) : null}
      </div>
    </figure>
  );
}
