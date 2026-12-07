// The shared literacy pack (Weekly sight words, Word Play, the phonics sounds and their voice clips),
// loaded once and handed this app's own pieces: its voice bank for themed lines, its family pictures
// and its sight word take-home sheets. Every shared screen and helper is imported from here.
// docs/SHARED-LITERACY-PLAN.md has the design; the pack is the ludimi-literacy repo.
import { LITERACY } from "./literacy-base.js";
import { familyPictures } from "../topics/sight-word-pictures.js";
import { sightSheetsPack } from "../topics/sight-sheets.js";

const pack = await import(LITERACY + "src/index.js");
pack.configure({
  voice: { manifest: new URL("../audio/heart-manifest.json", import.meta.url).href, root: new URL("../../", import.meta.url).href },
  familyPictures,
  sightSheets: sightSheetsPack,
});

export const {
  SightWordsView, WordPlayView, wordPlaySheetsPack, mountFoundations, foundationsData,
  playVoice, cancelVoice, soundUrl, recordedSound, soundVolume, el, button, phonicsLife,
  familyPicture, NEUTRAL_PICTURES, SIGHT_WEEKS,
} = pack;
