import * as React from "react";
import { cn } from "@/lib/utils";

// ─── Types ─────────────────────────────────────────────────────────────────

type ObjectFit = "cover" | "contain" | "fill" | "none" | "scale-down";

interface ImageProps extends Omit<React.ComponentProps<"img">, "src"> {
  src: string;
  alt?: string;
  width?: number | string;
  height?: number | string;
  objectFit?: ObjectFit;
  className?: string;
  wrapperClassName?: string;
  skeleton?: boolean;
  aspectRatio?: string;
}

// ─── Component ─────────────────────────────────────────────────────────────

const Image = React.forwardRef<HTMLImageElement, ImageProps>(
  (
    {
      src,
      alt = "",
      width,
      height,
      objectFit = "cover",
      className,
      wrapperClassName,
      skeleton = true,
      aspectRatio,
      style,
      onLoad,
      onError,
      ...props
    },
    ref
  ) => {
    const [loaded, setLoaded] = React.useState(false);
    const [errored, setErrored] = React.useState(false);

    const isSvgString = typeof src === "string" && src.trim().startsWith("<svg");

    React.useEffect(() => {
      if (isSvgString) {
        setLoaded(true);
      }
    }, [isSvgString]);

    const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
      setLoaded(true);
      onLoad?.(e);
    };

    const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
      setErrored(true);
      setLoaded(true); // stop skeleton
      onError?.(e);
    };

    // Normalise dimension values to valid CSS strings
    const normDim = (v: number | string | undefined) =>
      v === undefined ? undefined : typeof v === "number" ? `${v}px` : v;

    const wrapperStyle: React.CSSProperties = {
      width: normDim(width),
      height: aspectRatio ? undefined : normDim(height),
      aspectRatio: aspectRatio ?? undefined,
      position: "relative",
      overflow: "hidden",
      flexShrink: 0,
    };

    return (
      <div
        data-slot="image-wrapper"
        className={cn("block w-full h-full", wrapperClassName)}
        style={wrapperStyle}
      >
        {/* Skeleton shimmer */}
        {skeleton && !loaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-zinc-800/60"
          />
        )}

        {/* Error fallback */}
        {errored && (
          <div
            aria-label="Image failed to load"
            className="absolute inset-0 flex items-center justify-center bg-zinc-900 text-zinc-600 text-xs select-none"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
        )}

        {/* Actual image / SVG content */}
        {isSvgString ? (
          <div
            className={cn("block w-full h-full [&>svg]:w-full [&>svg]:h-full [&>svg]:block [&>svg]:object-[var(--object-fit)]", className)}
            style={{
              "--object-fit": objectFit,
              ...style,
            } as React.CSSProperties}
            dangerouslySetInnerHTML={{ __html: src }}
          />
        ) : (
          !errored && (
            <img
              {...props}
              ref={ref}
              src={src}
              alt={alt}
              onLoad={handleLoad}
              onError={handleError}
              className={cn(
                "block w-full h-full transition-opacity duration-500",
                loaded ? "opacity-100" : "opacity-0",
                className
              )}
              style={{
                objectFit,
                ...style,
              }}
            />
          )
        )}
      </div>
    );
  }
);

Image.displayName = "Image";

export { Image };
export type { ImageProps };
