import { MUSIC_CONTENT } from "../../dreams/music-content";
import { MUD_CONTENT } from "../../dreams/mud-content";
import { HURRICANE_CONTENT } from "../../dreams/hurricane-content";
import type { EntryL10nOverride } from "./types";

export const ENTRY_OVERRIDES_FR: Record<string, EntryL10nOverride> = {
  music: MUSIC_CONTENT.fr,
  ...MUD_CONTENT.fr,
  hurricane: HURRICANE_CONTENT.fr,
};
