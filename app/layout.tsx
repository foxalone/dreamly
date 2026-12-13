import AdNavigationNotice from "./components/AdNavigationNotice";
import AdSenseLoader from "./components/AdSenseLoader";
import type { Metadata, Viewport } from "next";
import "./fonts.css";
import "./globals.css";
import BrowserLanguageSuggestion from "@/lib/i18n/BrowserLanguageSuggestion";
import InstallPwaBanner from "./components/InstallPwaBanner";
import AndroidInstallBanner from "./components/AndroidInstallBanner";
import DreamMapGlobe from "./components/DreamMapGlobe";
import DreamCatcherFab from "./components/DreamCatcherFab";
import FirebaseAnalytics from "./components/FirebaseAnalytics";
import SymbolClickTracker from "./components/SymbolClickTracker";
import GoogleRedirectHandler from "@/lib/auth/GoogleRedirectHandler";
import UnverifiedEmailGate from "@/lib/auth/UnverifiedEmailGate";
import AppI18n, { LocalizedHtml } from "@/lib/i18n/AppI18n";
import { LOCALE_PREFIX_PATTERN } from "@/lib/i18n/config";
import PwaLaunch from "./components/PwaLaunch";
import { PWA_LAUNCH_SCRIPT } from "@/lib/pwaLaunch";
import PaywallHost from "./components/PaywallHost";
import PilotAwareSiteExtras from "./components/PilotAwareSiteExtras";
import { OFFERWALL_RECOVERY_SCRIPT } from "@/lib/offerwallRecoveryScript";
import AdUnlockRecovery from "./components/AdUnlockRecovery";

// Fonts are self-hosted in public/fonts (see app/fonts.css). next/font/google was removed
// because Google started returning extensionless /l/font?kit= URLs that break the Turbopack
// build ("next/font/google queries have exactly one entry", next.js issue #99114).

export const metadata: Metadata = {
  metadataBase: new URL("https://dreamly.art"),
  title: "Dreamly — AI Dream Interpreter & Dream Journal",
  description:
    "Interpret your dreams with AI, keep a private dream journal, and explore an anonymous world map of what people are dreaming. Free dream dictionary included.",
  openGraph: {
    siteName: "Dreamly",
    type: "website",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/icon-192.png",
    apple: "/icon-192.png",
  },
  other: {
    "p:domain_verify": "9742dd8c951e12bbbb912951e1f057b9",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LocalizedHtml>
      <head>
        <meta name="naver-site-verification" content="f4412e1a0db7871d51ef2daee75c672c2c2e2411" />
        <meta name="seznam-wmt" content="VWzfGYeoZITBHdoA91iUQftyASNIVGY8" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: PWA_LAUNCH_SCRIPT }} />
        <link
          rel="preload"
          href="/fonts/geist-latin-wght-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");var c=document.documentElement.classList;c.remove("light","dark");if(t==="light"||t==="dark")c.add(t);var p=location.pathname||"/";var m=p.match(/^\\/(${LOCALE_PREFIX_PATTERN})(?=\\/|$)/);var loc=m?m[1]:"en";document.documentElement.lang=loc;document.documentElement.dir=loc==="ar"?"rtl":"ltr";["ar","ru"].forEach(function(l){c.toggle("locale-"+l,loc===l)});}catch(e){}})();`,
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: OFFERWALL_RECOVERY_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased">
        <FirebaseAnalytics />
        <SymbolClickTracker />
        <GoogleRedirectHandler />
        <UnverifiedEmailGate />
        <AdUnlockRecovery />
        <AppI18n>
          <AdNavigationNotice />
          <PwaLaunch>
            {children}
            <PilotAwareSiteExtras>
              <DreamCatcherFab />
              <DreamMapGlobe />
              <AndroidInstallBanner />
            </PilotAwareSiteExtras>
            <div className="fixed inset-x-3 bottom-[calc(var(--app-nav-height,4rem)+env(safe-area-inset-bottom)+1rem)] z-50 mx-auto grid max-h-[calc(100dvh-var(--app-nav-height,4rem)-env(safe-area-inset-bottom)-2rem)] max-w-md gap-2 overflow-y-auto overscroll-contain empty:hidden">
              <BrowserLanguageSuggestion />
              <PilotAwareSiteExtras><InstallPwaBanner /></PilotAwareSiteExtras>
            </div>
            <PaywallHost />
          </PwaLaunch>
        </AppI18n>
        {/* Insert Google's unmodified head tag after React hydrates the document. */}
        <AdSenseLoader />
      </body>
    </LocalizedHtml>
  );
}
