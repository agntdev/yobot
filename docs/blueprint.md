# YoBot — Bot specification

**Archetype:** custom

**Voice:** professional and concise — write every user-facing message, button label, error, and empty state in this voice.

A simple Telegram bot that sends the message «ыоыоы» when a user issues the /yo command. It is designed for Russian-speaking users and provides a straightforward interaction: user sends the command, bot replies with the fixed text.

> This is the complete contract for the bot. Implement EVERY entry point, flow, feature, integration, and edge case below. The completeness review checks the bot against this document after each build pass.

## Primary audience

- Russian-speaking Telegram users

## Success criteria

- Bot sends 'ыоыоы' when /yo command is issued
- Bot provides help message for unknown commands
- Bot respects Telegram command behavior in groups

## Entry points

Every feature must be reachable from the bot's command/button surface (button-first; only /start and /help are slash commands).

- **/start** (command, actor: user, command: /start) — Open the main menu
- **/yo** (command, actor: user, command: /yo) — Trigger the bot to send 'ыоыоы'
- **Unknown command** (button, actor: user) — Trigger help message for unknown inputs

## Flows

### Send yo message
_Trigger:_ /yo

1. Receive /yo command
2. Send 'ыоыоы' message

_Data touched:_ User

### Handle unknown command
_Trigger:_ Unknown text/command

1. Receive unknown input
2. Send help message: 'Используйте /yo — бот отправит "ыоыоы".'

_Data touched:_ User

## Data entities

Durable data (must survive a restart) uses the toolkit's persistent store, never in-memory maps.

- **User** _(retention: none)_ — Telegram account that interacts with the bot
  - fields: Telegram user ID, Command count (optional)

## Integrations

- **Telegram** (required) — Bot API messaging
Call external APIs against their real contract (correct endpoints, ids, params); credentials from env. Do not fake responses.

## Owner controls

- Change the command name
- Enable command count tracking
- Change the message text

## Permissions & privacy

- Bot only stores Telegram user ID if command count tracking is enabled
- Bot respects Telegram privacy settings and does not collect additional user data

## Edge cases

- User sends multiple /yo commands in quick succession
- Bot is used in a group without mentioning the bot
- User sends non-Russian text or commands

## Required tests

- Verify /yo command sends 'ыоыоы' message
- Verify help message is sent for unknown commands
- Verify bot behavior in groups follows Telegram command addressing rules

## Assumptions

- Command name is /yo
- Message text is 'ыоыоы'
- No analytics or usage storage by default
