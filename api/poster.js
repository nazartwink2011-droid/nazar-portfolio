const fs = require("fs");
const path = require("path");

const STATE_FILE = path.join("/tmp", "domino_erp_state_v5.json");

const DEFAULT_TABLES = [
    { id: "t1", num: "Стіл №1", zone: "Під баром", cap: "4 ос.", seatsCount: 4, orient: "vert", endPos: null, group: "bar", x: 54, y: 112, w: 120, h: 108, surfW: 52, surfH: 72, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", orderItems: [], orderNote: "" },
    { id: "t2", num: "Стіл №2", zone: "Під баром", cap: "4 ос.", seatsCount: 4, orient: "vert", endPos: null, group: "bar", x: 218, y: 112, w: 120, h: 108, surfW: 52, surfH: 72, status: "reserved", resTime: "19:00", resName: "Олександр", resPhone: "+380671112233", waiter: "", orderItems: [], orderNote: "" },

    { id: "t3", num: "Стіл №3", zone: "Біля входу", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "top", group: "main45", x: 102, y: 468, w: 92, h: 112, surfW: 48, surfH: 68, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", orderItems: [], orderNote: "" },
    { id: "t4", num: "Стіл №4", zone: "Основний зал", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "top", group: "main45", x: 202, y: 468, w: 92, h: 112, surfW: 48, surfH: 68, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", orderItems: [], orderNote: "" },
    { id: "t5", num: "Стіл №5", zone: "Біля входу на терасу", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "top", group: "main45", x: 302, y: 468, w: 92, h: 112, surfW: 48, surfH: 68, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", orderItems: [], orderNote: "" },

    { id: "t6", num: "Стіл №6", zone: "Центр залу (верх)", cap: "6–7 ос.", seatsCount: 7, orient: "vert", endPos: "bottom", group: "6", x: 444, y: 26, w: 112, h: 164, surfW: 54, surfH: 100, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", orderItems: [], orderNote: "" },
    { id: "t7", num: "Стіл №7", zone: "Центр залу (верх)", cap: "6–7 ос.", seatsCount: 7, orient: "vert", endPos: "bottom", group: "6", x: 576, y: 26, w: 112, h: 164, surfW: 54, surfH: 100, status: "occupied", resTime: "", resName: "", resPhone: "", waiter: "Назар", orderItems: [{ id: "d1", title: "Шашлик свинячий з мангалу", price: 380, qty: 2, sentQty: 2, station: "🔥 МАНГАЛ / ГАРЯЧИЙ ЦЕХ" }, { id: "d7", title: "Суші-шаурма з лососем та ікрою", price: 260, qty: 2, sentQty: 2, station: "🍣 СУШІ-ЦЕХ" }], orderNote: "Подати разом" },

    { id: "t8", num: "Стіл №8", zone: "Центр (біля тераси)", cap: "6–7 ос.", seatsCount: 7, orient: "vert", endPos: "top", group: "6", x: 490, y: 418, w: 104, h: 164, surfW: 54, surfH: 100, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", orderItems: [], orderNote: "" },
    { id: "t9", num: "Стіл №9", zone: "Центр (біля Кабінки)", cap: "6–7 ос.", seatsCount: 7, orient: "vert", endPos: "top", group: "6", x: 602, y: 418, w: 104, h: 164, surfW: 54, surfH: 100, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", orderItems: [], orderNote: "" },

    { id: "t10", num: "Стіл №10", zone: "Зала «Кабінка» (верх)", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "bottom", group: "kabinka", x: 738, y: 218, w: 104, h: 112, surfW: 48, surfH: 68, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", orderItems: [], orderNote: "" },
    { id: "t11", num: "Стіл №11", zone: "Зала «Кабінка» (верх)", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "bottom", group: "kabinka", x: 858, y: 218, w: 104, h: 112, surfW: 48, surfH: 68, status: "reserved", resTime: "20:00", resName: "Марина", resPhone: "+380965554433", waiter: "", orderItems: [], orderNote: "" },
    { id: "t12", num: "Стіл №12", zone: "Зала «Кабінка» (верх)", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "bottom", group: "kabinka", x: 978, y: 218, w: 104, h: 112, surfW: 48, surfH: 68, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", orderItems: [], orderNote: "" },

    { id: "t13", num: "Стіл №13", zone: "Зала «Кабінка» (низ)", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "top", group: "kabinka", x: 738, y: 458, w: 104, h: 112, surfW: 48, surfH: 68, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", orderItems: [], orderNote: "" },
    { id: "t14", num: "Стіл №14", zone: "Зала «Кабінка» (низ)", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "top", group: "kabinka", x: 858, y: 458, w: 104, h: 112, surfW: 48, surfH: 68, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", orderItems: [], orderNote: "" },
    { id: "t15", num: "Стіл №15", zone: "Зала «Кабінка» (низ)", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "top", group: "kabinka", x: 978, y: 458, w: 104, h: 112, surfW: 48, surfH: 68, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", orderItems: [], orderNote: "" }
];

const DEFAULT_STAFF = [
    { id: "s1", name: "Назар", role: "waiter", roleLabel: "Офіціант (Фіцик)", pin: "1111" },
    { id: "s2", name: "Аліна", role: "waiter", roleLabel: "Офіціант (Фіцик)", pin: "2222" },
    { id: "s3", name: "Адмін Залу", role: "admin", roleLabel: "Адміністратор", pin: "3333" },
    { id: "s4", name: "Власник", role: "owner", roleLabel: "Власник «Доміно»", pin: "7777" }
];

function loadState() {
    if (global.__DOMINO_STATE) return global.__DOMINO_STATE;
    try {
        if (fs.existsSync(STATE_FILE)) {
            global.__DOMINO_STATE = JSON.parse(fs.readFileSync(STATE_FILE, "utf8"));
            return global.__DOMINO_STATE;
        }
    } catch (_) {}
    global.__DOMINO_STATE = {
        updatedAt: Date.now(),
        tables: JSON.parse(JSON.stringify(DEFAULT_TABLES)),
        staff: JSON.parse(JSON.stringify(DEFAULT_STAFF)),
        runners: [],
        onlineBookings: [],
        closedChecks: [
            { id: "chk-1", time: "14:20", tableNum: "Стіл №4", waiter: "Назар", total: 940, payMethod: "Картка", itemsCount: 3 },
            { id: "chk-2", time: "16:05", tableNum: "Стіл №10", waiter: "Аліна", total: 1560, payMethod: "Готівка", itemsCount: 4 }
        ]
    };
    return global.__DOMINO_STATE;
}

function saveState(st) {
    st.updatedAt = Date.now();
    global.__DOMINO_STATE = st;
    try {
        fs.writeFileSync(STATE_FILE, JSON.stringify(st), "utf8");
    } catch (_) {}
}

async function sendTelegram(text) {
    const token = process.env.TG_BOT_TOKEN;
    const chatId = process.env.TG_CHAT_ID;
    if (!token || !chatId) return false;
    try {
        await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: chatId, text })
        });
        return true;
    } catch (_) {
        return false;
    }
}

async function pushToPosterPOS({ serviceMode, phone, firstName, comment, items }) {
    const posterToken = process.env.POSTER_API_TOKEN;
    if (!posterToken || !Array.isArray(items) || items.length === 0) {
        return { synced: false, reason: "no_token_or_items" };
    }
    try {
        const products = items
            .filter((i) => /^\d+$/.test(String(i.posterId || i.id)))
            .map((i) => ({ product_id: Number(i.posterId || i.id), count: i.qty }));

        if (products.length === 0) {
            return { synced: false, reason: "demo_product_ids" };
        }

        const resp = await fetch(`https://joinposter.com/api/incomingOrders.createIncomingOrder?token=${posterToken}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                spot_id: Number(process.env.POSTER_SPOT_ID || 1),
                service_mode: serviceMode || 1,
                phone: phone || "+380680744225",
                first_name: firstName || "Гість залу",
                comment: comment || "",
                products
            })
        });
        const data = await resp.json();
        return { synced: Boolean(data && data.response), response: data };
    } catch (err) {
        return { synced: false, error: err.message };
    }
}

module.exports = async (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    if (req.method === "OPTIONS") return res.status(200).end();

    const state = loadState();
    const hasPosterToken = Boolean(process.env.POSTER_API_TOKEN);

    if (req.method === "GET") {
        let posterItems = [];
        if (hasPosterToken && req.query && req.query.menu === "1") {
            try {
                const r = await fetch(`https://joinposter.com/api/menu.getProducts?token=${process.env.POSTER_API_TOKEN}`);
                const d = await r.json();
                if (d && Array.isArray(d.response)) {
                    posterItems = d.response.slice(0, 40).map((p) => ({
                        id: String(p.product_id),
                        posterId: Number(p.product_id),
                        cat: "grill",
                        title: p.product_name,
                        desc: p.category_name || "Кафе Доміно",
                        price: Math.round(Number((p.price && p.price["1"]) || 0) / 100),
                        img: p.photo_origin ? `https://joinposter.com${p.photo_origin}` : ""
                    })).filter((x) => x.price > 0);
                }
            } catch (_) {}
        }
        return res.status(200).json({
            ok: true,
            livePoster: hasPosterToken,
            posterItems,
            state
        });
    }

    if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Method not allowed" });

    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const action = body.action || "guest_order";
    const nowTime = new Date().toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Kyiv" });

    // Відновлення стану з браузера після холодного старту сервера
    if (action === "hydrate_state" && body.clientState && body.clientState.updatedAt > state.updatedAt) {
        saveState(body.clientState);
        return res.status(200).json({ ok: true, state: loadState() });
    }

    // 1. Замовлення або бронь від ГОСТЯ з основного сайту /domino/
    if (action === "guest_order") {
        const { mode, name, phone, tableId, tableInfo, date, time, guests, address, comment, items = [], total = 0 } = body;

        if (mode === "table" && tableId) {
            const tbl = state.tables.find((t) => t.id === tableId);
            if (tbl && tbl.status === "free") {
                tbl.status = "reserved";
                tbl.resTime = time || "19:00";
                tbl.resName = name || "Гість";
                tbl.resPhone = phone || "";
            }
        }

        const bookingRec = {
            id: "bk-" + Date.now(),
            time: nowTime,
            mode,
            name,
            phone,
            tableInfo: mode === "table" ? `${tableInfo} на ${time}` : (mode === "delivery" ? `Доставка: ${address}` : "Самовивіз"),
            total,
            items
        };
        state.onlineBookings.unshift(bookingRec);
        state.onlineBookings = state.onlineBookings.slice(0, 30);
        saveState(state);

        const posterRes = await pushToPosterPOS({
            serviceMode: mode === "table" ? 1 : (mode === "pickup" ? 2 : 3),
            phone,
            firstName: name,
            comment: `${mode === "table" ? tableInfo : mode} | Час: ${time} | ${comment || ""}`,
            items
        });

        const lines = items.length > 0
            ? items.map((i) => `  • ${i.title} × ${i.qty} = ${i.price * i.qty} грн`).join("\n")
            : "  (Тільки бронь столика без передзамовлення)";

        await sendTelegram(
            `🍽️ КАФЕ «ДОМІНО» — НОВЕ ОНЛАЙН-ЗАМОВЛЕННЯ!\n\n` +
            `📌 Тип: ${mode === "table" ? "🪑 Бронь / Передзамовлення за стіл" : (mode === "delivery" ? "🛵 Доставка" : "🥡 Самовивіз")}\n` +
            `👤 Гість: ${name} (${phone})\n` +
            `${mode === "table" ? `🪑 Стіл: ${tableInfo}\n🕒 Дата і час: ${date || ""} о ${time || ""}\n👥 Гостей: ${guests || ""}` : `📍 Адреса/час: ${address || "Самовивіз"} (${time || ""})`}\n` +
            `${comment ? `💬 Побажання: ${comment}\n` : ""}\n` +
            `🧾 Замовлення:\n${lines}\n` +
            `💰 Сума: ${total} грн\n` +
            `🔄 Poster POS: ${posterRes.synced ? "✅ Відправлено на касу" : "⚡ Режим Telegram + Web POS"}`
        );

        return res.status(200).json({ ok: true, posterSynced: posterRes.synced, state });
    }

    // 2. ОФІЦІАНТ (ФІЦИК) ПРОБИВАЄ СТРАВИ НА СТІЛ -> POSTER -> БІГУНКИ НА КУХНЮ
    if (action === "waiter_punch") {
        const { tableId, waiterName, items = [], note = "" } = body;
        const tbl = state.tables.find((t) => t.id === tableId);
        if (!tbl) return res.status(404).json({ ok: false, error: "Стіл не знайдено" });

        // Визначаємо нові позиції (дельта), які ще не друкувались на бігунку
        const deltaItems = [];
        const updatedItems = items.map((item) => {
            const prev = (tbl.orderItems || []).find((p) => p.id === item.id);
            const prevSent = prev ? (prev.sentQty || 0) : 0;
            const diff = item.qty - prevSent;
            if (diff > 0) {
                deltaItems.push({ ...item, qty: diff });
            }
            return { ...item, sentQty: Math.max(prevSent, item.qty) };
        });

        tbl.status = "occupied";
        tbl.waiter = waiterName || tbl.waiter || "Офіціант";
        tbl.orderItems = updatedItems;
        tbl.orderNote = note;
        tbl.resTime = "";

        // Групуємо нові страви по цехах для кухонних бігунків
        const stations = {};
        (deltaItems.length > 0 ? deltaItems : updatedItems).forEach((i) => {
            const st = i.station || "🔥 МАНГАЛ / ГАРЯЧИЙ ЦЕХ";
            if (!stations[st]) stations[st] = [];
            stations[st].push({ title: i.title, qty: i.qty });
        });

        const posterRes = await pushToPosterPOS({
            serviceMode: 1,
            phone: "+380680744225",
            firstName: `Офіціант ${tbl.waiter}`,
            comment: `${tbl.num} (${tbl.zone}) | Фіцик: ${tbl.waiter} | ${note || "Бігунок на кухню"}`,
            items: deltaItems.length > 0 ? deltaItems : updatedItems
        });

        const runner = {
            id: "RUN-" + String(Date.now()).slice(-4),
            time: nowTime,
            tableNum: tbl.num,
            zone: tbl.zone,
            waiter: tbl.waiter,
            note,
            isAddon: deltaItems.length > 0 && (tbl.orderItems.length !== deltaItems.length || deltaItems.some((d) => d.qty > 0)),
            stations,
            posterSynced: posterRes.synced
        };

        state.runners.unshift(runner);
        state.runners = state.runners.slice(0, 25);
        saveState(state);

        // Формуємо текст бігунка для Telegram
        const stationText = Object.entries(stations).map(([stName, list]) =>
            `[${stName}]\n` + list.map((x) => `  ▪ ${x.title} — ${x.qty} шт.`).join("\n")
        ).join("\n\n");

        await sendTelegram(
            `🖨️ БІГУНОК НА КУХНЮ #${runner.id}\n` +
            `🪑 ${tbl.num} (${tbl.zone}) | 🕒 ${nowTime}\n` +
            `👨‍🍳 Офіціант: ${tbl.waiter}\n` +
            `${note ? `⚠️ КОМЕНТАР КУХНІ: ${note}\n` : ""}` +
            `------------------------\n` +
            `${stationText}\n` +
            `------------------------\n` +
            `Poster POS: ${posterRes.synced ? "✅ Автодрук на принтери цехів" : "⚡ Web-бігунок сформовано"}`
        );

        return res.status(200).json({ ok: true, runner, state });
    }

    // 3. ЗАКРИТТЯ СТОЛУ (ОПЛАТА ГОТІВКА / КАРТКА)
    if (action === "close_table") {
        const { tableId, payMethod = "Картка", waiterName } = body;
        const tbl = state.tables.find((t) => t.id === tableId);
        if (!tbl) return res.status(404).json({ ok: false, error: "Стіл не знайдено" });

        const total = (tbl.orderItems || []).reduce((s, i) => s + i.price * i.qty, 0);
        const itemsCount = (tbl.orderItems || []).reduce((s, i) => s + i.qty, 0);
        if (total > 0) {
            state.closedChecks.unshift({
                id: "chk-" + Date.now(),
                time: nowTime,
                tableNum: tbl.num,
                waiter: tbl.waiter || waiterName || "Офіціант",
                total,
                payMethod,
                itemsCount
            });
        }
        tbl.status = "free";
        tbl.waiter = "";
        tbl.resTime = "";
        tbl.resName = "";
        tbl.resPhone = "";
        tbl.orderItems = [];
        tbl.orderNote = "";
        saveState(state);
        return res.status(200).json({ ok: true, state });
    }

    // 4. ЗМІНА СТАТУСУ СТОЛУ АДМІНОМ (ВІЛЬНИЙ / БРОНЬ НА ЧАС / ЗАЙНЯТО)
    if (action === "set_table_status") {
        const { tableId, status, resTime = "", resName = "", resPhone = "" } = body;
        const tbl = state.tables.find((t) => t.id === tableId);
        if (tbl) {
            tbl.status = status;
            tbl.resTime = status === "reserved" ? (resTime || "19:00") : "";
            tbl.resName = status === "reserved" ? resName : "";
            tbl.resPhone = status === "reserved" ? resPhone : "";
            if (status === "free") {
                tbl.waiter = "";
                tbl.orderItems = [];
                tbl.orderNote = "";
            }
            saveState(state);
        }
        return res.status(200).json({ ok: true, state });
    }

    // 5. ЗБЕРЕЖЕННЯ НОВОЇ ПОСАДКИ ЗАЛУ ТА РОЗМІРІВ СТОЛІВ АДМІНОМ
    if (action === "save_layout" && Array.isArray(body.tables)) {
        state.tables = body.tables;
        saveState(state);
        return res.status(200).json({ ok: true, state });
    }

    // 6. КЕРУВАННЯ АКАУНТАМИ ПЕРСОНАЛУ ВЛАСНИКОМ
    if (action === "save_staff" && Array.isArray(body.staff)) {
        state.staff = body.staff;
        saveState(state);
        return res.status(200).json({ ok: true, state });
    }

    return res.status(400).json({ ok: false, error: "Unknown action" });
};