const fs = require("fs");
const path = require("path");

const STATE_FILE = path.join("/tmp", "domino_erp_state_v6.json");
const MENU_CACHE_FILE = path.join("/tmp", "domino_psme_menu_v6.json");

const DEFAULT_TABLES = [
    { id: "t1", num: "Стіл №1", zone: "Під баром", cap: "4 ос.", seatsCount: 4, orient: "vert", endPos: null, group: "bar", x: 54, y: 112, w: 120, h: 108, surfW: 52, surfH: 72, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", tableComment: "", serviceFeeEnabled: false, orderItems: [], orderNote: "" },
    { id: "t2", num: "Стіл №2", zone: "Під баром", cap: "4 ос.", seatsCount: 4, orient: "vert", endPos: null, group: "bar", x: 218, y: 112, w: 120, h: 108, surfW: 52, surfH: 72, status: "reserved", resTime: "19:00", resName: "Олександр", resPhone: "+380671112233", waiter: "", tableComment: "Чекають гостей", serviceFeeEnabled: false, orderItems: [], orderNote: "" },
    { id: "t3", num: "Стіл №3", zone: "Біля входу", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "top", group: "main45", x: 102, y: 468, w: 92, h: 112, surfW: 48, surfH: 68, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", tableComment: "", serviceFeeEnabled: false, orderItems: [], orderNote: "" },
    { id: "t4", num: "Стіл №4", zone: "Основний зал", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "top", group: "main45", x: 202, y: 468, w: 92, h: 112, surfW: 48, surfH: 68, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", tableComment: "", serviceFeeEnabled: false, orderItems: [], orderNote: "" },
    { id: "t5", num: "Стіл №5", zone: "Біля входу на терасу", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "top", group: "main45", x: 302, y: 468, w: 92, h: 112, surfW: 48, surfH: 68, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", tableComment: "", serviceFeeEnabled: false, orderItems: [], orderNote: "" },
    { id: "t6", num: "Стіл №6", zone: "Центр залу (верх)", cap: "6–7 ос.", seatsCount: 7, orient: "vert", endPos: "bottom", group: "6", x: 444, y: 26, w: 112, h: 164, surfW: 54, surfH: 100, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", tableComment: "", serviceFeeEnabled: false, orderItems: [], orderNote: "" },
    { id: "t7", num: "Стіл №7", zone: "Центр залу (верх)", cap: "6–7 ос.", seatsCount: 7, orient: "vert", endPos: "bottom", group: "6", x: 576, y: 26, w: 112, h: 164, surfW: 54, surfH: 100, status: "occupied", resTime: "", resName: "", resPhone: "", waiter: "Назар", tableComment: "Іменинник", serviceFeeEnabled: true, orderItems: [{ id: "fb_1", title: "Шашлик свинячий", price: 380, qty: 2, sentQty: 2, station: "🔥 МАНГАЛ / ГАРЯЧИЙ ЦЕХ", isCocktail: false }, { id: "fb_c4", title: "Коктейль \"Апероль Шприц\"", price: 150, qty: 2, sentQty: 2, station: "🍸 БАР (КОКТЕЙЛІ)", isCocktail: true }], orderNote: "Подати разом" },
    { id: "t8", num: "Стіл №8", zone: "Центр (біля тераси)", cap: "6–7 ос.", seatsCount: 7, orient: "vert", endPos: "top", group: "6", x: 490, y: 418, w: 104, h: 164, surfW: 54, surfH: 100, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", tableComment: "", serviceFeeEnabled: false, orderItems: [], orderNote: "" },
    { id: "t9", num: "Стіл №9", zone: "Центр (біля Кабінки)", cap: "6–7 ос.", seatsCount: 7, orient: "vert", endPos: "top", group: "6", x: 602, y: 418, w: 104, h: 164, surfW: 54, surfH: 100, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", tableComment: "", serviceFeeEnabled: false, orderItems: [], orderNote: "" },
    { id: "t10", num: "Стіл №10", zone: "Зала «Кабінка» (верх)", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "bottom", group: "kabinka", x: 738, y: 218, w: 104, h: 112, surfW: 48, surfH: 68, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", tableComment: "", serviceFeeEnabled: false, orderItems: [], orderNote: "" },
    { id: "t11", num: "Стіл №11", zone: "Зала «Кабінка» (верх)", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "bottom", group: "kabinka", x: 858, y: 218, w: 104, h: 112, surfW: 48, surfH: 68, status: "reserved", resTime: "20:00", resName: "Марина", resPhone: "+380965554433", waiter: "", tableComment: "", serviceFeeEnabled: false, orderItems: [], orderNote: "" },
    { id: "t12", num: "Стіл №12", zone: "Зала «Кабінка» (верх)", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "bottom", group: "kabinka", x: 978, y: 218, w: 104, h: 112, surfW: 48, surfH: 68, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", tableComment: "", serviceFeeEnabled: false, orderItems: [], orderNote: "" },
    { id: "t13", num: "Стіл №13", zone: "Зала «Кабінка» (низ)", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "top", group: "kabinka", x: 738, y: 458, w: 104, h: 112, surfW: 48, surfH: 68, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", tableComment: "", serviceFeeEnabled: false, orderItems: [], orderNote: "" },
    { id: "t14", num: "Стіл №14", zone: "Зала «Кабінка» (низ)", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "top", group: "kabinka", x: 858, y: 458, w: 104, h: 112, surfW: 48, surfH: 68, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", tableComment: "", serviceFeeEnabled: false, orderItems: [], orderNote: "" },
    { id: "t15", num: "Стіл №15", zone: "Зала «Кабінка» (низ)", cap: "4–5 ос.", seatsCount: 5, orient: "vert", endPos: "top", group: "kabinka", x: 978, y: 458, w: 104, h: 112, surfW: 48, surfH: 68, status: "free", resTime: "", resName: "", resPhone: "", waiter: "", tableComment: "", serviceFeeEnabled: false, orderItems: [], orderNote: "" }
];

const DEFAULT_STAFF = [
    { id: "s1", name: "Назар", role: "waiter", roleLabel: "Офіціант (Фіцик)", pin: "1111" },
    { id: "s2", name: "Аліна", role: "waiter", roleLabel: "Офіціант (Фіцик)", pin: "2222" },
    { id: "s3", name: "Адмін Залу", role: "admin", roleLabel: "Адміністратор", pin: "3333" },
    { id: "s4", name: "Власник", role: "owner", roleLabel: "Власник «Доміно»", pin: "7777" }
];

function decodeHtml(s) {
    return String(s || "")
        .replace(/<[^>]+>/g, "")
        .replace(/&quot;/g, '"')
        .replace(/&apos;|&#39;|&#x27;/g, "'")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&nbsp;|\u00a0/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function getStationForCategory(catTitle) {
    if (catTitle === "Коктейлі") return "🍸 БАР (КОКТЕЙЛІ)";
    if (catTitle === "Безалкогольні напої" || catTitle === "Алкогольні напої") return "🍸 БАР";
    if (catTitle === "Японія") return "🍣 СУШІ-ЦЕХ";
    if (catTitle === "Піца") return "🍕 ПІЦЕРІЯ";
    if (catTitle === "Головні страви") return "🔥 МАНГАЛ / ГАРЯЧИЙ ЦЕХ";
    if (["Салати", "Холодні закуски", "Закуски до пива", "Десерти", "Морозиво", "Соус"].includes(catTitle)) return "🥗 ХОЛОДНИЙ ЦЕХ";
    if (["Загальне", "Одноразова тара"].includes(catTitle)) return "🍸 БАР / КАСА";
    return "🍳 КУХНЯ / ГАРЯЧИЙ ЦЕХ";
}

// Автоматичне зчитування всіх 531 позицій та 21 категорії з живого меню domino5.ps.me
async function fetchLiveDominoMenu() {
    if (global.__DOMINO_MENU_CACHE && Date.now() - global.__DOMINO_MENU_CACHE.ts < 600000) {
        return global.__DOMINO_MENU_CACHE;
    }
    try {
        if (fs.existsSync(MENU_CACHE_FILE)) {
            const cached = JSON.parse(fs.readFileSync(MENU_CACHE_FILE, "utf8"));
            if (cached && Date.now() - cached.ts < 600000 && Array.isArray(cached.items) && cached.items.length > 100) {
                global.__DOMINO_MENU_CACHE = cached;
                return cached;
            }
        }
    } catch (_) {}

    try {
        const resp = await fetch("https://domino5.ps.me/", {
            headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" }
        });
        const html = await resp.text();
        const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
        const mainHtml = mainMatch ? mainMatch[1] : html;
        const h2Parts = mainHtml.split(/<h2\b[^>]*>/i);

        const categories = [];
        const items = [];
        let idxCounter = 1;

        for (let k = 1; k < h2Parts.length; k++) {
            const part = h2Parts[k];
            const closeIdx = part.indexOf("</h2>");
            if (closeIdx === -1) continue;
            const catTitle = decodeHtml(part.slice(0, closeIdx));
            if (!catTitle) continue;
            if (!categories.includes(catTitle)) categories.push(catTitle);

            const secBody = part.slice(closeIdx + 5);
            const blocks = secBody.split('data-testid="product_block"');
            let currentSub = "";

            for (let i = 0; i < blocks.length; i++) {
                const chunk = blocks[i];
                if (i > 0) {
                    const nameM = chunk.match(/data-testid="product_name"[^>]*>([\s\S]*?)<\/p>/i);
                    const descM = chunk.match(/itemprop="description"[^>]*>([\s\S]*?)<\/div>/i);
                    const priceM = chunk.match(/data-testid="product_price"[^>]*>([\s\S]*?)<\/span>/i);
                    const imgTagM = chunk.match(/<img[^>]*\bitemprop="image"[^>]*>/i);
                    let imgSrc = "";
                    if (imgTagM) {
                        const srcM = imgTagM[0].match(/\bsrc="([^"]+)"/i);
                        if (srcM) imgSrc = srcM[1].replace(/&amp;/g, "&").replace("width=1024", "width=520");
                    }

                    const title = nameM ? decodeHtml(nameM[1]) : "";
                    const price = priceM ? (parseInt(decodeHtml(priceM[1]).replace(/[^\d]/g, ""), 10) || 0) : 0;
                    const desc = descM ? decodeHtml(descM[1]) : "";

                    if (title && price > 0) {
                        const isCocktail = (catTitle === "Коктейлі" && currentSub !== "+ Алкоголь") || /коктейл/i.test(title);
                        const guestHidden = catTitle === "Одноразова тара" || /^(доп|доп бар|бой посуди)$/i.test(title);
                        items.push({
                            id: "ps_" + (idxCounter++),
                            cat: catTitle,
                            sub: currentSub || "",
                            badge: currentSub || catTitle,
                            title,
                            desc,
                            price,
                            img: imgSrc,
                            station: getStationForCategory(catTitle),
                            isCocktail,
                            guestHidden
                        });
                    }
                }
                const h3Matches = [...chunk.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi)];
                if (h3Matches.length > 0) {
                    currentSub = decodeHtml(h3Matches[h3Matches.length - 1][1]);
                }
            }
        }

        if (items.length > 50) {
            const payload = { ts: Date.now(), categories, items };
            global.__DOMINO_MENU_CACHE = payload;
            try { fs.writeFileSync(MENU_CACHE_FILE, JSON.stringify(payload), "utf8"); } catch (_) {}
            return payload;
        }
    } catch (_) {}
    return null;
}

function loadState() {
    if (global.__DOMINO_STATE_V6) return global.__DOMINO_STATE_V6;
    try {
        if (fs.existsSync(STATE_FILE)) {
            global.__DOMINO_STATE_V6 = JSON.parse(fs.readFileSync(STATE_FILE, "utf8"));
            return global.__DOMINO_STATE_V6;
        }
    } catch (_) {}
    global.__DOMINO_STATE_V6 = {
        updatedAt: Date.now(),
        tables: JSON.parse(JSON.stringify(DEFAULT_TABLES)),
        staff: JSON.parse(JSON.stringify(DEFAULT_STAFF)),
        takeawayOrders: [
            {
                id: "tw-101",
                num: "З собою #101",
                clientName: "Ігор (самовивіз 19:15)",
                comment: "Запакувати окремо соуси",
                waiter: "Адмін Залу",
                serviceFeeEnabled: false,
                orderItems: [
                    { id: "ps_p1", title: "40см Піца \"Доміно\"", price: 400, qty: 1, sentQty: 1, station: "🍕 ПІЦЕРІЯ", isCocktail: false },
                    { id: "ps_c1", title: "Коктейль \"Мохіто\"", price: 80, qty: 2, sentQty: 2, station: "🍸 БАР (КОКТЕЙЛІ)", isCocktail: true }
                ]
            }
        ],
        runners: [],
        onlineBookings: [],
        closedChecks: [
            { id: "chk-1", time: "14:20", label: "Стіл №4", isTakeaway: false, waiter: "Назар", payMethod: "Монобанк", subtotal: 940, serviceFee: 47, total: 987, cocktailsCount: 2, cocktailsDetails: [{ title: "Коктейль \"Апероль Шприц\"", qty: 2 }], itemsCount: 4 },
            { id: "chk-2", time: "16:05", label: "Стіл №10", isTakeaway: false, waiter: "Назар", payMethod: "Готівка", subtotal: 760, serviceFee: 38, total: 798, cocktailsCount: 1, cocktailsDetails: [{ title: "Коктейль \"Куба лібре\" 250мл", qty: 1 }], itemsCount: 3 },
            { id: "chk-3", time: "16:40", label: "Стіл №12", isTakeaway: false, waiter: "Аліна", payMethod: "Монобанк", subtotal: 1200, serviceFee: 60, total: 1260, cocktailsCount: 3, cocktailsDetails: [{ title: "Коктейль \"Порн Стар Мартіні\"", qty: 3 }], itemsCount: 5 }
        ]
    };
    return global.__DOMINO_STATE_V6;
}

function saveState(st) {
    st.updatedAt = Date.now();
    global.__DOMINO_STATE_V6 = st;
    try { fs.writeFileSync(STATE_FILE, JSON.stringify(st), "utf8"); } catch (_) {}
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
    } catch (_) { return false; }
}

async function pushToPosterPOS({ serviceMode, phone, firstName, comment, items }) {
    const posterToken = process.env.POSTER_API_TOKEN;
    if (!posterToken || !Array.isArray(items) || items.length === 0) return { synced: false };
    try {
        const products = items
            .filter((i) => /^\d+$/.test(String(i.posterId || i.id)))
            .map((i) => ({ product_id: Number(i.posterId || i.id), count: i.qty }));
        if (!products.length) return { synced: false };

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
        return { synced: Boolean(data && data.response) };
    } catch (_) { return { synced: false }; }
}

module.exports = async (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    if (req.method === "OPTIONS") return res.status(200).end();

    const state = loadState();
    const hasPosterToken = Boolean(process.env.POSTER_API_TOKEN);

    if (req.method === "GET") {
        let liveMenu = null;
        if (req.query && req.query.menu === "1") {
            liveMenu = await fetchLiveDominoMenu();
        }
        return res.status(200).json({
            ok: true,
            livePoster: hasPosterToken,
            menuCategories: liveMenu ? liveMenu.categories : null,
            menuItems: liveMenu ? liveMenu.items : null,
            state
        });
    }

    if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Method not allowed" });

    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const action = body.action || "guest_order";
    const nowTime = new Date().toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Kyiv" });

    if (action === "hydrate_state" && body.clientState && body.clientState.updatedAt > state.updatedAt) {
        saveState(body.clientState);
        return res.status(200).json({ ok: true, state: loadState() });
    }

    // 1. Замовлення або бронь від ГОСТЯ з сайту /domino/
    if (action === "guest_order") {
        const { mode, name, phone, tableId, tableInfo, date, time, guests, address, comment, items = [], total = 0 } = body;

        if (mode === "table" && tableId) {
            const tbl = state.tables.find((t) => t.id === tableId);
            if (tbl && tbl.status === "free") {
                tbl.status = "reserved";
                tbl.resTime = time || "19:00";
                tbl.resName = name || "Гість";
                tbl.resPhone = phone || "";
                if (comment) tbl.tableComment = comment;
            }
        } else if (items.length > 0) {
            // Доставка або Самовивіз з сайту автоматично потрапляє у вкладку "Замовлення (З собою)" для Адміна!
            state.takeawayOrders = state.takeawayOrders || [];
            state.takeawayOrders.unshift({
                id: "tw-" + Date.now(),
                num: `${mode === "delivery" ? "🛵 Доставка" : "🥡 Самовивіз"} #${String(Date.now()).slice(-3)}`,
                clientName: `${name} (${phone})`,
                comment: `${mode === "delivery" ? address + " • " : ""}На ${time || ""} ${comment ? "• " + comment : ""}`,
                waiter: "Сайт Онлайн",
                serviceFeeEnabled: false,
                orderItems: items.map((i) => ({ ...i, sentQty: i.qty, station: i.station || "🍳 КУХНЯ" }))
            });
        }

        state.onlineBookings.unshift({
            id: "bk-" + Date.now(),
            time: nowTime,
            mode, name, phone,
            tableInfo: mode === "table" ? `${tableInfo} на ${time}` : (mode === "delivery" ? `Доставка: ${address}` : "Самовивіз"),
            total, items
        });
        state.onlineBookings = state.onlineBookings.slice(0, 30);
        saveState(state);

        const posterRes = await pushToPosterPOS({
            serviceMode: mode === "table" ? 1 : (mode === "pickup" ? 2 : 3),
            phone, firstName: name,
            comment: `${mode === "table" ? tableInfo : mode} | Час: ${time} | ${comment || ""}`,
            items
        });

        const lines = items.length > 0
            ? items.map((i) => `  • ${i.title} × ${i.qty} = ${i.price * i.qty} грн`).join("\n")
            : "  (Тільки бронь столика)";

        await sendTelegram(
            `🍽️ КАФЕ «ДОМІНО» — ОНЛАЙН-ЗАМОВЛЕННЯ!\n` +
            `📌 ${mode === "table" ? "🪑 За столик: " + tableInfo : (mode === "delivery" ? "🛵 Доставка: " + address : "🥡 Самовивіз")}\n` +
            `👤 ${name} (${phone}) | 🕒 ${date || ""} ${time || ""}\n` +
            `${comment ? `💬 Коментар: ${comment}\n` : ""}\n` +
            `🧾 Склад:\n${lines}\n💰 Сума: ${total} грн`
        );

        return res.status(200).json({ ok: true, posterSynced: posterRes.synced, state });
    }

    // 2. ПРОБИТТЯ ЗАМОВЛЕННЯ ОФІЦІАНТОМ АБО АДМІНОМ (ЗА СТІЛ АБО "З СОБОЮ")
    if (action === "waiter_punch") {
        const { targetType = "table", tableId, takeawayId, clientName = "", waiterName, items = [], note = "", tableComment = "", serviceFeeEnabled = false } = body;
        state.takeawayOrders = state.takeawayOrders || [];

        let targetObj = null;
        let displayTitle = "";
        let displayZone = "";

        if (targetType === "takeaway") {
            targetObj = state.takeawayOrders.find((o) => o.id === takeawayId);
            if (!targetObj) {
                const nextCode = 101 + (state.takeawayOrders.length + (state.closedChecks || []).length);
                targetObj = {
                    id: takeawayId || ("tw-" + Date.now()),
                    num: `З собою #${nextCode}`,
                    clientName: clientName || "Гість з собою",
                    comment: tableComment || "",
                    waiter: waiterName || "Адмін",
                    serviceFeeEnabled: Boolean(serviceFeeEnabled),
                    orderItems: []
                };
                state.takeawayOrders.unshift(targetObj);
            } else {
                if (clientName) targetObj.clientName = clientName;
                targetObj.comment = tableComment;
                targetObj.serviceFeeEnabled = Boolean(serviceFeeEnabled);
                if (waiterName) targetObj.waiter = waiterName;
            }
            displayTitle = `🥡 ${targetObj.num}`;
            displayZone = targetObj.clientName || "З собою";
        } else {
            targetObj = state.tables.find((t) => t.id === tableId);
            if (!targetObj) return res.status(404).json({ ok: false, error: "Стіл не знайдено" });
            targetObj.status = "occupied";
            targetObj.waiter = waiterName || targetObj.waiter || "Офіціант";
            targetObj.tableComment = tableComment;
            targetObj.serviceFeeEnabled = Boolean(serviceFeeEnabled);
            targetObj.orderNote = note;
            targetObj.resTime = "";
            displayTitle = targetObj.num;
            displayZone = targetObj.zone;
        }

        const deltaItems = [];
        const updatedItems = items.map((item) => {
            const prev = (targetObj.orderItems || []).find((p) => p.id === item.id);
            const prevSent = prev ? (prev.sentQty || 0) : 0;
            const diff = item.qty - prevSent;
            if (diff > 0) deltaItems.push({ ...item, qty: diff });
            return { ...item, sentQty: Math.max(prevSent, item.qty) };
        });
        targetObj.orderItems = updatedItems;

        const toPrint = deltaItems.length > 0 ? deltaItems : updatedItems;
        const stations = {};
        toPrint.forEach((i) => {
            const st = i.station || "🍳 КУХНЯ / ГАРЯЧИЙ ЦЕХ";
            if (!stations[st]) stations[st] = [];
            stations[st].push({ title: i.title, qty: i.qty });
        });

        const posterRes = await pushToPosterPOS({
            serviceMode: targetType === "takeaway" ? 2 : 1,
            phone: "+380680744225",
            firstName: targetObj.waiter,
            comment: `${displayTitle} (${displayZone}) | ${tableComment ? "Стіл: " + tableComment + " | " : ""}${note || ""}`,
            items: toPrint
        });

        const runner = {
            id: "RUN-" + String(Date.now()).slice(-4),
            time: nowTime,
            tableNum: displayTitle,
            zone: displayZone,
            waiter: targetObj.waiter,
            note: [tableComment, note].filter(Boolean).join(" • "),
            stations,
            posterSynced: posterRes.synced
        };
        state.runners.unshift(runner);
        state.runners = state.runners.slice(0, 30);
        saveState(state);

        const stationText = Object.entries(stations).map(([stName, list]) =>
            `[${stName}]\n` + list.map((x) => `  ▪ ${x.title} — ${x.qty} шт.`).join("\n")
        ).join("\n\n");

        await sendTelegram(
            `🖨️ БІГУНОК #${runner.id} • ${displayTitle}\n` +
            `📍 ${displayZone} | 🕒 ${nowTime} | 👨‍🍳 ${targetObj.waiter}\n` +
            `${runner.note ? `⚠️ КОМЕНТАР: ${runner.note}\n` : ""}` +
            `------------------------\n${stationText}`
        );

        return res.status(200).json({ ok: true, runner, state });
    }

    // 3. ОНОВЛЕННЯ ОФІЦІАНТА (ПЕРЕКИДАННЯ СТОЛУ), ОБСЛУГОВУВАННЯ 5% ТА КОМЕНТАРЯ ДО СТОЛУ
    if (action === "update_table_meta") {
        const { targetType = "table", tableId, takeawayId, waiter, tableComment, serviceFeeEnabled, clientName } = body;
        if (targetType === "takeaway") {
            const tw = (state.takeawayOrders || []).find((o) => o.id === takeawayId);
            if (tw) {
                if (typeof waiter === "string" && waiter) tw.waiter = waiter;
                if (typeof tableComment === "string") tw.comment = tableComment;
                if (typeof clientName === "string") tw.clientName = clientName;
                if (typeof serviceFeeEnabled === "boolean") tw.serviceFeeEnabled = serviceFeeEnabled;
                saveState(state);
            }
        } else {
            const tbl = state.tables.find((t) => t.id === tableId);
            if (tbl) {
                if (typeof waiter === "string" && waiter) tbl.waiter = waiter;
                if (typeof tableComment === "string") tbl.tableComment = tableComment;
                if (typeof serviceFeeEnabled === "boolean") tbl.serviceFeeEnabled = serviceFeeEnabled;
                saveState(state);
            }
        }
        return res.status(200).json({ ok: true, state });
    }

    // 4. ЗАКРИТТЯ СТОЛУ АБО ЗАМОВЛЕННЯ "З СОБОЮ" (ГОТІВКА / МОНОБАНК / КАРТКА + ПІДРАХУНОК КОКТЕЙЛІВ І 5%)
    if (action === "close_table" || action === "close_order") {
        const { targetType = "table", tableId, takeawayId, payMethod = "Монобанк", waiterName, serviceFeeEnabled } = body;
        let items = [];
        let label = "";
        let finalWaiter = waiterName || "Офіціант";
        let useService5 = Boolean(serviceFeeEnabled);

        if (targetType === "takeaway") {
            const idx = (state.takeawayOrders || []).findIndex((o) => o.id === takeawayId);
            if (idx === -1) return res.status(404).json({ ok: false, error: "Замовлення не знайдено" });
            const tw = state.takeawayOrders[idx];
            items = tw.orderItems || [];
            label = `${tw.num} (${tw.clientName || "З собою"})`;
            finalWaiter = tw.waiter || finalWaiter;
            if (typeof serviceFeeEnabled !== "boolean") useService5 = Boolean(tw.serviceFeeEnabled);
            state.takeawayOrders.splice(idx, 1);
        } else {
            const tbl = state.tables.find((t) => t.id === tableId);
            if (!tbl) return res.status(404).json({ ok: false, error: "Стіл не знайдено" });
            items = tbl.orderItems || [];
            label = tbl.num;
            finalWaiter = tbl.waiter || finalWaiter;
            if (typeof serviceFeeEnabled !== "boolean") useService5 = Boolean(tbl.serviceFeeEnabled);

            tbl.status = "free";
            tbl.waiter = "";
            tbl.resTime = "";
            tbl.resName = "";
            tbl.resPhone = "";
            tbl.tableComment = "";
            tbl.serviceFeeEnabled = false;
            tbl.orderItems = [];
            tbl.orderNote = "";
        }

        const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
        const serviceFee = useService5 ? Math.round(subtotal * 0.05) : 0;
        const total = subtotal + serviceFee;
        const itemsCount = items.reduce((s, i) => s + i.qty, 0);

        const cocktailItems = items.filter((i) => i.isCocktail || /коктейл|шот|мохіто|апероль|негроні|мартіні|сауер|май тай|куба лібре|джинтонік/i.test(i.title));
        const cocktailsCount = cocktailItems.reduce((s, i) => s + i.qty, 0);
        const cocktailsDetails = cocktailItems.map((i) => ({ title: i.title, qty: i.qty, sum: i.price * i.qty }));

        if (total > 0) {
            state.closedChecks.unshift({
                id: "chk-" + Date.now(),
                time: nowTime,
                label,
                isTakeaway: targetType === "takeaway",
                waiter: finalWaiter,
                payMethod,
                subtotal,
                serviceFee,
                total,
                cocktailsCount,
                cocktailsDetails,
                itemsCount
            });
        }
        saveState(state);
        return res.status(200).json({ ok: true, state });
    }

    // 5. ЗМІНА СТАТУСУ СТОЛУ (ВІЛЬНИЙ / БРОНЬ)
    if (action === "set_table_status") {
        const { tableId, status, resTime = "", resName = "", resPhone = "", tableComment } = body;
        const tbl = state.tables.find((t) => t.id === tableId);
        if (tbl) {
            tbl.status = status;
            tbl.resTime = status === "reserved" ? (resTime || "19:00") : "";
            tbl.resName = status === "reserved" ? resName : "";
            tbl.resPhone = status === "reserved" ? resPhone : "";
            if (typeof tableComment === "string") tbl.tableComment = tableComment;
            if (status === "free") {
                tbl.waiter = "";
                tbl.orderItems = [];
                tbl.orderNote = "";
                tbl.serviceFeeEnabled = false;
            }
            saveState(state);
        }
        return res.status(200).json({ ok: true, state });
    }

    // 6. ЗБЕРЕЖЕННЯ ПОСАДКИ ТА ТОЧНИХ РОЗМІРІВ ВІКОН СТОЛІВ (БЕЗ СКИДАННЯ РОЗМІРІВ І АКТИВНИХ ЧЕКІВ!)
    if (action === "save_layout" && Array.isArray(body.tables)) {
        const prevMap = new Map((state.tables || []).map((t) => [t.id, t]));
        state.tables = body.tables.map((incoming) => {
            const existing = prevMap.get(incoming.id);
            if (!existing) return incoming;
            return {
                ...existing,
                num: incoming.num,
                zone: incoming.zone,
                group: incoming.group,
                cap: incoming.cap,
                seatsCount: incoming.seatsCount,
                orient: incoming.orient,
                endPos: incoming.endPos,
                x: Number(incoming.x),
                y: Number(incoming.y),
                w: Number(incoming.w),
                h: Number(incoming.h),
                surfW: Number(incoming.surfW),
                surfH: Number(incoming.surfH)
            };
        });
        saveState(state);
        return res.status(200).json({ ok: true, state });
    }

    // 7. ВІДПРАВКА ЗВІТУ ОФІЦІАНТА В TELEGRAM ВЛАСНИКУ / АДМІНУ
    if (action === "send_waiter_report") {
        const { waiterTitle, totalKas, cashSum, monoSum, cardSum, serviceSum, cocktailsCount, cocktailBreakdown = [], checksCount } = body;
        const cockLines = cocktailBreakdown.length > 0
            ? cocktailBreakdown.map((c) => `  🍸 ${c.title}: ${c.qty} шт.`).join("\n")
            : "  (Коктейлі не продавались)";

        await sendTelegram(
            `📊 ЗВІТ ЗА ЗМІНУ — КАФЕ «ДОМІНО»\n` +
            `👨‍🍳 Звіт по: ${waiterTitle}\n` +
            `🕒 Час формування: ${nowTime}\n` +
            `------------------------\n` +
            `💰 ЗАГАЛЬНА КАСА: ${totalKas} грн (чеків: ${checksCount})\n` +
            `💵 Готівка: ${cashSum} грн\n` +
            `🐾 Монобанк: ${monoSum} грн\n` +
            `${cardSum > 0 ? `💳 Інша картка: ${cardSum} грн\n` : ""}` +
            `🛎️ Обслуговування (5%): ${serviceSum} грн\n` +
            `------------------------\n` +
            `🍹 ПРОДАНО КОКТЕЙЛІВ: ${cocktailsCount} шт.\n` +
            `${cockLines}`
        );
        return res.status(200).json({ ok: true });
    }

    // 8. ОБНУЛЕННЯ ЗМІНИ (ДЛЯ ВЛАСНИКА / АДМІНА)
    if (action === "reset_shift") {
        state.closedChecks = [];
        state.runners = [];
        saveState(state);
        return res.status(200).json({ ok: true, state });
    }

    if (action === "save_staff" && Array.isArray(body.staff)) {
        state.staff = body.staff;
        saveState(state);
        return res.status(200).json({ ok: true, state });
    }

    return res.status(400).json({ ok: false, error: "Unknown action" });
};