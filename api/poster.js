module.exports = async function handler(req, res) {
    const posterToken = process.env.POSTER_API_TOKEN;
    const tgToken = process.env.TG_BOT_TOKEN;
    const tgChatId = process.env.TG_CHAT_ID;

    // 1. Автоматичне підтягування живого меню з фото і цінами прямо з Poster POS (коли власник дасть POSTER_API_TOKEN)
    if (req.method === "GET") {
        if (!posterToken) {
            return res.status(200).json({ livePoster: false });
        }
        try {
            const pRes = await fetch(`https://joinposter.com/api/menu.getProducts?token=${posterToken}`);
            const pData = await pRes.json();
            if (!pData.response) return res.status(200).json({ livePoster: false });

            const items = pData.response
                .filter((p) => p.hidden === "0")
                .map((p) => {
                    let rawPrice = 0;
                    if (p.price && typeof p.price === "object") {
                        const firstSpotPrice = Object.values(p.price)[0];
                        rawPrice = Math.round(Number(firstSpotPrice || 0) / 100);
                    }
                    return {
                        id: String(p.product_id),
                        posterId: Number(p.product_id),
                        cat: p.category_name || "Меню",
                        title: p.product_name,
                        price: rawPrice,
                        desc: p.ingredient_name || "",
                        img: p.photo_origin ? `https://joinposter.com${p.photo_origin}` : (p.photo ? `https://joinposter.com${p.photo}` : "")
                    };
                })
                .filter((i) => i.price > 0);

            return res.status(200).json({ livePoster: true, items });
        } catch (e) {
            return res.status(200).json({ livePoster: false });
        }
    }

    // 2. Прийом бронювання столика, передзамовлення або доставки (у Poster POS + Telegram адміну)
    if (req.method !== "POST") {
        return res.status(405).json({ ok: false, error: "Method not allowed" });
    }

    try {
        const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
        const {
            mode = "table",       // "table" | "delivery" | "pickup"
            name = "",
            phone = "",
            tableInfo = "",
            date = "",
            time = "",
            guests = "",
            address = "",
            comment = "",
            items = [],
            total = 0
        } = body;

        if (!name.trim() || !phone.trim()) {
            return res.status(400).json({ ok: false, error: "Вкажіть ім'я та телефон" });
        }

        // Якщо підключений POSTER_API_TOKEN і є страви в кошику — пробиваємо прямо на планшет каси Poster!
        let posterOrderId = null;
        if (posterToken && Array.isArray(items) && items.some((i) => i.posterId)) {
            try {
                const serviceMode = mode === "delivery" ? 3 : (mode === "pickup" ? 2 : 1);
                const orderComment = [
                    mode === "table" ? `БРОНЬ: ${tableInfo} (${date} о ${time}, ${guests})` : "",
                    comment
                ].filter(Boolean).join(" | ");

                const posterPayload = {
                    spot_id: 1,
                    phone: phone.trim(),
                    first_name: name.trim(),
                    service_mode: serviceMode,
                    comment: orderComment,
                    ...(mode === "delivery" && address ? { address: { street: address } } : {}),
                    products: items
                        .filter((i) => i.posterId)
                        .map((i) => ({ product_id: Number(i.posterId), count: Number(i.qty) }))
                };

                const pOrderRes = await fetch(`https://joinposter.com/api/incomingOrders.createIncomingOrder?token=${posterToken}`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(posterPayload)
                });
                const pOrderData = await pOrderRes.json();
                if (pOrderData && pOrderData.response && pOrderData.response.incoming_order_id) {
                    posterOrderId = pOrderData.response.incoming_order_id;
                }
            } catch (_) {}
        }

        // Відправляємо детальний чек адміністратору в Telegram
        if (tgToken && tgChatId) {
            const modeLabel =
                mode === "delivery" ? "🛵 ДОСТАВКА ДОДОМУ" :
                mode === "pickup" ? "🥡 САМОВИВІЗ" :
                (items.length > 0 ? "🪑 БРОНЬ СТОЛИКА + ПЕРЕДЗАМОВЛЕННЯ СТРАВ" : "🪑 БРОНЮВАННЯ СТОЛИКА");

            const lines = [
                `🍽️ КАФЕ «ДОМІНО» — ${modeLabel}`,
                ``,
                `👤 Гість: ${name.trim()}`,
                `📞 Телефон: ${phone.trim()}`
            ];

            if (mode === "table") {
                lines.push(`🪑 Місце: ${tableInfo || "Не вказано"}`);
                lines.push(`📅 Коли: ${date} о ${time} (${guests})`);
            } else if (mode === "delivery") {
                lines.push(`📍 Адреса доставки: ${address || "Уточнити за телефоном"}`);
                if (time) lines.push(`⏰ Бажаний час: ${time}`);
            } else {
                if (time) lines.push(`⏰ Час самовивозу: ${time}`);
            }

            if (comment) lines.push(`💬 Коментар: ${comment}`);

            if (Array.isArray(items) && items.length > 0) {
                lines.push(``, `🧾 ЗАМОВЛЕНІ СТРАВИ:`);
                items.forEach((i) => {
                    lines.push(`• ${i.title} × ${i.qty} шт. — ${i.price * i.qty} грн`);
                });
                lines.push(`💰 РАЗОМ: ${total} грн`);
            }

            if (posterOrderId) {
                lines.push(`✅ Пробито в касу Poster (Замовлення #${posterOrderId})`);
            }

            await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ chat_id: tgChatId, text: lines.join("\n") })
            });
        }

        return res.status(200).json({ ok: true, posterOrderId });
    } catch (err) {
        return res.status(500).json({ ok: false, error: err.message });
    }
};