// SCAFFOLD — generated from the bot blueprint BEFORE the agent runs.
// Keep a LIVE registration (.command / .callbackQuery / …) so this feature is
// never an empty stub. Replace the reply body with real logic + copy; if you
// change the user-facing text, update tests/specs to match EXACTLY.
// Do NOT rewrite src/bot.ts — buildBot() already auto-loads this module.

import { Composer } from "grammy";

const composer = new Composer();

const yoText = "ыоыоы";

composer.command("yo", (ctx) => ctx.reply(yoText));

export default composer;
