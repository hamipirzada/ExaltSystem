import { ImageResponse } from 'next/og';

export const runtime = 'edge';

/**
 * Dynamic OG image generation (Section 7). Editorial dark composition with the
 * brand mark — no gradient blobs. Title passed via ?title=.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const title = (url.searchParams.get('title') ?? 'GoExalt System').slice(0, 120);
  // Real brand logo (small pre-rendered PNG for fast OG composition),
  // absolute URL for the current deployment origin.
  const logoSrc = `${url.origin}/images/og-logo.png`;

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#111318',
          padding: '72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={56} height={56} alt="" />
          <div style={{ display: 'flex', color: '#F7F7F5', fontSize: 30, fontWeight: 600 }}>
            GoExalt<span style={{ color: '#C72230' }}>.</span>System
          </div>
        </div>
        <div
          style={{
            color: '#F7F7F5',
            fontSize: 60,
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            maxWidth: 900,
          }}
        >
          {title}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, color: '#8A929C', fontSize: 24 }}>
          <span>Odoo</span>
          <span style={{ color: '#C72230' }}>/</span>
          <span>Salesforce</span>
          <span style={{ color: '#C72230' }}>/</span>
          <span>Custom systems</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
