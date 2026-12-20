// Maps the "imageKey" strings used in content.json to their actual image
// files. Image imports have to stay in JS — content.json only ever holds
// plain text, so it can be edited without touching code.
import tenderapp from "../assets/projects/tenderapp.webp";
import flashtype from "../assets/projects/flashtype.webp";
import nameit from "../assets/projects/nameit.webp";
import tdict from "../assets/projects/tdict.webp";
import karyniti from "../assets/projects/karyniti.webp";
import bookadvisor from "../assets/projects/bookadvisor.webp";

import productionFailures from "../assets/writing/production-failures.webp";
import interviewSarcasm from "../assets/writing/interview-sarcasm.webp";
import lldSingleton from "../assets/writing/lld-singleton.webp";
import bcaBtech from "../assets/writing/bca-btech.webp";
import chromeExt from "../assets/writing/chrome-ext.webp";
import sshBat from "../assets/writing/ssh-bat.webp";
import terminalDict from "../assets/writing/terminal-dict.webp";

export const images = {
  tenderapp,
  flashtype,
  nameit,
  tdict,
  karyniti,
  bookadvisor,
  productionFailures,
  interviewSarcasm,
  lldSingleton,
  bcaBtech,
  chromeExt,
  sshBat,
  terminalDict,
};
