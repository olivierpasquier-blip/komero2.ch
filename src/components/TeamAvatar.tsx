export interface TeamAvatarProps {
  src: string;
  webpSrc?: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<NonNullable<TeamAvatarProps['size']>, string> = {
  sm: 'w-14 h-14',
  md: 'w-20 h-20',
  lg: 'w-28 h-28 sm:w-32 sm:h-32',
};

/**
 * Circular portrait avatar for team members using optimized WebP/JPEG square crops
 * centered on the face.
 */
export function TeamAvatar({
  src,
  webpSrc,
  alt,
  size = 'lg',
}: TeamAvatarProps) {
  return (
    <div
      className={`relative rounded-full overflow-hidden shrink-0 ring-4 ring-slate-100 border border-slate-200 bg-slate-100 ${SIZE_CLASSES[size]}`}
    >
      <picture>
        {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
      </picture>
    </div>
  );
}
