module.exports = async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ ok: false, error: "Method not allowed" });
    }

    const token = process.env.TG_BOT_TOKEN;
    const chatId = process.env.TG_CHAT_ID;

    if (!token || !chatId) {
        return res.status(500).json({ ok: false, error: "Не налаштовані ключі у Vercel" });
    }

    try {
        const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
        const source = (body.source || "Портфоліо").trim();
        const name = (body.name || "").trim();
        const phone = (body.phone || "").trim();
        const car = (body.car || "").trim() || "Не вказано";

        if (!name || !phone) {
            return res.status(400).json({ ok: false, error: "Вкажіть ім'я та телефон" });
        }

        const text =
            `${source}\n\n` +
            `👤 Ім'я: ${name}\n` +
            `📞 Телефон: ${phone}\n` +
            `📌 Деталі: ${car}`;

        const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: chatId, text })
        });

        const tgData = await tgRes.json();
        if (!tgRes.ok || !tgData.ok) {
            return res.status(500).json({ ok: false, error: tgData.description || "Помилка Telegram" });
        }

        return res.status(200).json({ ok: true });
    } catch (err) {
        return res.status(500).json({ ok: false, error: err.message });
    }
};