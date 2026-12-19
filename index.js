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

app.event("member_joined_channel", async ({event,client}) => {
  if (event.channel === `C0CU66GBXLZ`) {
    await client.chat.postMessage ({
      channel : event.channel,
      text: `*WELCOME TO <#C0CU66GBXLZ>* :sho: <@${event.user}> :hii:\n_HAPPY HOLIDAYS :3c:_ I replace the baguette slackbot for welcomes during the winter breaks :happi:\n\nAnyways feel free to check out the rules too!`
    })
  }
  else{
    await client.chat.postEphemeral ({
      channel : event.channel,
      text: `:hii: _*Welcome to <#${event.channel}>*_ :3c:\n<@U0CU3UF36HG> was added to this channel but not configured :thinkies: Consider letting the channel managers know! :yay:`
    });
  };
});

app.message(/Jolly/i, async ({message,say}) => {
  try {
    await say ({
      text: `_I am pretty jolly this time of the year :happi:_`
    });
  }
  catch (err) {
    console.log(err);
    await say ({
      text: "<@U0CU3UF36HG> wanted to make a joke on how jolly it was but failed so.... :pf:"
    });
  }
});

(async () => {
  await app.start();
  console.log("bot is running!");
})();