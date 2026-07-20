import { Composer } from "grammy";
import type { Ctx } from "../bot.js";

const composer = new Composer<Ctx>();

composer.command("yo", async (ctx) => {
  await ctx.reply("ыоыоы");
});

export default composer;
