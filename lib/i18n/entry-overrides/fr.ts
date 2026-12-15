import { FR_READINGS_04 } from "./fr-readings-04";
import { FR_READINGS_03 } from "./fr-readings-03";
import { FR_READINGS_02 } from "./fr-readings-02";
import { FR_READINGS_01 } from "./fr-readings-01";
import { REVIEWED_FR } from "../../dreams/reviewed-content/fr";
import { MUSIC_CONTENT } from "../../dreams/music-content";
import { MUD_CONTENT } from "../../dreams/mud-content";
import { HURRICANE_CONTENT } from "../../dreams/hurricane-content";
import { ENTRY_OVERRIDES_FR_20 } from "./_fr_20";
import { ENTRY_OVERRIDES_FR_BATCH_01 } from "./fr-batch-01";
import { ENTRY_OVERRIDES_FR_BATCH_02 } from "./fr-batch-02";
import { ENTRY_OVERRIDES_FR_BATCH_03 } from "./fr-batch-03";
import { ENTRY_OVERRIDES_FR_BATCH_04 } from "./fr-batch-04";
import { ENTRY_OVERRIDES_FR_BATCH_05 } from "./fr-batch-05";
import { ENTRY_OVERRIDES_FR_BATCH_06 } from "./fr-batch-06";
import { ENTRY_OVERRIDES_FR_BATCH_07 } from "./fr-batch-07";
import { ENTRY_OVERRIDES_FR_BATCH_08 } from "./fr-batch-08";
import { ENTRY_OVERRIDES_FR_BATCH_09 } from "./fr-batch-09";
import { ENTRY_OVERRIDES_FR_BATCH_10 } from "./fr-batch-10";
import { ENTRY_OVERRIDES_FR_DECEMBER } from "./fr-december";
import type { EntryL10nOverride } from "./types";

export const ENTRY_OVERRIDES_FR: Record<string, EntryL10nOverride> = {
  ...REVIEWED_FR,
  music: MUSIC_CONTENT.fr,
  ...MUD_CONTENT.fr,
  hurricane: HURRICANE_CONTENT.fr,
  ...ENTRY_OVERRIDES_FR_20,
  ...ENTRY_OVERRIDES_FR_BATCH_01,
  ...ENTRY_OVERRIDES_FR_BATCH_02,
  ...ENTRY_OVERRIDES_FR_BATCH_03,
  ...ENTRY_OVERRIDES_FR_BATCH_04,
  ...ENTRY_OVERRIDES_FR_BATCH_05,
  ...ENTRY_OVERRIDES_FR_BATCH_06,
  ...ENTRY_OVERRIDES_FR_BATCH_07,
  ...ENTRY_OVERRIDES_FR_BATCH_08,
  ...ENTRY_OVERRIDES_FR_BATCH_09,
  ...ENTRY_OVERRIDES_FR_BATCH_10,
  ...ENTRY_OVERRIDES_FR_DECEMBER,
  ...FR_READINGS_01,
  ...FR_READINGS_02,
  ...FR_READINGS_03,
  ...FR_READINGS_04,
};
