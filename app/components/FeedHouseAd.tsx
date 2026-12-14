import Image from "next/image";
import { feedAdMessages } from "@/lib/i18n/ads";
import type { Locale } from "@/lib/i18n/config";
import styles from "./AdBanner.module.css";

const campaigns = [
  { id: "yourFit", name: "YourFit", href: "https://yourfit.space/dashboard", icon: "/feed-ads/yourfit.webp" },
  { id: "currencyHub", name: "CurrencyHub", href: "https://currencyhub.app/", icon: "/feed-ads/currencyhub.webp" },
  { id: "lottoData", name: "LottoData", href: "https://lottodata.org", icon: "/feed-ads/lottodata.webp" },
] as const;

export default function FeedHouseAd({ locale, index }: { locale: Locale; index: number }) {
  const campaign = campaigns[index % campaigns.length];

  return (
    <a className={styles.feedHouseAd} data-campaign={campaign.id} href={campaign.href} target="_blank" rel="noreferrer">
      <Image src={campaign.icon} alt="" unoptimized width={36} height={36} className={styles.feedHouseIcon} />
      <span className={styles.feedHouseCopy}>
        <strong><bdi>{campaign.name}</bdi></strong>
        <span>{feedAdMessages[locale][campaign.id]}</span>
      </span>
      <span className={styles.feedHouseArrow} aria-hidden="true">→</span>
    </a>
  );
}
