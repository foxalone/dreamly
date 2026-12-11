import { REVIEWED_FR } from "../../dreams/reviewed-content/fr";
import { MUSIC_CONTENT } from "../../dreams/music-content";
import { MUD_CONTENT } from "../../dreams/mud-content";
import { HURRICANE_CONTENT } from "../../dreams/hurricane-content";
import { ENTRY_OVERRIDES_FR_20 } from "./_fr_20";
import { ENTRY_OVERRIDES_FR_BATCH_01 } from "./fr-batch-01";
import { ENTRY_OVERRIDES_FR_BATCH_02 } from "./fr-batch-02";
import type { EntryL10nOverride } from "./types";

export const ENTRY_OVERRIDES_FR: Record<string, EntryL10nOverride> = {
  ...REVIEWED_FR,
  music: MUSIC_CONTENT.fr,
  ...MUD_CONTENT.fr,
  hurricane: HURRICANE_CONTENT.fr,
  ...ENTRY_OVERRIDES_FR_20,
  ...ENTRY_OVERRIDES_FR_BATCH_01,
  ...ENTRY_OVERRIDES_FR_BATCH_02,
};
