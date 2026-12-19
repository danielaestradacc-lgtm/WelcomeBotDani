import { App } from "@slack/bolt";
import {config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Hi dear <@${event.user}>! Ready for some threads and stitches? Hope you have lots of fun and new partches :)`);
        }
    });

    app.message('coffee', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
        await say(`This is for you <@${message.user}>. ☕Un cafecito, riquito, riguito🌟. 😁Una sonrisita, bonita, bonita🌟.`);
        }
    });

    app.message('porque yo soy el 6 de tu 7', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
        await say(`y yo soy el 7 de tu 6 😝👽🫰`);
        }
    });

    app.command('/sparkles', async ({ command, ack, say}) => {
        await ack();
        await say(`✨🌟💫🌠🌌🌈✨🌟💫🌠🌌🌈✨🌟💫🌠🌌🌈✨🌟💫🌠🌌🌈✨🌟💫🌠🌌🌈✨`);
    })

    await app.start(process.env.PORT || 3000);

    app.logger.info('Botony is running');
})();