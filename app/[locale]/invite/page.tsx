import InviteView, { inviteMetadata, type InviteSearchParams } from "../../invite/InviteView";
import { localeFromParams } from "@/lib/i18n/page-locale";

type Props = { params: Promise<{ locale: string }>; searchParams: InviteSearchParams };

export async function generateMetadata({ params }: Props) {
  return inviteMetadata(await localeFromParams(params));
}

export default async function LocalizedInvitePage({ params, searchParams }: Props) {
  return <InviteView locale={await localeFromParams(params)} searchParams={searchParams} />;
}
