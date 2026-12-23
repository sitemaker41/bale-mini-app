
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

const TERM_NOTICE =
  "📚 مجموعه جزوات ترم اول سال تحصیلی نهم";

const notes = [

  // دانیال ایمان‌پور

  {
    lesson: "هندسه",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:1039964710564601601:0:9e602188365d29cf7db55e9a40a24df78e2a7020118506f2396c6937047d5dcd1a9ec6f7595b78a8"
  },
  {
    lesson: "فیزیک",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:1109038312321785603:0:9ce4f9f7c4c2cc5ac7e8f08672a510658e2a7020118506f2396c6937047d5dcd1a9ec6f7595b78a8"
  },
  {
    lesson: "ریاضی",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:-2288942818085626110:0:edd339a770e88536ed9ab9dd798d57808e2a7020118506f2396c6937047d5dcd1a9ec6f7595b78a8"
  },
  {
    lesson: "ادبیات",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:-4953965753876537597:0:7566a938b4eeaf7b82f0370f118db99fe0b0f8b69740261a5b97e2ccf66b87a7e9c75e586317a614ef"
  },
  {
    lesson: "شیمی",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:-8944115658397507839:0:fcded9183cc2ea80589ea94e51dace4770df3202bc9ee90098e6e8300af569c3"
  },
  {
    lesson: "زیست",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:1944529600671260417:0:ecbfeb8f03d3707d589ea94e51dace4770df3202bc9ee90098e6e8300af569c3"
  },
  {
    lesson: "جبر",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:7272471687034707712:0:86bfb31ccaa1c696b9a9feaaa38a55178e91ad7acf039ca39207a2665475629f"
  },
  {
    lesson: "عربی",
    author: "دانیال ایمان‌پور",
    fileId: "1082435463:-7844614767064703232:0:a3ae9f5fe4d57d26589ea94e51dace4770df3202bc9ee90098e6e8300af569c3"
  },
  {
    lesson: "هوش‌دیجیتال",
    author: "دانیال ایمان‌پور",
    part: "بخش اول",
    fileId: "1082435463:6227766554684235522:0:ad5e88c73fe1d86b3340fec8065d7ebc7766e077e95e6d245640b1b49c09a5732896119efaf420de861ec66ab2ac389a65bb17ff5cea3978c5cdc1d48aeb8019fe0bf773e80c6e89"
  },
  {
    lesson: "هوش‌دیجیتال",
    author: "دانیال ایمان‌پور",
    part: "بخش دوم",
    fileId: "1082435463:-1259944578281824510:0:ad5e88c73fe1d86b3340fec8065d7ebc7766e077e95e6d245640b1b49c09a5732896119efaf420de861ec66ab2ac389a65bb17ff5cea3978c5cdc1d48aeb80190e0bf15a1ff5d2d9"
  },


  // متین بسطامی

  {
    lesson: "ریاضی",
    author: "متین بسطامی",
    fileId: "1082435463:1955445285645459200:0:edd339a770e88536ed9ab9dd798d57808e2a7020118506f2396c6937047d5dcd1a9ec6f7595b78a8"
  },
  {
    lesson: "هندسه",
    author: "متین بسطامی",
    fileId: "1082435463:8892317270704856834:0:9e602188365d29cf7db55e9a40a24df78e2a7020118506f2396c6937047d5dcd1a9ec6f7595b78a8"
  },
  {
    lesson: "فیزیک",
    author: "متین بسطامی",
    fileId: "1082435463:-7093135167744499967:0:9ce4f9f7c4c2cc5ac7e8f08672a510658e2a7020118506f2396c6937047d5dcd1a9ec6f7595b78a8"
  },
  {
    lesson: "تاریخ",
    author: "متین بسطامی",
    fileId: "1082435463:962818268094996227:0:9f7f1411ca4da289266dc76ddde2f9298e2a7020118506f2396c6937047d5dcd1a9ec6f7595b78a8"
  },
  {
    lesson: "زیست",
    author: "متین بسطامی",
    fileId: "1082435463:1600338830135533315:0:ecbfeb8f03d3707d589ea94e51dace4770df3202bc9ee90098e6e8300af569c3"
  },
  {
    lesson: "جبر",
    author: "متین بسطامی",
    fileId: "1082435463:-4571605474809471232:0:86bfb31ccaa1c696b9a9feaaa38a55178e91ad7acf039ca39207a2665475629f"
  },
  {
    lesson: "ادبیات",
    author: "متین بسطامی",
    fileId: "1082435463:-6238501951219425534:0:7566a938b4eeaf7b82f0370f118db99fe0b0f8b69740261a5b97e2ccf66b87a7e9c75e586317a614ef"
  },
  {
    lesson: "هوش‌مصنوعی",
    author: "متین بسطامی",
    fileId: "1082435463:-6016902243425509629:0:ad5e88c73fe1d86bb21986d00a23dea241df4fc1a864b0d3d46b17b487a6a8bfb65038211013f7349decd1877e3492c2"
  },

  // ایلیا محسنی‌فر

  {
    lesson: "فیزیک",
    author: "ایلیا محسنی‌فر",
    fileId: "1082435463:-8572551705603924224:0:9ce4f9f7c4c2cc5ac7e8f08672a510658e2a7020118506f2396c6937047d5dcd1a9ec6f7595b78a8"
  },
  {
    lesson: "هندسه",
    author: "ایلیا محسنی‌فر",
    fileId: "1082435463:-6078845954142298365:0:9e602188365d29cf7db55e9a40a24df78e2a7020118506f2396c6937047d5dcd1a9ec6f7595b78a8"
  },
  {
    lesson: "جبر",
    author: "ایلیا محسنی‌فر",
    fileId: "1082435463:-378421755450089725:0:86bfb31ccaa1c696b9a9feaaa38a55178e91ad7acf039ca39207a2665475629f"
  },
  {
    lesson: "زیست",
    author: "ایلیا محسنی‌فر",
    fileId: "1082435463:-4640066476186198269:0:ecbfeb8f03d3707d589ea94e51dace4770df3202bc9ee90098e6e8300af569c3"
  },
  {
    lesson: "شیمی",
    author: "ایلیا محسنی‌فر",
    fileId: "1082435463:-751843530295140607:0:fcded9183cc2ea80589ea94e51dace4770df3202bc9ee90098e6e8300af569c3"
  },
  {
    lesson: "فلسفه",
    author: "ایلیا محسنی‌فر",
    fileId: "1082435463:5239921165065461507:0:c42c1f6aca4995307db55e9a40a24df78e2a7020118506f2396c6937047d5dcd1a9ec6f7595b78a8"
  },
  {
    lesson: "عربی",
    author: "ایلیا محسنی‌فر",
    fileId: "1082435463:6463339016502255363:0:a3ae9f5fe4d57d26589ea94e51dace4770df3202bc9ee90098e6e8300af569c3"
  },


  // متین نجفی

  {
    lesson: "فیزیک",
    author: "متین نجفی",
    fileId: "1082435463:8063464371735699203:0:9ce4f9f7c4c2cc5ac7e8f08672a510658e2a7020118506f2396c6937047d5dcd1a9ec6f7595b78a8"
  },
  {
    lesson: "ریاضی",
    author: "متین نجفی",
    fileId: "1082435463:5651027619289308929:0:edd339a770e88536ed9ab9dd798d57808e2a7020118506f2396c6937047d5dcd1a9ec6f7595b78a8"
  },
  {
    lesson: "ادبیات",
    author: "متین نجفی",
    fileId: "1082435463:4014666382462426883:0:7566a938b4eeaf7b82f0370f118db99fe0b0f8b69740261a5b97e2ccf66b87a7e9c75e586317a614ef"
  },
  {
    lesson: "تاریخ",
    author: "متین نجفی",
    fileId: "1082435463:-7681748467347808509:0:9f7f1411ca4da289266dc76ddde2f9298e2a7020118506f2396c6937047d5dcd1a9ec6f7595b78a8"
  },
  {
    lesson: "هوش‌دیجیتال",
    author: "متین نجفی",
    fileId: "1082435463:1806834446964104963:0:ad5e88c73fe1d86bcb882c4783545ab3e909f3c0f4c6e883a405ec413241bfe50de2e82b5e9e2d930"
  },
  {
    lesson: "دفاعی",
    author: "متین نجفی",
    fileId: "1082435463:-4932899412129210624:0:9749843051de1304ed9ab9dd798d57808e2a7020118506f2396c6937047d5dcd1a9ec6f7595b78a8"
  },
  {
    lesson: "زیست",
    author: "متین نجفی",
    fileId: "1082435463:-4111974981055668477:0:ecbfeb8f03d3707d589ea94e51dace4770df3202bc9ee90098e6e8300af569c3"
  },
  {
    lesson: "شیمی",
    author: "متین نجفی",
    fileId: "1082435463:-4531237778841002240:0:fcded9183cc2ea80589ea94e51dace4770df3202bc9ee90098e6e8300af569c3"
  },
  {
    lesson: "هندسه",
    author: "متین نجفی",
    fileId: "1082435463:3559164364575219457:0:9e602188365d29cf7db55e9a40a24df78e2a7020118506f2396c6937047d5dcd1a9ec6f7595b78a8"
  },
  {
    lesson: "معارف",
    author: "متین نجفی",
    fileId: "1082435463:6951420702527397635:0:67fe9217776afb6f6ae364887af858748e2a7020118506f2396c6937047d5dcd1a9ec6f7595b78a8"
  },
  {
    lesson: "جبر",
    author: "متین نجفی",
    fileId: "1082435463:-6681925773521969406:0:86bfb31ccaa1c696b9a9feaaa38a55178e91ad7acf039ca39207a2665475629f"
  },
  {
    lesson: "عربی",
    author: "متین نجفی",
    fileId: "1082435463:3032558854499933953:0:a3ae9f5fe4d57d26589ea94e51dace4770df3202bc9ee90098e6e8300af569c3"
  },
  {
    lesson: "هوش‌مصنوعی",
    author: "متین نجفی",
    fileId: "1082435463:5940821600308633346:0:ad5e88c73fe1d86b21986d00a23dea28fc8a110ff1a0ad2d5ed460d994bd599b6d35658944bb4b648ed0f88580f8994"
  },
  {
    lesson: "اجتماعی",
    author: "متین نجفی",
    fileId: "1082435463:4891598160430898944:0:99a16bbd348140725eed3b5bd6acb180b9a9feaaa38a55178e91ad7acf039ca39207a2665475629f"
  },
  {
    lesson: "کامپیوتر",
    author: "متین نجفی",
    fileId: "1082435463:6581702423721877248:0:849923ebc03cadde25c3a983457e9eb4589ea94e51dace4770df3202bc9ee90098e6e8300af569c3"
  },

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


  // ساخت منوی فایل‌ها و نویسندگان هر درس
  const authorKeyboard = (lesson) => {
    const keyboard = [];

    for (let i = 0; i < notes.length; i++) {
      if (notes[i].lesson === lesson) {
        const buttonText = notes[i].part
          ? notes[i].author + " - " + notes[i].part
          : notes[i].author;

        keyboard.push([
          {
            text: buttonText,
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


  // نمایش منوی اصلی
  const showLessons = (chatId) => {
    return sendMessage(
      chatId,
      `${TERM_NOTICE}\n\nدرس موردنظر را انتخاب کنید:`,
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

      // تست موقت ارتباط با API بله
      if (text === "/testapi") {
        const test = await api("getMe", {});
      
        console.log(
          "BALE_GETME_TEST|" +
          JSON.stringify({
            ok: test.ok,
            description: test.description,
            username: test.result?.username
          })
        );
      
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
            `${TERM_NOTICE}\n\nبرای این درس هنوز جزوه‌ای ثبت نشده است.`,
            [[
              {
                text: "⬅️ بازگشت به لیست درس‌ها",
                callback_data: "back"
              }
            ]]
          );

          return res.status(200).json({ ok: true });
        }

        await sendMessage(
          chatId,
          `${TERM_NOTICE}\n\n📚 درس ${lesson}\n\nنویسنده موردنظر را انتخاب کنید:`,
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
            TERM_NOTICE +
            "\n\n📖 درس: " + note.lesson +
            "\n✍️ نویسنده: " + note.author +
            (note.part ? "\n📑 " + note.part : "")
        });

        if (!result.ok) {
          await sendMessage(
            chatId,
            "❌ ارسال جزوه ناموفق بود. لطفاً کمی بعد دوباره تلاش کنید."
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
