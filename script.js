/* =========================================================
 * info-phone-number - i18n (vi/en/ja) + sáp nhập tỉnh 2025
 * Từ điển mặc định được nhúng trực tiếp (không cần lang.json)
 * ========================================================= */

/* ---------- TỪ ĐIỂN MẶC ĐỊNH (thay cho lang.json) ---------- */
const DEFAULT_TRANSLATIONS = {
  vi: {
    page_title: "Thông tin cơ bản về số điện thoại",
    heading: "Thông tin cơ bản về số điện thoại",
    lang_label: "Ngôn ngữ",
    button_home: "Về trang chủ",
    label_phone: "Nhập số điện thoại:",
    placeholder_phone: "Nhập số tại đây",
    button_check: "Kiểm tra",
    label_type: "Loại:",
    label_details: "Nhà mạng ban đầu/ Tỉnh quản lý:",
    link_check_detail: "Kiểm tra thông tin chi tiết",
    type_foreign: "Số nước ngoài",
    type_not_applicable: "Không áp dụng",
    type_mobile: "Số điện thoại di động",
    type_landline: "Số điện thoại cố định",
    type_hotline: "Số điện thoại tổng đài",
    carrier_unknown: "Không rõ nhà mạng",
    province_unknown: "Không rõ tỉnh quản lý",
    hotline_hint: "Vui lòng kiểm tra trên Truecaller/ Trang Trắng",
    province_arrow: "→",
    provinces: {},
    carriers: {}
  },
  en: {
    page_title: "Basic Vietnamese Phone Number Info",
    heading: "Basic Vietnamese Phone Number Info",
    lang_label: "Language",
    button_home: "Back to Home",
    label_phone: "Enter phone number:",
    placeholder_phone: "Enter a number here",
    button_check: "Check",
    label_type: "Type:",
    label_details: "Original carrier / Managing province:",
    link_check_detail: "Check detailed information",
    type_foreign: "Foreign number",
    type_not_applicable: "Not applicable",
    type_mobile: "Mobile number",
    type_landline: "Landline number",
    type_hotline: "Hotline number",
    carrier_unknown: "Unknown carrier",
    province_unknown: "Unknown managing province",
    hotline_hint: "Please check on Truecaller / White Pages",
    province_arrow: "→",
    provinces: {
      "Hà Nội": "Hanoi",
      "TP.HCM": "Ho Chi Minh City",
      "Đà Nẵng": "Da Nang",
      "Huế": "Hue",
      "An Giang": "An Giang",
      "Bà Rịa – Vũng Tàu": "Ba Ria - Vung Tau",
      "Bạc Liêu": "Bac Lieu",
      "Bắc Kạn": "Bac Kan",
      "Bắc Giang": "Bac Giang",
      "Bắc Ninh": "Bac Ninh",
      "Bến Tre": "Ben Tre",
      "Bình Dương": "Binh Duong",
      "Bình Định": "Binh Dinh",
      "Bình Phước": "Binh Phuoc",
      "Bình Thuận": "Binh Thuan",
      "Cà Mau": "Ca Mau",
      "Cao Bằng": "Cao Bang",
      "Cần Thơ": "Can Tho",
      "Đắk Lắk": "Dak Lak",
      "Đắk Nông": "Dak Nong",
      "Điện Biên": "Dien Bien",
      "Đồng Nai": "Dong Nai",
      "Đồng Tháp": "Dong Thap",
      "Gia Lai": "Gia Lai",
      "Hà Giang": "Ha Giang",
      "Hà Nam": "Ha Nam",
      "Hà Tĩnh": "Ha Tinh",
      "Hải Dương": "Hai Duong",
      "Hải Phòng": "Hai Phong",
      "Hòa Bình": "Hoa Binh",
      "Hậu Giang": "Hau Giang",
      "Hưng Yên": "Hung Yen",
      "Khánh Hòa": "Khanh Hoa",
      "Kiên Giang": "Kien Giang",
      "Kon Tum": "Kon Tum",
      "Lai Châu": "Lai Chau",
      "Lào Cai": "Lao Cai",
      "Lạng Sơn": "Lang Son",
      "Lâm Đồng": "Lam Dong",
      "Long An": "Long An",
      "Nam Định": "Nam Dinh",
      "Nghệ An": "Nghe An",
      "Ninh Bình": "Ninh Binh",
      "Ninh Thuận": "Ninh Thuan",
      "Phú Thọ": "Phu Tho",
      "Phú Yên": "Phu Yen",
      "Quảng Bình": "Quang Binh",
      "Quảng Nam": "Quang Nam",
      "Quảng Ngãi": "Quang Ngai",
      "Quảng Ninh": "Quang Ninh",
      "Quảng Trị": "Quang Tri",
      "Sóc Trăng": "Soc Trang",
      "Sơn La": "Son La",
      "Tây Ninh": "Tay Ninh",
      "Thái Bình": "Thai Binh",
      "Thái Nguyên": "Thai Nguyen",
      "Thanh Hóa": "Thanh Hoa",
      "Thừa Thiên – Huế": "Thua Thien Hue",
      "Tiền Giang": "Tien Giang",
      "Trà Vinh": "Tra Vinh",
      "Tuyên Quang": "Tuyen Quang",
      "Vĩnh Long": "Vinh Long",
      "Vĩnh Phúc": "Vinh Phuc",
      "Yên Bái": "Yen Bai"
    },
    carriers: {}
  },
  ja: {
    page_title: "ベトナム電話番号の基本情報",
    heading: "ベトナム電話番号の基本情報",
    lang_label: "言語",
    button_home: "ホームに戻る",
    label_phone: "電話番号を入力:",
    placeholder_phone: "ここに番号を入力",
    button_check: "確認",
    label_type: "種類:",
    label_details: "元の通信事業者 / 管理省:",
    link_check_detail: "詳細情報を確認",
    type_foreign: "海外の番号",
    type_not_applicable: "該当なし",
    type_mobile: "携帯電話番号",
    type_landline: "固定電話番号",
    type_hotline: "ホットライン番号",
    carrier_unknown: "不明な通信事業者",
    province_unknown: "不明な管理省",
    hotline_hint: "Truecaller / ホワイトページで確認してください",
    province_arrow: "→",
    provinces: {
      "Hà Nội": "ハノイ",
      "TP.HCM": "ホーチミン市",
      "Đà Nẵng": "ダナン",
      "Huế": "フエ",
      "An Giang": "アンザン",
      "Bà Rịa – Vũng Tàu": "バリア＝ブンタウ",
      "Bạc Liêu": "バクリエウ",
      "Bắc Kạn": "バッカン",
      "Bắc Giang": "バクザン",
      "Bắc Ninh": "バクニン",
      "Bến Tre": "ベンチェ",
      "Bình Dương": "ビンズオン",
      "Bình Định": "ビンディン",
      "Bình Phước": "ビンフオック",
      "Bình Thuận": "ビントゥアン",
      "Cà Mau": "カマウ",
      "Cao Bằng": "カオバン",
      "Cần Thơ": "カントー",
      "Đắk Lắk": "ダクラク",
      "Đắk Nông": "ダクノン",
      "Điện Biên": "ディエンビエン",
      "Đồng Nai": "ドンナイ",
      "Đồng Tháp": "ドンタップ",
      "Gia Lai": "ザライ",
      "Hà Giang": "ハザン",
      "Hà Nam": "ハナム",
      "Hà Tĩnh": "ハティン",
      "Hải Dương": "ハイズオン",
      "Hải Phòng": "ハイフォン",
      "Hòa Bình": "ホアビン",
      "Hậu Giang": "ハウザン",
      "Hưng Yên": "フンイエン",
      "Khánh Hòa": "カインホア",
      "Kiên Giang": "キエンザン",
      "Kon Tum": "コントゥム",
      "Lai Châu": "ライチャウ",
      "Lào Cai": "ラオカイ",
      "Lạng Sơn": "ランソン",
      "Lâm Đồng": "ラムドン",
      "Long An": "ロンアン",
      "Nam Định": "ナムディン",
      "Nghệ An": "ゲアン",
      "Ninh Bình": "ニンビン",
      "Ninh Thuận": "ニントゥアン",
      "Phú Thọ": "フート",
      "Phú Yên": "フーイエン",
      "Quảng Bình": "クアンビン",
      "Quảng Nam": "クアンナム",
      "Quảng Ngãi": "クアンガイ",
      "Quảng Ninh": "クアンニン",
      "Quảng Trị": "クアンチ",
      "Sóc Trăng": "ソクチャン",
      "Sơn La": "ソンラ",
      "Tây Ninh": "タイニン",
      "Thái Bình": "タイビン",
      "Thái Nguyên": "タイグエン",
      "Thanh Hóa": "タインホア",
      "Thừa Thiên – Huế": "トゥアティエン＝フエ",
      "Tiền Giang": "ティエンザン",
      "Trà Vinh": "チャビン",
      "Tuyên Quang": "トゥエンクアン",
      "Vĩnh Long": "ヴィンロン",
      "Vĩnh Phúc": "ヴィンフック",
      "Yên Bái": "イエンバイ"
    },
    carriers: {
      "Viettel": "ベトテル",
      "Vinaphone": "ビナフォン",
      "Mobifone": "モビフォン",
      "Vietnamobile": "ベトナモバイル",
      "Gmobile": "ジーモバイル",
      "iTel": "アイテル",
      "Wintel": "ウィンテル"
    }
  }
};

/* ---------- STATE ---------- */
let data = {};
let translations = {};
let currentLang = localStorage.getItem('lang') || 'vi';
let lastResult = null;

/* ====================== i18n ====================== */

function t(key, params = {}) {
    if (!translations[currentLang]) return key;
    let str = translations[currentLang][key];
    if (str == null) return key;
    return str.replace(/\{(\w+)\}/g, (_, k) => (params[k] != null ? params[k] : `{${k}}`));
}

function getProvinceName(provinceName) {
    const map = (translations[currentLang] && translations[currentLang].provinces) || {};
    return map[provinceName] || provinceName;
}

function getCarrierName(carrierName) {
    const map = (translations[currentLang] && translations[currentLang].carriers) || {};
    return map[carrierName] || carrierName;
}

function loadLang() {
    translations = JSON.parse(JSON.stringify(DEFAULT_TRANSLATIONS));
    if (!translations[currentLang]) currentLang = 'vi';
}

function applyLanguage(lang) {
    if (!translations[lang]) lang = 'vi';
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;

    document.title = t('page_title');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    const sel = document.getElementById('langSelect');
    if (sel) sel.value = lang;

    if (lastResult) renderResult(lastResult);
}

/* Render kết quả — HỖ TRỢ new_province */
function renderResult(r) {
    const typeInput = document.getElementById('type');
    const detailInput = document.getElementById('details');

    typeInput.value = t(r.typeKey);

    if (r.detailsKey) {
        detailInput.value = t(r.detailsKey);
    } else if (r.detailsProvince) {
        const oldName = getProvinceName(r.detailsProvince);
        const newName = r.detailsNewProvince ? getProvinceName(r.detailsNewProvince) : null;

        if (newName && newName !== oldName) {
            detailInput.value = `${oldName} ${t('province_arrow')} ${newName}`;
        } else {
            detailInput.value = oldName;
        }
    } else if (r.detailsCarrier) {
        detailInput.value = getCarrierName(r.detailsCarrier);
    } else {
        detailInput.value = r.detailsRaw || '';
    }
}

/* ====================== LOGIC ====================== */

function findCarrier(prefix, mobileData) {
    for (const carrier of mobileData) {
        if (carrier.prefixes.includes(prefix)) return carrier.carrier;
    }
    return null;
}

function findLandlineEntry(prefix, landlineData) {
    for (const item of landlineData) {
        if (item.prefixes.includes(prefix)) return item;
    }
    return null;
}

function checkPhoneNumber() {
    const inputPhoneNumber = document.getElementById('phone-number');
    let phoneNumber = inputPhoneNumber.value.trim();

    document.getElementById('type').value = '';
    document.getElementById('details').value = '';
    lastResult = null;

    phoneNumber = phoneNumber.replace(/[^0-9+]/g, '');

    if (phoneNumber.startsWith('+84')) {
        phoneNumber = '0' + phoneNumber.slice(3);
    } else if (phoneNumber.startsWith('+') && !phoneNumber.startsWith('+84')) {
        lastResult = { typeKey: 'type_foreign', detailsKey: 'type_not_applicable' };
        renderResult(lastResult);
        return;
    }

    if (phoneNumber.length === 10) {
        const prefix = phoneNumber.slice(0, 3);
        const carrier = findCarrier(prefix, data.mobile || []);
        lastResult = {
            typeKey: 'type_mobile',
            detailsCarrier: carrier,
            detailsKey: carrier ? null : 'carrier_unknown'
        };
        renderResult(lastResult);
    } else if (phoneNumber.length === 11) {
        const prefix = phoneNumber.slice(0, 4);
        const entry = findLandlineEntry(prefix, data.landline || []);

        if (entry) {
            lastResult = {
                typeKey: 'type_landline',
                detailsProvince: entry.province,
                detailsNewProvince: entry.new_province
            };
        } else {
            lastResult = {
                typeKey: 'type_landline',
                detailsKey: 'province_unknown'
            };
        }
        renderResult(lastResult);
    } else {
        lastResult = { typeKey: 'type_hotline', detailsKey: 'hotline_hint' };
        renderResult(lastResult);
    }
}

/* ====================== INIT ====================== */

async function init() {
    loadLang(); // đồng bộ

    try {
        const response = await fetch('data.json');
        if (!response.ok) throw new Error('Cannot load data.json');
        data = await response.json();
    } catch (error) {
        console.error('Lỗi tải dữ liệu:', error);
    }

    const checkBtn = document.getElementById('check');
    const phoneInput = document.getElementById('phone-number');

    checkBtn.addEventListener('click', checkPhoneNumber);
    phoneInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); checkPhoneNumber(); }
    });

    document.getElementById('langSelect')
        .addEventListener('change', e => applyLanguage(e.target.value));

    applyLanguage(currentLang);
}

init();