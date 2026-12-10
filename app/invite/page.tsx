import InviteView, { inviteMetadata, type InviteSearchParams } from "./InviteView";

export const metadata = inviteMetadata("en");

export default function InvitePage({ searchParams }: { searchParams: InviteSearchParams }) {
  return <InviteView locale="en" searchParams={searchParams} />;
}
