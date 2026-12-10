// Keep the URL handling and the public inviter lookup on the same UID format.
export function chatInviteUid(from: string | string[] | null | undefined): string | null {
  const first = Array.isArray(from) ? from[0] : from;
  return first && /^[A-Za-z0-9_-]{1,128}$/.test(first) ? first : null;
}
