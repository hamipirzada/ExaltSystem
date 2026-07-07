import Image from 'next/image';

/**
 * Brand mark — the client's GoExalt logo (broken square frame + red checkmark
 * with the grey "M" reflection). Uses the transparent raster derived from the
 * supplied logo (`/images/logo-mark.png`), so it sits cleanly on both light
 * surfaces (nav) and the dark footer without a background box. next/image
 * resizes and serves an optimised format at the small display size.
 */
export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <Image
      src="/images/logo-mark.png"
      alt=""
      aria-hidden
      width={64}
      height={64}
      className={className}
    />
  );
}

export function Wordmark({
  className = '',
  variant = 'dark',
}: {
  className?: string;
  variant?: 'dark' | 'light';
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-8 w-8" />
      <span
        className={`text-lg font-semibold tracking-tight ${
          variant === 'light' ? 'text-cloud' : 'text-ink'
        }`}
      >
        GoExalt<span className="text-signal">.</span>System
      </span>
    </span>
  );
}
