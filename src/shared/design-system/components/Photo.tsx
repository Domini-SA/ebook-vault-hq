import { cn } from '../cn';

/** Foto real recortada como figurinha: borda de corte + sombra dura. */
export function Photo({
  src,
  alt,
  width,
  height,
  priority,
  className,
  imgClassName,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <div className={cn('overflow-hidden rounded-sticker bg-paper sticker', className)}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        className={cn('size-full object-cover', imgClassName)}
      />
    </div>
  );
}
