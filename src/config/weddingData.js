/**
 * ============================================================================
 * FILE DỮ LIỆU TRUNG TÂM DUY NHẤT — THIỆP CƯỚI TRUNG KIÊN & THU THIẾP
 * Chỉnh sửa thông tin tại file này để cập nhật toàn bộ nội dung thiệp cưới.
 * ============================================================================
 */

export const weddingData = {
  // 1. Cấu hình chung & Màn hình mở đầu
  meta: {
    pageTitle: "Trung Kiên & Thu Thiếp — Thiệp Mời Cưới (01–02.01.2027)",
    monogram: "TK • TT",
    saveTheDateLabel: "Save The Date",
    preloaderSubtitle: "THE WEDDING CELEBRATION",
    openInvitationLabel: "Mở Thiệp",
    autoOpenDelayMs: 2500,
  },

  // 2. Thông tin Chú Rể & Cô Dâu
  couple: {
    groom: {
      fullName: "Trần Trung Kiên",
      shortName: "Trung Kiên",
      initial: "K",
      roleLabel: "Chú Rể",
    },
    bride: {
      fullName: "Nguyễn Thị Thu Thiếp",
      shortName: "Thu Thiếp",
      initial: "T",
      roleLabel: "Cô Dâu",
    },
  },

  // 3. Thông tin Gia Đình Hai Họ
  families: {
    groomSide: {
      title: "NHÀ TRAI",
      father: "Bố: Trần Văn Trường",
      mother: "Mẹ: Vương Thị Nhân",
      location: "Tổ 9, Phường Bình Thuận, Tỉnh Tuyên Quang",
    },
    brideSide: {
      title: "NHÀ GÁI",
      father: "",
      mother: "Mẹ: Hà Thị Thắm",
      location: "Thôn Nà Thài, Xã Thanh Thủy, Tỉnh Tuyên Quang",
    },
  },

  // 4. Ngày Cưới Chung Cho Cả Hai Họ (Hiển thị trên Hero & Đếm ngược)
  weddingDate: {
    isoTarget: "2027-01-01T18:00:00+07:00",
    displayDots: "01 — 02 . 01 . 2027",
    dayOfWeek: "Thứ Sáu & Thứ Bảy",
    solarText: "Nhà Gái: 18:00 (01/01)  •  Nhà Trai: 09:30 (02/01)",
    lunarText: "24 & 25 tháng 11 năm Bính Ngọ",
  },

  // 5. Cấu hình Nhẫn Kim Cương 3D
  ring3D: {
    glbPath: "models/ring.glb",
    autoRotateSpeed: 0.65,
  },

  // 6. Lời Ngỏ & Khung Phim Kỷ Niệm (Ngắn gọn, tinh tế, dùng chung 2 họ)
  story: {
    eyebrow: "LỜI NGỎ",
    title: "Hành Trình Chung Một Mái Nhà",
    prologue:
      "Hạnh phúc trọn vẹn nhất là khi hai hành trình khép lại để cùng mở ra một chương mới. Trân trọng kính mời Quý khách đến chung vui và nâng ly chúc phúc cùng hai bên gia đình chúng tôi.",
    signatureQuote: "“Trăm năm tình viên mãn — Bạc đầu nghĩa phu thê.”",
    video: {
      url: "",
      poster: "./images/wedding-04-wide.jpg",
      reelSlides: [
        "./images/wedding-04-wide.jpg",
        "./images/reel-hy-wide.jpg",
        "./images/reel-arch-wide.jpg",
      ],
      caption: "KỶ NIỆM NGÀY CHUNG ĐÔI • TRUNG KIÊN & THU THIẾP",
    },
  },

  // 7. Bộ Ảnh Cưới Tạp Chí Tuyển Chọn
  editorialGallery: {
    eyebrow: "ALBUM CƯỚI",
    title: "Khoảnh Khắc Lưu Giữ",
    interludeQuote: "“Từ ánh nhìn đầu tiên đến cái nắm tay đi hết trăm năm.”",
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
        alt: "Ánh nhìn trìu mến của Trung Kiên và Thu Thiếp",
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
  },

  // 8. Lịch Trình Hôn Lễ (Cân đối Nhà Gái 18:00 01/01 & Nhà Trai 09:30 02/01)
  schedule: [
    {
      id: "bride-family",
      tag: "NHÀ GÁI",
      title: "Tiệc Mừng Nhà Gái",
      time: "18:00 • 01/01/2027",
      solarDate: "18:00 — Thứ Sáu, ngày 01/01/2027",
      lunarDate: "Ngày 24 tháng 11 năm Bính Ngọ",
      venueName: "Tại Tư Gia Nhà Gái",
      address: "Thôn Nà Thài, Xã Thanh Thủy, Tỉnh Tuyên Quang",
      note: "Tiệc rượu thân mật mừng lễ vu quy cùng gia đình Nhà Gái.",
      icsStart: "20270101T180000",
      icsEnd: "20270101T210000",
    },
    {
      id: "groom-ceremony",
      tag: "NHÀ TRAI",
      title: "Lễ Thành Hôn",
      time: "09:30 • 02/01/2027",
      solarDate: "09:30 — Thứ Bảy, ngày 02/01/2027",
      lunarDate: "Ngày 25 tháng 11 năm Bính Ngọ",
      venueName: "Tại Tư Gia Nhà Trai",
      address: "Tổ 9, Phường Bình Thuận, Tỉnh Tuyên Quang",
      note: "Nghi lễ thành hôn & tiệc rượu chung vui cùng gia đình Nhà Trai.",
      icsStart: "20270102T093000",
      icsEnd: "20270102T123000",
    },
  ],

  // 9. Bản đồ Dark-Mode & Chỉ đường (Đã gắn đúng tọa độ ghim Google Maps Nhà Trai)
  location: {
    eyebrow: "ĐỊA ĐIỂM & CHỈ ĐƯỜNG",
    venues: {
      groom: {
        tabLabel: "Nhà Trai • 02/01",
        venueName: "Tư Gia Nhà Trai",
        hallName: "09:30 — Thứ Bảy, 02/01/2027",
        address: "Tổ 9, Phường Bình Thuận, Tỉnh Tuyên Quang",
        guidanceNote:
          "Bấm nút bên dưới để mở dẫn đường chuẩn tới vị trí đã ghim.",
        embedMapUrl:
          "https://maps.google.com/maps?q=21.5551743,105.3248273&t=&z=16&ie=UTF8&iwloc=&output=embed",
        directionsUrl: "https://maps.app.goo.gl/JjBnc3FL98HXrCSTA?g_st=ic",
      },
      bride: {
        tabLabel: "Nhà Gái • 01/01",
        venueName: "Tư Gia Nhà Gái",
        hallName: "18:00 — Thứ Sáu, 01/01/2027",
        address: "Thôn Nà Thài, Xã Thanh Thủy, Tỉnh Tuyên Quang",
        guidanceNote: "Bấm nút bên dưới để mở dẫn đường trên Google Maps.",
        embedMapUrl:
          "https://maps.google.com/maps?q=X%C3%A3%20Thanh%20Th%E1%BB%A7y,%20Tuy%C3%AAn%20Quang&t=&z=14&ie=UTF8&iwloc=&output=embed",
        directionsUrl:
          "https://www.google.com/maps/search/?api=1&query=Th%C3%B4n+N%C3%A0+Th%C3%A0i+X%C3%A3+Thanh+Th%E1%BB%A7y+Tuy%C3%AAn+Quang",
      },
    },
  },

  // 10. Form Xác Nhận Tham Dự (RSVP)
  rsvp: {
    eyebrow: "R.S.V.P",
    title: "Xác Nhận Tham Dự",
    subtitle:
      "Sự hiện diện của Quý khách là niềm vinh hạnh lớn lao của hai bên gia đình.",
    googleSheetsWebhookUrl:
      "https://script.google.com/macros/s/AKfycbzq-_shLJeQMQWY6BqFOfzkKNq1THTr0xMyiBqgHay-sOGyYeXz57MCTzVIZAAFcPBuNw/exec",
    suggestedWishes: [
      "Chúc Trung Kiên & Thu Thiếp trăm năm hạnh phúc!",
      "Chúc hai bạn trọn đời viên mãn, mãi yêu thương nhau!",
      "Hẹn gặp hai vợ chồng trong ngày vui đầu năm mới!",
    ],
  },

  // 11. Hộp Quà Mừng Cưới (2 Mã QR VietinBank)
  giftBox: {
    triggerButtonLabel: "Gửi Quà Mừng Cưới",
    modalTitle: "Mừng Hạnh Phúc",
    modalNote:
      "Tình cảm và lời chúc của Quý khách là món quà trân quý nhất đối với vợ chồng chúng tôi.",
    groomAccount: {
      tabLabel: "Nhà Trai",
      ownerRole: "Chú Rể",
      bankName: "VietinBank — CN Vĩnh Phúc",
      accountName: "TRAN TRUNG KIEN",
      accountNumber: "107876582367",
      branch: "PGD Thăng Long Vĩnh Phúc",
      qrUrl: "./images/qr-trung-kien.jpg",
    },
    brideAccount: {
      tabLabel: "Nhà Gái",
      ownerRole: "Cô Dâu",
      bankName: "VietinBank — CN Vĩnh Phúc",
      accountName: "NGUYEN THI THU THIEP",
      accountNumber: "102878059826",
      branch: "PGD Thăng Long Vĩnh Phúc",
      qrUrl: "./images/qr-thu-thiep.jpg",
    },
  },

  // 12. Nhạc nền
  music: {
    title: "Cưới Đi — 2T x Changg",
    artist: "Prod. So Hi x Flowz",
    url: "./music/cuoi-di-2t-changg.mp3",
    enableSynthFallback: true,
  },
};

/**
 * Hàm gửi RSVP lên Google Sheets Webhook
 */
export async function sendRsvpToWebhook(formData) {
  const payload = {
    guestName: formData.guestName.trim(),
    attendance:
      formData.attendance === "attending" ? "Sẽ tham dự" : "Không thể đến",
    message: formData.message.trim(),
    createdAt: new Date().toLocaleString("vi-VN"),
  };

  try {
    const history = JSON.parse(
      localStorage.getItem("cinematic_rsvp_log") || "[]",
    );
    localStorage.setItem(
      "cinematic_rsvp_log",
      JSON.stringify([payload, ...history].slice(0, 20)),
    );
  } catch {
    // Bỏ qua nếu WebView chặn localStorage
  }

  if (weddingData.rsvp.googleSheetsWebhookUrl) {
    await fetch(weddingData.rsvp.googleSheetsWebhookUrl, {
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
