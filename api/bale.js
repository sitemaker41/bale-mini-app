
const lessons = [
  "زیست",
  "فلسفه",
  "هندسه",
  "کامپیوتر",
  "هوش‌مصنوعی",
  "جبر",
  "فیزیک",
  "ریاضی",
  "معارف",
  "هوش‌دیجیتال",
  "دفاعی",
  "عربی",
  "ادبیات",
  "شیمی",
  "تاریخ",
  "کشکول",
  "اجتماعی",
];



const notes = [
  // دانیال ایمان‌پور
  {
    lesson: "ریاضی",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:8056274477688364803:0:edd339a770e88536a774aec758f5333941ccebbf70595ac30b801e425a85b34c542e9b185f146d933edc10faa2b12f059decd1877e3492c2"
  },
  {
    lesson: "فیزیک",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:-4146678271175024895:0:9ce4f9f7c4c2cc5a7d70819e7f5e740e41ccebbf70595ac30b801e425a85b34c542e9b185f146d933edc10faa2b12f059decd1877e3492c2"
  },
  {
    lesson: "زیست",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:5752513454950457090:0:ecbfeb8f03d3707d9bb9b78f24a5a10e1109a896726dfe261ae4bf3a100416fb6ec85560251c211f83fec623fa77d3b09335c4990847e3f7"
  },
  {
    lesson: "عربی",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:1350469444703493888:0:a3ae9f5fe4d57d269bb9b78f24a5a10e1109a896726dfe261ae4bf3a100416fb6ec85560251c211f83fec623fa77d3b09335c4990847e3f7"
  },
  {
    lesson: "هوش‌دیجیتال",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:100885358851792642:0:ad5e88c73fe1d86b3340fec8065d7ebcad82fce038490b31f3318fbc66892495316759b957c1f6a0356b97232c6a25a191b45472b18a53963ec610bf5b080b001a9ec6f7595b78a8"
  },

  // متین نجفی
  {
    lesson: "شیمی",
    author: "متین نجفی",
    fileId: "1082435463:-9045749625149776128:0:fcded9183cc2ea80b383486605e8c98d698a3984f85a74ffdc80035c96146183c75e586317a614ef"
  },
  {
    lesson: "زیست",
    author: "متین نجفی",
    fileId: "1082435463:-2617251699716055296:0:ecbfeb8f03d3707db383486605e8c98d698a3984f85a74ffdc80035c96146183c75e586317a614ef"
  },
  {
    lesson: "فیزیک",
    author: "متین نجفی",
    fileId: "1082435463:5160977978452614913:0:9ce4f9f7c4c2cc5a861def8d437f3b76b814f2c359cb0e6d553bcd644d0503959207a2665475629f"
  },
  {
    lesson: "ادبیات",
    author: "متین نجفی",
    fileId: "1082435463:2593189506653888257:0:7566a938b4eeaf7b82f0370f118db99fe0d41201c88847850200d257bf5de59c586225cee9e14318"
  },
  {
    lesson: "دفاعی",
    author: "متین نجفی",
    fileId: "1082435463:3536285623401455361:0:9749843051de13044186dabffb2e3d7bb814f2c359cb0e6d553bcd644d0503959207a2665475629f"
  },
  {
    lesson: "تاریخ",
    author: "متین نجفی",
    fileId: "1082435463:8608167123985047296:0:9f7f1411ca4da2890354193408b61025b814f2c359cb0e6d553bcd644d0503959207a2665475629f"
  },
  {
    lesson: "ریاضی",
    author: "متین نجفی",
    fileId: "1082435463:8474416277654609666:0:edd339a770e885364186dabffb2e3d7bb814f2c359cb0e6d553bcd644d0503959207a2665475629f"
  },
  {
    lesson: "هوش‌دیجیتال",
    author: "متین نجفی",
    fileId: "1082435463:-3356527344758743293:0:ad5e88c73fe1d86b3340fec8065d7ebcad82fce038490b31ec41f5f1bc2524a85c58cf41daaf595a50a9ae7b1a02bf079335c4990847e3f7"
  },
  {
    lesson: "کشکول",
    author: "متین نجفی",
    fileId: "1082435463:2118299302801972992:0:494aeac20619830279e2f977fa345c67b814f2c359cb0e6d553bcd644d0503959207a2665475629f"
  },
  {
    lesson: "هوش‌مصنوعی",
    author: "متین نجفی",
    fileId: "1082435463:3825011146154516227:0:ad5e88c73fe1d86bb21986d00a23dea28fc8a110ff1a0ad2d5ed460d994bd599b6d35658944bb4b648ed0f88580f8994"
  },
  {
    lesson: "فلسفه",
    author: "متین نجفی",
    fileId: "1082435463:-9096703254241075456:0:c42c1f6aca4995302106c498fc78b1b7b814f2c359cb0e6d553bcd644d0503959207a2665475629f"
  },
  {
    lesson: "عربی",
    author: "متین نجفی",
    fileId: "1082435463:-8118836888192213247:0:a3ae9f5fe4d57d26b383486605e8c98d698a3984f85a74ffdc80035c96146183c75e586317a614ef"
  },
  {
    lesson: "اجتماعی",
    author: "متین نجفی",
    fileId: "1082435463:-7098518778184655101:0:99a16bbd34814072340a2c54b4f8b5770ea1a38fec3c8a92e7ad5c137f9cb75d20f4a53e0db6042d1a9ec6f7595b78a8"
  },

  // ایلیا محسنی‌فر
  {
    lesson: "ریاضی",
    author: "ایلیا محسنی‌فر",
    fileId: "1082435463:-1838855852845490429:0:edd339a770e8853612f5cff6c1e18ceeddf0fd7636b9631b77c22897ac3ef709329bf9db5514d7b29207a2665475629f"
  },
  {
    lesson: "هندسه",
    author: "ایلیا محسنی‌فر",
    fileId: "1082435463:-2913611323143020800:0:9e602188365d29cfaa54a558ad0b3c04ddf0fd7636b9631b77c22897ac3ef709329bf9db5514d7b29207a2665475629f"
  },
  {
    lesson: "شیمی",
    author: "ایلیا محسنی‌فر",
    fileId: "1082435463:5783776064866033408:0:fcded9183cc2ea803f7eefe6a86fdc937e344ab3c339ed20c5b28564f0f393ffa718dd5404c3b735c75e586317a614ef"
  },
  {
    lesson: "زیست",
    author: "ایلیا محسنی‌فر",
    fileId: "1082435463:-8111887039821766910:0:ecbfeb8f03d3707d3f7eefe6a86fdc937e344ab3c339ed20c5b28564f0f393ffa718dd5404c3b735c75e586317a614ef"
  },
  {
    lesson: "جبر",
    author: "ایلیا محسنی‌فر",
    fileId: "1082435463:-1680087459085345023:0:48bf390719c1891e5861a9edb60c327fe7af10ec697e61952a36a95da6ac38f9ec6a9ad219d681dd1a9ec6f7595b78a8"
  },
  {
    lesson: "کامپیوتر",
    author: "ایلیا محسنی‌فر",
    fileId: "1082435463:4703881811050110723:0:849923ebc03cadde25c3a983457e9eb43f7eefe6a86fdc937e344ab3c339ed20c5b28564f0f393ffa718dd5404c3b735c75e586317a614ef"
  },
  {
    lesson: "فلسفه",
    author: "ایلیا محسنی‌فر",
    fileId: "1082435463:2328471830742441729:0:c42c1f6aca499530aa54a558ad0b3c04ddf0fd7636b9631b77c22897ac3ef709329bf9db5514d7b29207a2665475629f"
  },
  {
    lesson: "عربی",
    author: "ایلیا محسنی‌فر",
    fileId: "1082435463:8062607412560076544:0:a3ae9f5fe4d57d263f7eefe6a86fdc937e344ab3c339ed20c5b28564f0f393ffa718dd5404c3b735c75e586317a614ef"
  }
];



module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).json({ ok: true });
  }

  const token = process.env.BALE_BOT_TOKEN;

  if (!token) {
    console.error("ERROR|BALE_BOT_TOKEN is missing");
    return res.status(500).json({ ok: false });
  }

  // ارتباط با API بله همراه با ثبت جزئیات خطا
  const api = async (method, body) => {
    const url = `https://tapi.bale.ai/bot${token}/${method}`;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      });

      const raw = await response.text();

      let result;

      try {
        result = JSON.parse(raw);
      } catch {
        result = {
          ok: false,
          description: "Invalid JSON response"
        };
      }

      if (!response.ok || result.ok === false) {
        console.error(
          "BALE_RESPONSE_ERROR|" +
          method +
          "|HTTP=" +
          response.status +
          "|BODY=" +
          raw.slice(0, 1000)
        );
      }

      return result;
    } catch (error) {
      console.error(
        "BALE_NETWORK_ERROR|" +
        method +
        "|NAME=" +
        error.name +
        "|MESSAGE=" +
        error.message +
        "|CAUSE=" +
        String(error.cause || "")
      );

      return {
        ok: false,
        description: error.message
      };
    }
  };

  const sendMessage = (chatId, text, keyboard) => {
    const body = {
      chat_id: chatId,
      text: text
    };

    if (keyboard) {
      body.reply_markup = {
        inline_keyboard: keyboard
      };
    }

    return api("sendMessage", body);
  };

  // ساخت منوی درس‌ها
  const lessonKeyboard = () => {
    const keyboard = [];

    for (let i = 0; i < lessons.length; i += 2) {
      const row = [
        {
          text: lessons[i],
          callback_data: "lesson:" + i
        }
      ];

      if (i + 1 < lessons.length) {
        row.push({
          text: lessons[i + 1],
          callback_data: "lesson:" + (i + 1)
        });
      }

      keyboard.push(row);
    }

    return keyboard;
  };

  // ساخت منوی نویسندگان هر درس
  const authorKeyboard = (lesson) => {
    const keyboard = [];
    const seen = new Set();

    for (let i = 0; i < notes.length; i++) {
      if (
        notes[i].lesson === lesson &&
        !seen.has(notes[i].author)
      ) {
        seen.add(notes[i].author);

        keyboard.push([
          {
            text: notes[i].author,
            callback_data: "note:" + i
          }
        ]);
      }
    }

    keyboard.push([
      {
        text: "⬅️ بازگشت به درس‌ها",
        callback_data: "back"
      }
    ]);

    return keyboard;
  };

  const showLessons = (chatId) => {
    return sendMessage(
      chatId,
      "📚 جزوات دانشکده۴۱\n\nدرس موردنظر را انتخاب کن:",
      lessonKeyboard()
    );
  };

  try {
    const update = req.body;

    // پردازش کلیک دکمه‌ها
    const query = update?.callback_query;

    if (query) {
      const chatId = query.message?.chat?.id;
      const data = query.data || "";

      await api("answerCallbackQuery", {
        callback_query_id: query.id
      });

      if (!chatId) {
        return res.status(200).json({ ok: true });
      }

      // بازگشت به منوی درس‌ها
      if (data === "back") {
        await showLessons(chatId);
        return res.status(200).json({ ok: true });
      }

      // انتخاب درس
      if (data.startsWith("lesson:")) {
        const lessonIndex = Number(data.split(":")[1]);
        const lesson = lessons[lessonIndex];

        if (!lesson) {
          await sendMessage(chatId, "این درس پیدا نشد.");
          return res.status(200).json({ ok: true });
        }

        const hasNotes = notes.some(
          (note) => note.lesson === lesson
        );

        if (!hasNotes) {
          await sendMessage(
            chatId,
            "هنوز جزوه‌ای برای این درس ثبت نشده است.",
            [[
              {
                text: "⬅️ بازگشت به درس‌ها",
                callback_data: "back"
              }
            ]]
          );

          return res.status(200).json({ ok: true });
        }

        await sendMessage(
          chatId,
          "📚 درس " + lesson + "\n\nنویسنده را انتخاب کن:",
          authorKeyboard(lesson)
        );

        return res.status(200).json({ ok: true });
      }

      // ارسال جزوه انتخاب‌شده
      if (data.startsWith("note:")) {
        const noteIndex = Number(data.split(":")[1]);
        const note = notes[noteIndex];

        if (!note) {
          await sendMessage(chatId, "این جزوه پیدا نشد.");
          return res.status(200).json({ ok: true });
        }

        const result = await api("sendDocument", {
          chat_id: chatId,
          document: note.fileId,
          caption:
            "📚 درس " + note.lesson +
            "\nنویسنده: " + note.author +
            "\nجزوات هفته اول تا دهم"
        });

        if (!result.ok) {
          await sendMessage(
            chatId,
            "❌ ارسال جزوه ناموفق بود. لطفاً کمی بعد دوباره تلاش کن."
          );
        }

        return res.status(200).json({ ok: true });
      }

      return res.status(200).json({ ok: true });
    }

    // دریافت پیام عادی یا پست کانال
    const message = update?.message || update?.channel_post;

    if (!message) {
      return res.status(200).json({ ok: true });
    }

    // ثبت فایل‌های ارسالی به کانال آرشیو
    if (message.document) {
      const file = message.document;

      console.log(
        "NOTE|" +
        (file.file_name || "unknown") +
        "|" +
        file.file_id
      );
    }

    // پست کانال منوی ربات را فعال نمی‌کند
    if (update?.channel_post) {
      return res.status(200).json({ ok: true });
    }

    const chatId = message.chat?.id;
    const text = (message.text || "").trim();

    if (!chatId) {
      return res.status(200).json({ ok: true });
    }

    // شروع ربات یا راهنما
    if (text === "/start" || text === "/help") {
      await showLessons(chatId);
    }

    return res.status(200).json({ ok: true });

  } catch (error) {
    console.error(
      "HANDLER_ERROR|" +
      error.name +
      "|" +
      error.message
    );

    return res.status(200).json({ ok: true });
  }
};
