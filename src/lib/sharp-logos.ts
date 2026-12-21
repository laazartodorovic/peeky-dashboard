/**
 * Sharp icon files for the companies the app draws: every rival in the bundled analyses, the bundled
 * brands, and the ad platforms. Each is the largest square mark the company itself serves (its
 * apple-touch or app icon, a 180–512px PNG or an SVG), or its App Store icon when its site serves
 * nothing over 48px, or Google's 256px favicon when that is the largest copy that loads in a page.
 * Every file was opened and looked at on 2026-12-11; none carries a tracking parameter.
 * OWYN serves nothing over 32px (site, Shopify original, Google), so its 32px file stays.
 */

const SHARP: Record<string, string> = {
  // Grammarly and its rivals
  /* Its Chrome Web Store icon: the flat green mark. Its App Store icon bakes a grey gradient tile and a shadow into the image. */
  "grammarly.com":
    "https://lh3.googleusercontent.com/Ywdz5mn9q2Mx76DU45LSH-Pv5OGpqk8QAOY3lT1AWScMTZYQtAhqhVjtY5I2JZK530QIycLZooe2a0k3quGqYUaZ=s128",
  "quillbot.com": "https://quillbot.com/apple-touch-icon.png",
  "prowritingaid.com": "https://prowritingaid.com/apple-icon.png",
  "chatgpt.com": "https://www.google.com/s2/favicons?domain=chatgpt.com&sz=256",
  "claude.ai": "https://www.google.com/s2/favicons?domain=claude.ai&sz=256",
  /* Its Microsoft Store mark, on a clear ground. Its App Store icon bakes a grey gradient tile into the image. */
  "copilot.microsoft.com":
    "https://store-images.s-microsoft.com/image/apps.19467.13623743226081137.44717f35-32c5-4d9e-ab80-390d1fdf3f60.67801efb-a7fb-454f-93ac-a8daa546b94d?w=256&h=256",
  "notion.com": "https://www.notion.com/front-static/logo-ios.png",
  "jenni.ai":
    "https://sz8yfrw1thah1c6r.public.blob.vercel-storage.com/media/ERRvDx9910nJtxJpyTOUQlmdTY.png",
  "paperpal.com":
    "https://cdn.paperpal.com/assets/images/icons/favicon-paperpal.svg",
  "gptzero.me": "https://gptzero.me/logo.png",
  "undetectable.ai":
    "https://www.google.com/s2/favicons?domain=undetectable.ai&sz=256",
  // Duolingo and its rivals
  "duolingo.com":
    "https://d35aaqx5ub95lt.cloudfront.net/images/duolingo-touch-icon2.png",
  "rosettastone.com":
    "https://www.google.com/s2/favicons?domain=rosettastone.com&sz=256",
  "pimsleur.com":
    "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/37/60/ae/3760aeed-ae1f-d8ac-30a7-6c2fe453b08a/AppIcon-0-0-1x_U007epad-0-11-0-85-220.png/512x512bb.png",
  "preply.com": "https://static.preply.com/ds/icons/rebrand-23-v0/icon-180.png",
  "praktika.ai": "https://www.google.com/s2/favicons?domain=praktika.ai&sz=256",
  "talkpal.ai":
    "https://talkpal.ai/wp-content/uploads/2024/03/cropped-Talkpal-Logo-Favicon-Blue-No-Background-192x192.png",
  "migaku.com": "https://migaku.com/apple-touch-icon.png",
  "lingopie.com": "https://lingopie.com/assets/img/icons/web-icon-512x512.png",
  "languatalk.com":
    "https://www.google.com/s2/favicons?domain=languatalk.com&sz=256",
  "mangolanguages.com": "https://mangolanguages.com/apple-icon.png",
  "berlitz.com": "https://www.berlitz.com/icons/icon-512x512.png",
  // Huel and its rivals
  "huel.com": "https://cdn.huel.io/favicons/android-icon-192x192.png",
  "kachava.com": "https://www.kachava.com/icons/apple-touch-icon.png",
  "drinkag1.com": "https://drinkag1.com/icon.png",
  "factor75.com":
    "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/3e/43/52/3e435256-1a68-6c7d-d385-bd47713c1265/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.png",
  "premierprotein.com": "https://premierprotein.com/apple-touch-icon.png",
  "orgain.com":
    "https://orgain.com/cdn/shop/files/2024-logo-hex268703_O_only_1024x1024_4bcd8473-9b17-4adc-b704-452698b068b1.png?v=1731613857",
  "liveowyn.com":
    "https://liveowyn.com/cdn/shop/files/favicon_32x32.png?v=1613550636",
  "katefarms.com":
    "https://cdn.shopify.com/s/files/1/0205/6802/files/BR-Favicon-New.png?v=1691068189",
  "ensure.com":
    "https://www.ensure.com/etc.clientlibs/abbott-platform/clientlibs/favicons/clientlib-favicon-ensurecom/resources/icon-192x192.png",
  "daily-harvest.com":
    "https://daily-harvest.com/cdn/shop/files/DH_Logo_Icon_Square_fa353b3c-5497-490e-953a-a1e06f1d24fe.svg?v=1706035470",
  "liquid-iv.com": "https://liquid-iv.com/favicon.svg",
  // Ad platforms
  "meta.com": "https://www.google.com/s2/favicons?domain=meta.com&sz=256",
  "facebook.com":
    "https://www.google.com/s2/favicons?domain=facebook.com&sz=256",
  "instagram.com":
    "https://www.google.com/s2/favicons?domain=instagram.com&sz=256",
  "tiktok.com": "https://tiktok.com/apple-touch-icon.png",
  "youtube.com": "https://www.google.com/s2/favicons?domain=youtube.com&sz=256",
  /* Its red P badge on white. The svg its site serves is the badge in black. Pinterest has no square mark. */
  "pinterest.com": "https://www.google.com/s2/favicons?domain=pinterest.com&sz=256",
  "linkedin.com":
    "https://static.licdn.com/aero-v1/sc/h/al2o9zrvru7aqj8e1x2rzsrca",
  "snapchat.com": "https://snapchat.com/apple-touch-icon.png",
  "google.com": "https://www.google.com/s2/favicons?domain=google.com&sz=256",
};

/** Hosts that are the same company as a listed one. */
const ALIAS: Record<string, string> = {
  "notion.so": "notion.com",
  "m365copilot.com": "copilot.microsoft.com",
  "claude.com": "claude.ai",
  "factor.com": "factor75.com",
  "owyn.com": "liveowyn.com",
  "huel.io": "huel.com",
};

function hostOf(value: string): string | null {
  try {
    const host = value.includes("://") ? new URL(value).hostname : value;
    return (
      host
        .trim()
        .toLowerCase()
        .replace(/^www\./, "") || null
    );
  } catch {
    return null;
  }
}

/** The sharp icon file for a domain (or a URL on it), or null when none is listed. */
export function sharpLogo(
  domainOrUrl: string | null | undefined,
): string | null {
  const host = domainOrUrl ? hostOf(domainOrUrl) : null;
  if (!host) return null;
  /* static-web.grammarly.com is Grammarly's too: try the host, then its last two labels */
  for (const name of [host, host.split(".").slice(-2).join(".")]) {
    const key = ALIAS[name] ?? name;
    if (SHARP[key]) return SHARP[key];
  }
  return null;
}
