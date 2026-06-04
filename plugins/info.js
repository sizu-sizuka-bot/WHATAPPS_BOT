const os = require('os');

module.exports = {
  config: {
    name: 'info',
    aliases: ['about', 'admininfo', 'serverinfo'],
    permission: 0,
    prefix: 'both',
    categorie: 'Utilities',
    credit: 'Developed by Mohammad Nayan',
    usages: [`${global.config.PREFIX}info - Show admin and server information.`],
  },
  start: async ({ event, api, message }) => {
    try {
      const uptimeSeconds = process.uptime();
      const uptime = new Date(uptimeSeconds * 1000).toISOString().substr(11, 8);

      const adminListText =
        global.config.admin.length > 0
          ? global.config.admin
              .map((id, i) => `${i + 1}. @${id.split('@')[0]}`)
              .join('\n')
          : 'No admins found.';

      const infoMessage = `
╔═══━━━─ • ─━━━═══╗
    ✨ 𝗢𝗪𝗡𝗘𝗥 𝗜𝗡𝗙𝗢 ✨
╚═══━━━─ • ─━━━═══╝

👑 𝗢𝗪𝗡𝗘𝗥        : 𝗙𝗔𝗥𝗛𝗔𝗡 𝗞𝗛𝗔𝗡
🤖 𝗕𝗢𝗧 𝗡𝗔𝗠𝗘     : 𝗦𝗜𝗭𝗨𝗞𝗔
☪️ 𝗥𝗘𝗟𝗜𝗚𝗜𝗢𝗡     : 𝗜𝗦𝗟𝗔𝗠
🎂 𝗔𝗚𝗘          : 𝟮𝟬
🚹 𝗚𝗘𝗡𝗗𝗘𝗥       : 𝗠𝗔𝗟𝗘
━━━━━━━━━━━━━━━━━━
📱 𝗪𝗛𝗔𝗧𝗦𝗔𝗣𝗣 :
🔗 wa.me/+8801934640061

🏠 𝗔𝗗𝗗𝗥𝗘𝗦𝗦 :
📍 𝗖𝗵𝘂𝗮𝗱𝗮𝗻𝗴𝗮, 𝗕𝗮𝗻𝗴𝗹𝗮𝗱𝗲𝘀𝗵

💞 𝗥𝗘𝗟𝗔𝗧𝗜𝗢𝗡𝗦𝗛𝗜𝗣 :
💚 𝗦𝗶𝗻𝗴𝗹𝗲

💼 𝗪𝗢𝗥𝗞 :
🧑‍🔧 𝗝𝗼𝗯
━━━━━━━━━━━━━━━━━━
😽 𝗦𝗧𝗔𝗧𝗨𝗦 😽

➤ আমি ভদ্র, বেয়াদব দুটোই..! 🥱✌️

➤ তুমি যেটা 𝗗𝗲𝘀𝗲𝗿𝘃𝗲 করো,
   আমি সেটাই দেখাবো..! 😎🔥
\`\`\`
━━━━━━━━━━━━━━━━━━
🤖 𝗦𝗜𝗭𝗨𝗞𝗔 𝗕𝗢𝗧 𝗦𝗬𝗦𝗧𝗘𝗠

🖥️ 𝗣𝗹𝗮𝘁𝗳𝗼𝗿𝗺     : ${os.platform()}
⚙️ 𝗖𝗣𝗨          : ${os.cpus()[0].model}
🟢 𝗡𝗼𝗱𝗲.𝗷𝘀      : ${process.version}
⏰ 𝗨𝗽𝘁𝗶𝗺𝗲       : ${uptime}
💾 𝗧𝗼𝘁𝗮𝗹 𝗠𝗲𝗺𝗼𝗿𝘆 : ${(os.totalmem() / (1024 ** 3)).toFixed(2)} 𝗚𝗕
📊 𝗙𝗿𝗲𝗲 𝗠𝗲𝗺𝗼𝗿𝘆  : ${(os.freemem() / (1024 ** 3)).toFixed(2)} 𝗚𝗕
━━━━━━━━━━━━━━━━━━
💖 𝗧𝗵𝗮𝗻𝗸𝘀 𝗙𝗼𝗿 𝗨𝘀𝗶𝗻𝗴 💖
      🌸 𝗦𝗜𝗭𝗨𝗞𝗔 𝗕𝗢𝗧 🌸
━━━━━━━━━━━━━━━━━━
\`\`\``;

      await api.sendMessage(
            event.threadId,
            { image: { url: "https://i.imgur.com/vWIuNpc.jpeg" }, caption: infoMessage || '' },
            { quoted: event.message }
          );;
    } catch (error) {
      console.error(error);
      await api.sendMessage(event.threadId, '❌ An error occurred while fetching info.', { quoted: event.message });
    }
  },
};
