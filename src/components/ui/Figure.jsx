/** Image with a caption and a required credit line. */
export default function Figure({
  src,
  alt,
  width,
  height,
  caption,
  credit,
  className = '',
}) {
  return (
    <figure className={className}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        className="h-auto w-full bg-parchment"
      />
      <figcaption className="mt-3 border-l-4 border-gold pl-3 text-sm leading-relaxed">
        {caption} <span className="italic">Image: {credit}</span>
      </figcaption>
    </figure>
  )
}
