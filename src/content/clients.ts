/**
 * Trusted-by client logos (distinct from testimonials — no quote text attached).
 * Files are referenced from their existing location in /public/images.
 * Dimensions are the real pixel sizes, so next/image preserves each logo's
 * aspect ratio (display height is fixed in the marquee; width follows).
 *
 * Hello Fresh is intentionally excluded until the testimonial attribution is
 * confirmed (see src/content/testimonials.ts).
 */
export interface TrustedClient {
  name: string;
  logo: string;
  width: number;
  height: number;
}

export const trustedClients: TrustedClient[] = [
  { name: 'Finnesse', logo: '/images/Finnesse-1.png', width: 224, height: 114 },
  { name: 'Aptech', logo: '/images/Aptech.png', width: 1280, height: 525 },
  { name: 'KPK', logo: '/images/KPK_LOGO.png', width: 200, height: 128 },
  { name: 'XETECHS', logo: '/images/xetechs_logo.png', width: 200, height: 75 },
  { name: 'Serana Europe', logo: '/images/serana-europe.png', width: 177, height: 85 },
];
