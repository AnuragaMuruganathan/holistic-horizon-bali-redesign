type ResponsiveImageProps = {
  name: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  objectPosition?: string;
};

export function ResponsiveImage({
  name,
  alt,
  sizes,
  className,
  priority = false,
  objectPosition,
}: ResponsiveImageProps) {
  return (
    <picture>
      <source media="(min-width: 1200px)" srcSet={`/images/${name}-1600.webp`} type="image/webp" />
      <source media="(min-width: 600px)" srcSet={`/images/${name}-800.webp`} type="image/webp" />
      <img
        src={`/images/${name}-800.webp`}
        width={1600}
        height={1067}
        sizes={sizes}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={className}
        style={{ objectPosition }}
      />
    </picture>
  );
}
