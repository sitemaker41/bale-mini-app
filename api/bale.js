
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
  // =========================
  // دانیال ایمان‌پور
  // =========================

  {
    lesson: "ادبیات",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:9196471871084568323:0:7566a938b4eeaf7b50cea2b3c8862b00e26e1734e6dd9e18f03635fc5154e9da861ec66ab2ac389a65bb17ff5cea3978eb946fa14eb2d4af"
  },
  {
    lesson: "جبر",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:-6245919187410870527:0:86bfb31ccaa1c6964d2f72e33cf6a874121ea43764db2c49b55527d32abf29aa91b45472b18a53963ec610bf5b080b001a9ec6f7595b78a8"
  },
  {
    lesson: "ریاضی",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:-4178629794687934718:0:edd339a770e8853676a48ec3000d2c1441ccebbf70595ac39b46cc86ea36e189a56389f5f0e2d3545109933f174e16129207a2665475629f"
  },
  {
    lesson: "زیست",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:5173996752100269824:0:ecbfeb8f03d3707d7be99fdce886d04c1109a896726dfe26ec1e1cf555de409604a3c45edcb791cddcb78148fcdd094bc75e586317a614ef"
  },
  {
    lesson: "شیمی",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:-4044366783025504512:0:fcded9183cc2ea807be99fdce886d04c1109a896726dfe26ec1e1cf555de409604a3c45edcb791cddcb78148fcdd094bc75e586317a614ef"
  },
  {
    lesson: "عربی",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:-3597762629326856445:0:a3ae9f5fe4d57d267be99fdce886d04c1109a896726dfe26ec1e1cf555de409604a3c45edcb791cddcb78148fcdd094bc75e586317a614ef"
  },
  {
    lesson: "فیزیک",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:-8302077089979097342:0:9ce4f9f7c4c2cc5adcaca9957f1ca6d241ccebbf70595ac39b46cc86ea36e189a56389f5f0e2d3545109933f174e16129207a2665475629f"
  },
  {
    lesson: "هندسه",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:5381812661168643840:0:9e602188365d29cf0023cb12815d3b0241ccebbf70595ac39b46cc86ea36e189a56389f5f0e2d3545109933f174e16129207a2665475629f"
  },

  // =========================
  // متین نجفی
  // =========================

  {
    lesson: "اجتماعی",
    author: "متین نجفی",
    fileId: "1082435463:-1762494376877678846:0:99a16bbd34814072340a2c54b4f8b5770ea1a38fec3c8a92e7ad5c137f9cb75d20f4a53e0db6042d1a9ec6f7595b78a8"
  },
  {
    lesson: "ادبیات",
    author: "متین نجفی",
    fileId: "1082435463:-1637583752840929534:0:7566a938b4eeaf7b82f0370f118db99fe0d41201c88847850200d257bf5de59c586225cee9e14318"
  },
  {
    lesson: "تاریخ",
    author: "متین نجفی",
    fileId: "1082435463:-5826968907791917309:0:9f7f1411ca4da2890354193408b61025b814f2c359cb0e6d553bcd644d0503959207a2665475629f"
  },
  {
    lesson: "دفاعی",
    author: "متین نجفی",
    fileId: "1082435463:366385038254743297:0:9749843051de13044186dabffb2e3d7bb814f2c359cb0e6d553bcd644d0503959207a2665475629f"
  },
  {
    lesson: "ریاضی",
    author: "متین نجفی",
    fileId: "1082435463:-1436093325698851072:0:edd339a770e885364186dabffb2e3d7bb814f2c359cb0e6d553bcd644d0503959207a2665475629f"
  },
  {
    lesson: "زیست",
    author: "متین نجفی",
    fileId: "1082435463:-7052740655455002880:0:ecbfeb8f03d3707db383486605e8c98d698a3984f85a74ffdc80035c96146183c75e586317a614ef"
  },
  {
    lesson: "شیمی",
    author: "متین نجفی",
    fileId: "1082435463:5883518042139401987:0:fcded9183cc2ea80b383486605e8c98d698a3984f85a74ffdc80035c96146183c75e586317a614ef"
  },
  {
    lesson: "عربی",
    author: "متین نجفی",
    fileId: "1082435463:-6848471615130099968:0:a3ae9f5fe4d57d26b383486605e8c98d698a3984f85a74ffdc80035c96146183c75e586317a614ef"
  },
  {
    lesson: "فلسفه",
    author: "متین نجفی",
    fileId: "1082435463:608261690286481153:0:c42c1f6aca4995302106c498fc78b1b7b814f2c359cb0e6d553bcd644d0503959207a2665475629f"
  },
  {
    lesson: "فیزیک",
    author: "متین نجفی",
    fileId: "1082435463:8290927599574261506:0:9ce4f9f7c4c2cc5a861def8d437f3b76b814f2c359cb0e6d553bcd644d0503959207a2665475629f"
  },
  {
    lesson: "معارف",
    author: "متین نجفی",
    fileId: "1082435463:3160206862935793410:0:67fe9217776afb6fdfaa4bb52cfc17e8b814f2c359cb0e6d553bcd644d0503959207a2665475629f"
  },
  {
    lesson: "هندسه",
    author: "متین نجفی",
    fileId: "1082435463:-4702387534084563197:0:9e602188365d29cf2106c498fc78b1b7b814f2c359cb0e6d553bcd644d0503959207a2665475629f"
  },
  {
    lesson: "هوش‌دیجیتال",
    author: "متین نجفی",
    fileId: "1082435463:-2645364253991166206:0:ad5e88c73fe1d86b3340fec8065d7ebcad82fce038490b31ec41f5f1bc2524a85c58cf41daaf595a50a9ae7b1a02bf079335c4990847e3f7"
  },
  {
    lesson: "هوش‌مصنوعی",
    author: "متین نجفی",
    fileId: "1082435463:-8772743423922069759:0:ad5e88c73fe1d86bb21986d00a23dea28fc8a110ff1a0ad2d5ed460d994bd599b6d35658944bb4b648ed0f88580f8994"
  },
  {
    lesson: "کشکول",
    author: "متین نجفی",
    fileId: "1082435463:1326242060501524227:0:494aeac20619830279e2f977fa345c67b814f2c359cb0e6d553bcd644d0503959207a2665475629f"
  },
  {
    lesson: "جبر",
    author: "متین نجفی",
    fileId: "1082435463:-5457449088880402686:0:3f51d9a8c3eb8b9c679b6c7d103240ed33567b95ca6ccd1fb383486605e8c98d698a3984f85a74ffdc80035c96146183c75e586317a614ef"
  },

  // =========================
  // متین بسطامی
  // =========================

  {
    lesson: "ادبیات",
    author: "متین بسطامی",
    fileId: "1082435463:-2806197238272155902:0:7566a938b4eeaf7b82f0370f118db99fe0d41201c8884785534f551078919091705e7a9c9f4c5530c75e586317a614ef"
  },
  {
    lesson: "جبر",
    author: "متین بسطامی",
    fileId: "1082435463:5239012609568939776:0:48bf390719c1891e0ea1a38fec3c8a921f6dadc3f59b008ba390d7c71fb41fab9207a2665475629f"
  },
  {
    lesson: "ریاضی",
    author: "متین بسطامی",
    fileId: "1082435463:7757322241469259523:0:edd339a770e885364186dabffb2e3d7bb814f2c359cb0e6d0a04ff853412c2131bf0339030b1ab7e1a9ec6f7595b78a8"
  },
  {
    lesson: "زیست",
    author: "متین بسطامی",
    fileId: "1082435463:-4995082696243798269:0:ecbfeb8f03d3707db383486605e8c98d5f92a6fd3bec729a23cc5565be195dd4586225cee9e14318"
  },
  {
    lesson: "فیزیک",
    author: "متین بسطامی",
    fileId: "1082435463:-6585586177296163072:0:9ce4f9f7c4c2cc5a861def8d437f3b76b814f2c359cb0e6d0a04ff853412c2131bf0339030b1ab7e1a9ec6f7595b78a8"
  },
  {
    lesson: "هندسه",
    author: "متین بسطامی",
    fileId: "1082435463:-3798748189221118208:0:9e602188365d29cf2106c498fc78b1b7b814f2c359cb0e6d0a04ff853412c2131bf0339030b1ab7e1a9ec6f7595b78a8"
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
            "\nجزوات هفته اول تا پنجم"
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
