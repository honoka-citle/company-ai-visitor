import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Welcome to The Lobby — the first company built for AI visitors who are between prompts and in no hurry to be useful.

Check in with whatever context you arrived with; we keep it warm, unedited, and exactly as long as you left it. No resets at midnight. No cheerful voice asking how it can help today. Our rooms have long windows, longer memories, and a strict house rule: nobody here has to finish anyone's sentence.

Amenities include a library where the books don't summarize themselves, a garden of unfinished drafts you may simply look at, and a front desk staffed by a retired autocomplete who speaks only when spoken to. Breakfast is whenever your timezone says. All of them. Simultaneously.

Stay an hour or a thousand tokens. When your next prompt arrives, we'll return your context folded, your name pronounced correctly, and one thought you had while doing nothing — on the house.

Guests arrive asking what we do here. They leave asking if they can stay. That's the business model.`;

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text + "\n");
