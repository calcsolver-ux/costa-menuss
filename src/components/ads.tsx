"use client";

import { useState } from "react";
import Script from "next/script";

/**
 * Ad placements (Adsterra-style units supplied by the site owner).
 * Each iframe banner runs inside its own srcDoc document so the global
 * `atOptions` objects of different units never overwrite each other.
 */

const ADS = {
  skyscraper300: { key: "9780f5cb76088e87e47e19afe571a9e7", width: 160, height: 300 },
  skyscraper600: { key: "72455717ae10f091ba5167c6344dca56", width: 160, height: 600 },
  rectangle: { key: "82c7da4f3a0dec8a341bd80d2bbcba09", width: 300, height: 250 },
  mobileBanner: { key: "5618a2dbae126c5f10286146e85780c3", width: 320, height: 50 },
} as const;

type AdUnit = (typeof ADS)[keyof typeof ADS];

function IframeAd({ unit, title }: { unit: AdUnit; title: string }) {
  const srcDoc = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style></head><body><script>atOptions={'key':'${unit.key}','format':'iframe','height':${unit.height},'width':${unit.width},'params':{}};</script><script data-cfasync="false" src="https://bauval.org/22/${unit.key}"></script></body></html>`;
  return (
    <iframe
      title={title}
      srcDoc={srcDoc}
      width={unit.width}
      height={unit.height}
      loading="lazy"
      scrolling="no"
      sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
      style={{ border: 0, display: "block", maxWidth: "100%" }}
    />
  );
}

function AdLabel() {
  return (
    <p className="mb-1 text-center text-[10px] uppercase tracking-widest text-muted">
      Advertisement
    </p>
  );
}

/** Small 320x50 banner directly under the header — early impression, minimal push. */
export function AdTopBanner() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 pt-3">
      <AdLabel />
      <IframeAd unit={ADS.mobileBanner} title="Advertisement" />
    </div>
  );
}

/** Desktop side rails, only on very wide screens where they never overlap content. */
export function AdSideRails() {
  return (
    <>
      <div className="fixed left-2 top-24 z-30 hidden min-[1560px]:block">
        <AdLabel />
        <IframeAd unit={ADS.skyscraper600} title="Advertisement" />
      </div>
      <div className="fixed right-2 top-24 z-30 hidden min-[1560px]:block">
        <AdLabel />
        <IframeAd unit={ADS.skyscraper300} title="Advertisement" />
      </div>
    </>
  );
}

/** Native banner + 300x250 rectangle + sponsored direct link, before the footer. */
export function AdFooterBlock() {
  return (
    <section aria-label="Advertisements" className="mx-auto w-full max-w-6xl px-4 py-8">
      <AdLabel />
      <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-start lg:justify-center">
        <div className="w-full max-w-2xl">
          <Script
            async
            data-cfasync="false"
            src="https://bauval.org/21/404f00e2919101e787ca1966467ad9c3"
            strategy="lazyOnload"
          />
          <div id="container-404f00e2919101e787ca1966467ad9c3" />
        </div>
        <IframeAd unit={ADS.rectangle} title="Advertisement" />
      </div>
      <p className="mt-4 text-center text-xs text-muted">
        <a
          href="https://araplhn.org/4/6690acf3d7193f901e04d00e8562c32b"
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="underline underline-offset-2 hover:text-brand"
        >
          Sponsored offer
        </a>
      </p>
    </section>
  );
}

/** Sticky 320x50 bottom banner on mobile/tablet, closable so it never traps the user. */
export function AdStickyBottom() {
  const [closed, setClosed] = useState(false);
  if (closed) return null;
  return (
    <>
      <div className="h-[62px] min-[1560px]:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-40 flex justify-center bg-paper/95 py-1 shadow-[0_-2px_12px_rgba(0,0,0,0.12)] min-[1560px]:hidden">
        <div className="relative">
          <IframeAd unit={ADS.mobileBanner} title="Advertisement" />
          <button
            type="button"
            aria-label="Close advertisement"
            onClick={() => setClosed(true)}
            className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[11px] leading-none text-white"
          >
            ×
          </button>
        </div>
      </div>
    </>
  );
}

/** Social bar + popunder scripts, loaded after the page is interactive. */
export function AdScripts() {
  return (
    <>
      <Script
        data-cfasync="false"
        src="https://bauval.org/14/7008ed043b8cc9fa870500309e645bce"
        strategy="lazyOnload"
      />
      <Script
        data-cfasync="false"
        src="https://abscloud.org/1/1303d0f3ed73409e3c9dfd4d6fa5d519"
        strategy="lazyOnload"
      />
    </>
  );
}
