"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { stripLocalePrefix } from "@/lib/i18n/path";

export default function EnglishDictionaryLink() {
  const { path } = stripLocalePrefix(usePathname() || "/ja/dreams");
  return <Link href={path} hrefLang="en" lang="en">English</Link>;
}
