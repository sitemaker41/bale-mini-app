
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

// هشدار ثابت مربوط به جزوات هفته یازدهم
const WEEK_NOTICE =
  "⚠️ توجه مهم:\n" +
  "این جزوات فقط مربوط به هفته یازدهم هستند؛ " +
  "مجموعه کامل جزوات از هفته اول تا هفته یازدهم نیستند " +
  "و صرفاً مطالب هفته یازدهم را شامل می‌شوند.";


// فقط جزوات هفته یازدهم
const notes = [

  // دانیال ایمان‌پور

  {
    lesson: "هندسه",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:-2027018657622384896:0:51b41bf476de0a171923ee0a7df7f4c8b772226a9f0d352bc1182eab47ee3438c75e586317a614ef"
  },
  {
    lesson: "جبر",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:3465166373660204802:0:51b41bf476de0a171923ee0a7df7f4c8d266b215d8ed8944eb946fa14eb2d4af"
  },
  {
    lesson: "تاریخ",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:1578467644261277440:0:9f7f1411ca4da289fd29b03224d3169f41ccebbf70595ac30b801e425a85b34c542e9b185f146d933edc10faa2b12f059decd1877e3492c2"
  },
  {
    lesson: "اجتماعی",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:-5474037996106539261:0:99a16bbd34814072d4fa36441bec76249ec44181e0c46d894d2f72e33cf6a874121ea43764db2c499b780ee5e01a6978365d9914605b1e5dac128c8bb8ac660c"
  },
  {
    lesson: "زیست",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:-5541276808485331200:0:ecbfeb8f03d3707d7be99fdce886d04c1109a896726dfe261ae4bf3a100416fb6ec85560251c211f83fec623fa77d3b09335c4990847e3f7"
  },


  // متین بسطامی

  {
    lesson: "زیست",
    author: "متین بسطامی",
    fileId: "1082435463:5328098721929502467:0:ecbfeb8f03d3707d7c00fe7ece644a7f5f92a6fd3bec729a23cc5565be195dd4586225cee9e14318"
  },
  {
    lesson: "تاریخ",
    author: "متین بسطامی",
    fileId: "1082435463:-3102340015593152766:0:9f7f1411ca4da289b5a90f18f25130fbb814f2c359cb0e6d0a04ff853412c2131bf0339030b1ab7e1a9ec6f7595b78a8"
  },
  {
    lesson: "هوش‌مصنوعی",
    author: "متین بسطامی",
    fileId: "1082435463:6761390519238598401:0:ad5e88c73fe1d86bb21986d00a23dea241df4fc1a864b0d3d5ed460d994bd5991369ff991f6ece833e704b5c82d1c0b69decd1877e3492c2"
  },
  {
    lesson: "ریاضی",
    author: "متین بسطامی",
    fileId: "1082435463:7998286301936099073:0:edd339a770e885360a3ffee0ce76a3d4b814f2c359cb0e6d0a04ff853412c2131bf0339030b1ab7e1a9ec6f7595b78a8"
  },
  {
    lesson: "معارف",
    author: "متین بسطامی",
    fileId: "1082435463:6965041048165424899:0:67fe9217776afb6f0e2b73b038f1539ab814f2c359cb0e6d0a04ff853412c2131bf0339030b1ab7e1a9ec6f7595b78a8"
  },


  // متین نجفی

  {
    lesson: "تاریخ",
    author: "متین نجفی",
    fileId: "1082435463:8287982780024430337:0:9f7f1411ca4da289b5a90f18f25130fbb814f2c359cb0e6d553bcd644d0503959207a2665475629f"
  },
  {
    lesson: "شیمی",
    author: "متین نجفی",
    fileId: "1082435463:-3707765151628779774:0:fcded9183cc2ea807c00fe7ece644a7f698a3984f85a74ffdc80035c96146183c75e586317a614ef"
  },
  {
    lesson: "جبر",
    author: "متین نجفی",
    fileId: "1082435463:6133464481847975681:0:86bfb31ccaa1c696a35f5f93c6b233e7e7ad5c137f9cb75d20f4a53e0db6042d1a9ec6f7595b78a8"
  },
  {
    lesson: "هوش‌مصنوعی",
    author: "متین نجفی",
    fileId: "1082435463:5193521818646814465:0:ad5e88c73fe1d86b21986d00a23dea241df4fc1a864b0d3d5ed460d994bd599b6d35658944bb4b648ed0f88580f8994"
  },
  {
    lesson: "معارف",
    author: "متین نجفی",
    fileId: "1082435463:1782463092142251777:0:67fe9217776afb6f0e2b73b038f1539ab814f2c359cb0e6d553bcd644d0503959207a2665475629f"
  },
  {
    lesson: "زیست",
    author: "متین نجفی",
    fileId: "1082435463:-6109156164062732542:0:ecbfeb8f03d3707d7c00fe7ece644a7f698a3984f85a74ffdc80035c96146183c75e586317a614ef"
  },
  {
    lesson: "کشکول",
    author: "متین نجفی",
    fileId: "1082435463:-5719025980671516927:0:494aeac206198302a4fd627b7aeaab1ed771e937172f0159c8cbca60c04b154a9decd1877e3492c2"
  },
  {
    lesson: "فیزیک",
    author: "متین نجفی",
    fileId: "1082435463:7921797386557464320:0:9ce4f9f7c4c2cc5a5579f8cd8472714eb814f2c359cb0e6d553bcd644d0503959207a2665475629f"
  },
  {
    lesson: "هندسه",
    author: "متین نجفی",
    fileId: "1082435463:6004245218816237312:0:9e602188365d29cfbf201a3138217ad5b814f2c359cb0e6d553bcd644d0503959207a2665475629f"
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


  // نمایش منوی اصلی همراه با هشدار هفته یازدهم
  const showLessons = (chatId) => {
    return sendMessage(
      chatId,
      "📚 جزوات هفته یازدهم دانشکده۴۱\n\n" +
      WEEK_NOTICE +
      "\n\nدرس موردنظر را انتخاب کن:",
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
            "هنوز جزوه‌ای برای این درس در هفته یازدهم ثبت نشده است.\n\n" +
            WEEK_NOTICE,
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
          "📚 درس " + lesson +
          "\n\n" +
          WEEK_NOTICE +
          "\n\nنویسنده را انتخاب کن:",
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
            "📚 درس: " + note.lesson +
            "\nنویسنده: " + note.author +
            "\n\n" +
            WEEK_NOTICE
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
