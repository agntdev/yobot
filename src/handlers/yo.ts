import { Composer } from "grammy";

const composer = new Composer();

composer.command("yo", async (ctx) => {
  await ctx.reply("ыоыоы");
});

export default composer;
