/**
 * ============================================================================
 * FILE DỮ LIỆU TRUNG TÂM DUY NHẤT — MULTI-PAGE (NHÀ TRAI & NHÀ GÁI)
 * - Phần dùng chung (couple, media, images, video, music, ring3D, accounts, webhook) đặt ở ngoài.
 * - Phần riêng từng bên đặt trong `sides.trai` (Lễ Thành Hôn) & `sides.gai` (Lễ Vu Quy).
 * ============================================================================
 */

const GROOM_BASE = {
  fullName: "Trần Trung Kiên",
  shortName: "Trung Kiên",
  initial: "K",
  roleLabel: "Chú Rể",
};

const BRIDE_BASE = {
  fullName: "Nguyễn Thị Thu Thiếp",
  shortName: "Thu Thiếp",
  initial: "T",
  roleLabel: "Cô Dâu",
};

const GROOM_FAMILY_BLOCK = {
  sideKey: "trai",
  title: "NHÀ TRAI",
  father: "Bố: Trần Văn Trường",
  mother: "Mẹ: Vương Thị Nhân",
  location: "Tổ 9, Phường Bình Thuận, Tỉnh Tuyên Quang",
  personRole: GROOM_BASE.roleLabel,
  personFullName: GROOM_BASE.fullName,
};

const BRIDE_FAMILY_BLOCK = {
  sideKey: "gai",
  title: "NHÀ GÁI",
  father: "",
  mother: "Mẹ: Hà Thị Thắm",
  location: "Thôn Nà Thài, Xã Thanh Thủy, Tỉnh Tuyên Quang",
  personRole: BRIDE_BASE.roleLabel,
  personFullName: BRIDE_BASE.fullName,
};

const BANK_ACCOUNTS = {
  trai: {
    tabLabel: "Nhà Trai",
    ownerRole: "Chú Rể",
    bankName: "VietinBank — CN Vĩnh Phúc",
    accountName: "TRAN TRUNG KIEN",
    accountNumber: "107876582367",
    branch: "PGD Thăng Long Vĩnh Phúc",
    qrUrl: "./images/qr-trung-kien.jpg",
  },
  gai: {
    tabLabel: "Nhà Gái",
    ownerRole: "Cô Dâu",
    bankName: "VietinBank — CN Vĩnh Phúc",
    accountName: "NGUYEN THI THU THIEP",
    accountNumber: "102878059826",
    branch: "PGD Thăng Long Vĩnh Phúc",
    qrUrl: "./images/qr-thu-thiep.jpg",
  },
};

export const weddingData = {
  // 1. Cấu hình dùng chung cho toàn dự án
  siteUrl: "https://trunghieu240606.github.io/wedding",

  meta: {
    saveTheDateLabel: "Save The Date",
    openInvitationLabel: "Mở Thiệp",
    autoOpenDelayMs: 2500,
  },

  couple: {
    groom: GROOM_BASE,
    bride: BRIDE_BASE,
  },

  // Mô hình Nhẫn Kim Cương 3D dùng chung
  ring3D: {
    glbPath: "models/ring.glb",
    autoRotateSpeed: 0.65,
  },

  // Kho Media mặc định (dùng làm fallback nếu từng bên không khai báo riêng)
  storyCommon: {
    eyebrow: "LỜI NGỎ",
    title: "Hành Trình Chung Một Mái Nhà",
    prologue:
      "Hạnh phúc trọn vẹn nhất là khi hai hành trình khép lại để cùng mở ra một chương mới. Trân trọng kính mời Quý khách đến chung vui và nâng ly chúc phúc cùng gia đình chúng tôi.",
    signatureQuote: "“Trăm năm tình viên mãn — Bạc đầu nghĩa phu thê.”",
    video: {
      url: "",
      poster: "./images/wedding-04-wide.jpg",
      reelSlides: [
        "./images/wedding-04-wide.jpg",
        "./images/reel-hy-wide.jpg",
        "./images/reel-arch-wide.jpg",
      ],
      caption: "KỶ NIỆM NGÀY CHUNG ĐÔI",
    },
  },

  editorialGallery: {
    eyebrow: "ALBUM CƯỚI",
    title: "Khoảnh Khắc Lưu Giữ",
    interludeQuote: "“Từ ánh nhìn đầu tiên đến cái nắm tay đi hết trăm năm.”",
  },

  music: {
    title: "Cưới Đi — 2T x Changg",
    artist: "Prod. So Hi x Flowz",
    url: "./music/cuoi-di-2t-changg.mp3",
    enableSynthFallback: true,
  },

  bankAccounts: BANK_ACCOUNTS,

  // URL Google Sheets Webhook dùng chung (tự động nhận kèm trường `side: "Nhà Trai"` hoặc `"Nhà Gái"`)
  googleSheetsWebhookUrl:
    "https://script.google.com/macros/s/AKfycbzq-_shLJeQMQWY6BqFOfzkKNq1THTr0xMyiBqgHay-sOGyYeXz57MCTzVIZAAFcPBuNw/exec",

  // ==========================================================================
  // 2. DỮ LIỆU TÁCH RIÊNG CHO NHÀ TRAI (trai) VÀ NHÀ GÁI (gai)
  // ==========================================================================
  sides: {
    // ------------------------------------------------------------------------
    // BẢN NHÀ TRAI — LỄ THÀNH HÔN (nha-trai.html)
    // ------------------------------------------------------------------------
    trai: {
      sideKey: "trai",
      sideLabel: "Nhà Trai",
      ceremonyTitle: "Lễ Thành Hôn",
      pageTitle: "Lễ Thành Hôn — Trung Kiên & Thu Thiếp",
      monogram: "TK • TT",
      preloaderSubtitle: "TRÂN TRỌNG KÍNH MỜI • LỄ THÀNH HÔN",

      // Bản Nhà Trai: Chú Rể đứng trước — Cô Dâu đứng sau
      coupleDisplay: {
        first: GROOM_BASE,
        second: BRIDE_BASE,
      },

      // Bản Nhà Trai: Khối Nhà Trai bên trái / lên trước, câu dẫn đúng vai vế con trai
      parents: {
        invitationHeading:
          "Trân trọng báo tin Lễ Thành Hôn của con trai chúng tôi",
        invitationSubnote:
          "Kính mời Quý khách tới dự bữa tiệc chung vui cùng gia đình Nhà Trai chúng tôi.",
        primary: GROOM_FAMILY_BLOCK,
        secondary: BRIDE_FAMILY_BLOCK,
      },

      weddingDate: {
        displayDots: "02 . 01 . 2027",
        dayOfWeek: "Thứ Bảy",
        solarText: "09:30 — Thứ Bảy, ngày 02 tháng 01 năm 2027",
        lunarText: "Tức ngày 25 tháng 11 năm Bính Ngọ",
      },

      // Khung phim & Bộ ảnh riêng của NHÀ TRAI (giữ nguyên chuẩn theo bản trên GitHub)
      video: {
        url: "",
        poster: "./images/wedding-04-wide.jpg",
        reelSlides: [
          "./images/wedding-04-wide.jpg",
          "./images/reel-hy-wide.jpg",
          "./images/reel-arch-wide.jpg",
        ],
        caption: "KỶ NIỆM NGÀY CHUNG ĐÔI",
      },

      photos: [
        {
          id: 1,
          src: "./images/wedding-01.jpg",
          alt: "Trung Kiên & Thu Thiếp bên rèm nhung đỏ rượu vang",
          caption: "01 — Lời hẹn ước",
          span: "tall",
        },
        {
          id: 2,
          src: "./images/wedding-02.jpg",
          alt: "Ánh nhìn trìu mến của cặp đôi",
          caption: "02 — Ánh mắt trao duyên",
          span: "normal",
        },
        {
          id: 3,
          src: "./images/wedding-03.jpg",
          alt: "Nụ hôn dịu dàng giữa khu vườn xanh",
          caption: "03 — Dịu dàng bên nhau",
          span: "normal",
        },
        {
          id: 4,
          src: "./images/wedding-04-wide.jpg",
          alt: "Khoảnh khắc lãng mạn dưới cổng vòm cổ điển",
          caption: "04 — Khúc giao hưởng tình yêu",
          span: "wide",
        },
        {
          id: 5,
          src: "./images/wedding-05.jpg",
          alt: "Dưới làn khăn voan trắng tinh khôi",
          caption: "05 — Dưới vòm voan trắng",
          span: "normal",
        },
        {
          id: 6,
          src: "./images/wedding-06.jpg",
          alt: "Rạng rỡ trên chiếc xe mui trần cổ điển",
          caption: "06 — Hành trình mới",
          span: "normal",
        },
        {
          id: 7,
          src: "./images/wedding-07.jpg",
          alt: "Sánh đôi giữa không gian hoa trắng trang trọng",
          caption: "07 — Ngày chung đôi",
          span: "normal",
        },
        {
          id: 8,
          src: "./images/wedding-08.jpg",
          alt: "Bên cầu thang cổ điển sang trọng",
          caption: "08 — Thanh lịch",
          span: "normal",
        },
        {
          id: 9,
          src: "./images/wedding-09.jpg",
          alt: "Áo dài truyền thống Hôm Nay Nhà Có Hỷ",
          caption: "09 — Nhà có Hỷ",
          span: "normal",
        },
        {
          id: 10,
          src: "./images/wedding-10.jpg",
          alt: "Khoảnh khắc bình yên dưới nắng ấm",
          caption: "10 — Trọn vẹn",
          span: "normal",
        },
      ],

      countdownTarget: "2027-01-02T09:30:00+07:00",

      timeline: [
        {
          id: "trai-ceremony",
          tag: "NHÀ TRAI • LỄ THÀNH HÔN",
          title: "Lễ Thành Hôn",
          time: "09:30 • Thứ Bảy, 02/01/2027",
          solarDate: "09:30 — Thứ Bảy, ngày 02/01/2027",
          lunarDate: "Ngày 25 tháng 11 năm Bính Ngọ",
          venueName: "Tại Tư Gia Nhà Trai",
          address: "Tổ 9, Phường Bình Thuận, Tỉnh Tuyên Quang",
          note: "Trân trọng kính mời Quý khách tới dự Lễ Thành Hôn và bữa tiệc rượu chung vui cùng gia đình Nhà Trai.",
          icsStart: "20270102T093000",
          icsEnd: "20270102T123000",
        },
      ],

      location: {
        eyebrow: "ĐỊA ĐIỂM TỔ CHỨC • NHÀ TRAI",
        venueName: "Tư Gia Nhà Trai",
        hallName: "Lễ Thành Hôn — 09:30 Thứ Bảy, 02/01/2027",
        address: "Tổ 9, Phường Bình Thuận, Tỉnh Tuyên Quang",
        guidanceNote:
          "Bấm nút bên dưới để mở dẫn đường chuẩn tới vị trí đã ghim của Nhà Trai.",
        embedMapUrl:
          "https://maps.google.com/maps?q=21.5551743,105.3248273&t=&z=16&ie=UTF8&iwloc=&output=embed",
        directionsUrl: "https://maps.app.goo.gl/JjBnc3FL98HXrCSTA?g_st=ic",
      },

      giftBox: {
        triggerButtonLabel: "Gửi Quà Mừng Cưới",
        modalTitle: "Mừng Cưới Nhà Trai",
        modalNote:
          "Tình cảm và lời chúc phúc của Quý khách là món quà trân quý nhất đối với gia đình và hai con chúng tôi.",
        defaultSide: "trai",
        showOtherSide: false, // Đổi thành true nếu muốn hiện thêm tab chuyển qua QR Nhà Gái
      },

      rsvp: {
        eyebrow: "R.S.V.P • NHÀ TRAI",
        title: "Xác Nhận Tham Dự",
        subtitle:
          "Sự hiện diện của Quý khách là niềm vinh hạnh cho gia đình Nhà Trai chúng tôi.",
        // Có thể điền link Webhook riêng cho Nhà Trai tại đây; nếu để '' sẽ tự dùng googleSheetsWebhookUrl chung ở trên
        webhookUrl: "",
        suggestedWishes: [
          "Chúc Trung Kiên & Thu Thiếp trăm năm hạnh phúc!",
          "Chúc hai bạn trọn đời viên mãn, sớm đón tin vui!",
          "Hẹn gặp gia đình Nhà Trai trong ngày vui 02/01 nhé!",
        ],
      },
    },

    // ------------------------------------------------------------------------
    // BẢN NHÀ GÁI — LỄ VU QUY (nha-gai.html)
    // ------------------------------------------------------------------------
    gai: {
      sideKey: "gai",
      sideLabel: "Nhà Gái",
      ceremonyTitle: "Lễ Vu Quy",
      pageTitle: "Lễ Vu Quy — Thu Thiếp & Trung Kiên",
      monogram: "TT • TK",
      preloaderSubtitle: "TRÂN TRỌNG KÍNH MỜI • LỄ VU QUY",

      // Bản Nhà Gái: Cô Dâu đứng trước — Chú Rể đứng sau
      coupleDisplay: {
        first: BRIDE_BASE,
        second: GROOM_BASE,
      },

      // Bản Nhà Gái: Khối Nhà Gái bên trái / lên trước, câu dẫn đúng vai vế con gái
      parents: {
        invitationHeading: "Trân trọng báo tin Lễ Vu Quy của con gái chúng tôi",
        invitationSubnote:
          "Kính mời Quý khách tới dự bữa tiệc thân mật chung vui cùng gia đình Nhà Gái chúng tôi.",
        primary: BRIDE_FAMILY_BLOCK,
        secondary: GROOM_FAMILY_BLOCK,
      },

      weddingDate: {
        displayDots: "01 . 01 . 2027",
        dayOfWeek: "Thứ Sáu",
        solarText: "18:00 — Thứ Sáu, ngày 01 tháng 01 năm 2027",
        lunarText: "Tức ngày 24 tháng 11 năm Bính Ngọ",
      },

      // Khung phim & Bộ ảnh riêng của NHÀ GÁI (tách độc lập không ảnh hưởng Nhà Trai)
      video: {
        url: "",
        poster: "./images/wd_2.jpg",
        reelSlides: [
          { src: "./images/wd_2.jpg", mode: "portrait" },
          "./images/wedding-04-wide.jpg",
          "./images/reel-hy-wide.jpg",
        ],
        caption: "KỶ NIỆM NGÀY CHUNG ĐÔI",
      },

      photos: [
        {
          id: 1,
          src: "./images/wedding-01.jpg",
          alt: "Thu Thiếp & Trung Kiên bên rèm nhung đỏ rượu vang",
          caption: "01 — Lời hẹn ước",
          span: "tall",
        },
        {
          id: 2,
          src: "./images/wd_2.jpg",
          alt: "Thu Thiếp & Trung Kiên dưới đèn chùm pha lê",
          caption: "02 — Ánh mắt trao duyên",
          span: "normal",
        },
        {
          id: 3,
          src: "./images/wd_3.jpg",
          alt: "Thu Thiếp & Trung Kiên rạng rỡ bên nhau",
          caption: "03 — Dịu dàng bên nhau",
          span: "normal",
        },
        {
          id: 4,
          src: "./images/wedding-04-wide.jpg",
          alt: "Khoảnh khắc lãng mạn dưới cổng vòm cổ điển",
          caption: "04 — Khúc giao hưởng tình yêu",
          span: "wide",
        },
        {
          id: 5,
          src: "./images/wedding-05.jpg",
          alt: "Dưới làn khăn voan trắng tinh khôi",
          caption: "05 — Dưới vòm voan trắng",
          span: "normal",
        },
        {
          id: 6,
          src: "./images/wedding-06.jpg",
          alt: "Rạng rỡ trên chiếc xe mui trần cổ điển",
          caption: "06 — Hành trình mới",
          span: "normal",
        },
        {
          id: 7,
          src: "./images/wedding-07.jpg",
          alt: "Sánh đôi giữa không gian hoa trắng trang trọng",
          caption: "07 — Ngày chung đôi",
          span: "normal",
        },
        {
          id: 8,
          src: "./images/wedding-08.jpg",
          alt: "Bên cầu thang cổ điển sang trọng",
          caption: "08 — Thanh lịch",
          span: "normal",
        },
        {
          id: 9,
          src: "./images/wedding-09.jpg",
          alt: "Áo dài truyền thống Hôm Nay Nhà Có Hỷ",
          caption: "09 — Nhà có Hỷ",
          span: "normal",
        },
        {
          id: 10,
          src: "./images/wedding-10.jpg",
          alt: "Khoảnh khắc bình yên dưới nắng ấm",
          caption: "10 — Trọn vẹn",
          span: "normal",
        },
      ],

      countdownTarget: "2027-01-01T18:00:00+07:00",

      timeline: [
        {
          id: "gai-banquet",
          tag: "NHÀ GÁI • LỄ VU QUY & TIỆC MỪNG",
          title: "Tiệc Mừng Lễ Vu Quy",
          time: "18:00 • Thứ Sáu, 01/01/2027",
          solarDate: "18:00 — Thứ Sáu, ngày 01/01/2027",
          lunarDate: "Ngày 24 tháng 11 năm Bính Ngọ",
          venueName: "Tại Tư Gia Nhà Gái",
          address: "Thôn Nà Thài, Xã Thanh Thủy, Tỉnh Tuyên Quang",
          note: "Trân trọng kính mời Quý khách tới dự bữa tiệc rượu thân mật mừng Lễ Vu Quy cùng gia đình Nhà Gái.",
          icsStart: "20270101T180000",
          icsEnd: "20270101T210000",
        },
      ],

      location: {
        eyebrow: "ĐỊA ĐIỂM TỔ CHỨC • NHÀ GÁI",
        venueName: "Tư Gia Nhà Gái",
        hallName: "Tiệc Mừng Lễ Vu Quy — 18:00 Thứ Sáu, 01/01/2027",
        address: "Thôn Nà Thài, Xã Thanh Thủy, Tỉnh Tuyên Quang",
        guidanceNote:
          "Bấm nút bên dưới để mở dẫn đường tới Tư Gia Nhà Gái trên Google Maps.",
        embedMapUrl:
          "https://maps.google.com/maps?q=X%C3%A3%20Thanh%20Th%E1%BB%A7y,%20Tuy%C3%AAn%20Quang&t=&z=14&ie=UTF8&iwloc=&output=embed",
        directionsUrl:
          "https://www.google.com/maps/search/?api=1&query=Th%C3%B4n+N%C3%A0+Th%C3%A0i+X%C3%A3+Thanh+Th%E1%BB%A7y+Tuy%C3%AAn+Quang",
      },

      giftBox: {
        triggerButtonLabel: "Gửi Quà Mừng Cưới",
        modalTitle: "Mừng Cưới Nhà Gái",
        modalNote:
          "Tình cảm và lời chúc phúc của Quý khách là món quà trân quý nhất đối với gia đình và hai con chúng tôi.",
        defaultSide: "gai",
        showOtherSide: false, // Đổi thành true nếu muốn hiện thêm tab chuyển qua QR Nhà Trai
      },

      rsvp: {
        eyebrow: "R.S.V.P • NHÀ GÁI",
        title: "Xác Nhận Tham Dự",
        subtitle:
          "Sự hiện diện của Quý khách là niềm vinh hạnh cho gia đình Nhà Gái chúng tôi.",
        // Có thể điền link Webhook riêng cho Nhà Gái tại đây; nếu để '' sẽ tự dùng googleSheetsWebhookUrl chung ở trên
        webhookUrl: "",
        suggestedWishes: [
          "Chúc Thu Thiếp & Trung Kiên trăm năm hạnh phúc!",
          "Chúc cô dâu xinh đẹp mãi rạng rỡ và viên mãn bên người thương!",
          "Hẹn gặp gia đình Nhà Gái trong bữa tiệc tối 01/01 nhé!",
        ],
      },
    },
  },
};

/**
 * Helper lấy trọn bộ dữ liệu đã gộp theo side ('trai' | 'gai')
 */
export function getSideData(side = "trai") {
  const normalized = side === "gai" ? "gai" : "trai";
  return weddingData.sides[normalized];
}

/**
 * Gửi RSVP lên Google Sheets Webhook (tự động đính kèm `side: "Nhà Trai"` hoặc `"Nhà Gái"`)
 */
export async function sendRsvpToWebhook(formData, side = "trai") {
  const sideConfig = getSideData(side);
  const targetWebhookUrl =
    sideConfig.rsvp?.webhookUrl || weddingData.googleSheetsWebhookUrl || "";

  const payload = {
    side: sideConfig.sideLabel, // "Nhà Trai" hoặc "Nhà Gái"
    guestName: formData.guestName.trim(),
    attendance:
      formData.attendance === "attending"
        ? `Sẽ tham dự (${sideConfig.sideLabel})`
        : `Không thể đến (${sideConfig.sideLabel})`,
    attendanceRaw:
      formData.attendance === "attending" ? "Sẽ tham dự" : "Không thể đến",
    message: formData.message.trim(),
    createdAt: new Date().toLocaleString("vi-VN"),
  };

  try {
    const storageKey = `cinematic_rsvp_log_${sideConfig.sideKey}`;
    const history = JSON.parse(localStorage.getItem(storageKey) || "[]");
    localStorage.setItem(
      storageKey,
      JSON.stringify([payload, ...history].slice(0, 20)),
    );
  } catch {
    // Bỏ qua nếu WebView chặn localStorage
  }

  if (targetWebhookUrl) {
    await fetch(targetWebhookUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    });
    return { ok: true, mode: "webhook", payload };
  }

  await new Promise((resolve) => setTimeout(resolve, 600));
  return { ok: true, mode: "local", payload };
}
