require("dotenv").config();

const { App } = require ("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/jolly-advent", async ({command,ack,respond}) => {
  await ack();
  await respond({
    text : `_Nyaa~~_ I am Jolly Advent :hii: A welcome bot by <@U0AE3R4FR3R> :yay:\nHeads Up I only welcome people during the holidays :3c: (My other functionalities work just as fine any day of the year :thumbs-up:)`
  });
});

(async () => {
  await app.start();
  console.log("bot is running!");
})();