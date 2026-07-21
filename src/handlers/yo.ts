import { Composer } from "grammy";

// YoBot: send the message «ыоыоы» when /yo is issued. The bot is Russian-targeted
// and provides a simple interaction: user sends the command, bot replies with the
// fixed text. This is a one-shot handler (no multi-step flow), so use only
// `composer.command` and reply once. There is NO durable data to persist.
const composer = new Composer();

composer.command("yo", async (ctx) => {
  await ctx.reply("ыоыоы");
});

export default composer;
