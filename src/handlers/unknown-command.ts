import { Composer } from "grammy";
import type { Ctx } from "../bot.js";
import { registerMainMenuItem, inlineButton, inlineKeyboard } from "../toolkit/index.js";

registerMainMenuItem({ label: "Unknown command", data: "menu:unknown-command", order: 30 });

const composer = new Composer<Ctx>();

composer.callbackQuery("menu:unknown-command", async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.editMessageText("Используйте /yo — бот отправит \"ыоыоы\".", {
    reply_markup: inlineKeyboard([[inlineButton("⬅️ Back to menu", "menu:main")]]),
  });
});

export default composer;
