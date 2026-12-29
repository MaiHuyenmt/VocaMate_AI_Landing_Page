export type PackageId = "super" | "early" | "pioneer" | "standard";

export interface PreorderPackage {
  id: PackageId;
  name: string;
  shortName: string;
  discount: number;
  price: number;
  originalPrice: number;
  quantity: string;
  benefits: string[];
  featured?: boolean;
  quota?: number;
  claimedCount?: number;
  soldOut?: boolean;
}

export type PackageClaims = Partial<Record<PackageId, number>>;

export function isPreorderPackageSoldOut(
  pkg: PreorderPackage,
  claimedByPackage?: PackageClaims
) {
  if (pkg.soldOut) return true;
  if (typeof pkg.quota !== "number") return false;
  const claimed = (claimedByPackage?.[pkg.id] ?? 0) + (pkg.claimedCount ?? 0);
  return claimed >= pkg.quota;
}

const configuredWebhook = import.meta.env.VITE_SHEETS_WEBHOOK_URL?.trim();
const liveWebhook =
  "https://script.google.com/macros/s/AKfycby3uOJzNE7nI0vx4ptyZbdBcLv-9TVcBcuNhDVxTJZIfMnIShR_2coh2ELXKa0arhhY/exec";

export const vocamateConfig = {
  brand: "VocaMate AI",
  sheetsWebhookUrl:
    configuredWebhook && !configuredWebhook.includes("DEPLOYMENT_ID")
      ? configuredWebhook
      : liveWebhook,
  images: {
    hero: "/assets/product.webp",
    infographic: "/images/vocamate-infographic.jpg",
    fallback: "/images/fallback.svg"
  },
  hero: {
    tagline: "MÁY ĐỌC THẺ AI • CHO BÉ 4–8 TUỔI",
    headline: "Bé luyện nói,",
    headlineAccent: "AI lắng nghe",
    subheadline: "VocaMate AI là máy đọc thẻ tiếng Anh cho bé 4–8 tuổi. Bé chọn thẻ, nghe mẫu rõ ràng, AI lắng nghe và gợi ý cách sửa từng âm ngay trên máy.",
    note: "Chưa cần đặt cọc · Dự kiến giao tháng 9/2027",
    benefits: [
      { title: "Không màn hình", text: "Bé học tập trung, không cận thị." },
      { title: "AI sửa phát âm", text: "Phản hồi ngay sau mỗi lần đọc." },
      { title: "100 thẻ từ vựng", text: "Chủ đề phong phú, bé không chán." }
    ]
  },
  painPoints: {
    title: "Muốn con giỏi phát âm sớm, nhưng bố mẹ đang mắc kẹt ở đâu?",
    items: [
      { title: "Dùng App trên điện thoại/iPad", text: "Con dễ mỏi mắt, tăng nguy cơ cận thị và chỉ cần bố mẹ quay đi là tự chuyển sang xem hoạt hình, chơi game." },
      { title: "Bố mẹ tự dạy bằng sách/thẻ giấy", text: "Đi làm về muộn chỉ rảnh 15–20 phút mỗi tối; nhiều bố mẹ không tự tin phát âm chuẩn nên sợ dạy sai cho con từ gốc." },
      { title: "Mua máy đọc thẻ giá rẻ", text: "Máy chỉ đọc 1 chiều, không nghe được bé đọc đúng hay sai để sửa, con chơi vài hôm là chán bỏ xó." }
    ]
  },
  solution: {
    title: "Từ tấm thẻ đến tiếng nói của con",
    intro: "Bé chọn thẻ quen thuộc, nghe mẫu, đọc theo và nhận phản hồi ngay trên máy. Mỗi lần đúng là một bước tiến nhỏ.",
    lessons: [
      {
        title: "Chọn một tấm thẻ",
        text: "Bé thích chú cún? Chỉ cần đưa thẻ “dog” vào khe trên máy. VocaMate AI đọc từ tiếng Anh và giải thích nghĩa cho bé.",
        image: "/assets/01-card.webp",
        alt: "Đưa thẻ hình chú chó vào máy"
      },
      {
        title: "Nghe mẫu rồi đọc theo",
        text: "Bé bấm nút micro màu vàng và nói “dog”. AI lắng nghe từng âm, kể cả âm /ɡ/ ở cuối từ mà bé có thể bỏ sót.",
        image: "/assets/02-speak.webp",
        alt: "Bé luyện nói với VocaMate AI"
      },
      {
        title: "Nhìn đèn để biết cách sửa",
        text: "Xanh: bé đọc tốt và được cộng sao. Vàng: máy gợi ý âm cần sửa. Hồng: máy đọc chậm để bé thử lại.",
        image: "/assets/03-feedback.webp",
        alt: "Ba đèn báo xanh, vàng và hồng"
      },
      {
        title: "Cùng bố mẹ xem tiến bộ",
        text: "Bé tích sao để nhận thưởng. Bố mẹ xem lại những từ con đã tập và theo dõi phát âm qua web hoặc ứng dụng.",
        image: "/assets/04-rewards.webp",
        alt: "Minh họa báo cáo tiến độ dành cho bố mẹ"
      }
    ],
    steps: [
      { title: "Quẹt thẻ", text: "Chọn chủ đề con yêu thích và quẹt thẻ vào máy." },
      { title: "Nghe & Đọc theo", text: "Bé nghe phát âm chuẩn và bắt chước ngay." },
      { title: "AI chấm & Sửa lỗi ngay", text: "Đèn xanh / vàng / hồng cùng giọng khích lệ giúp bé sửa từng lỗi." }
    ],
    comparison: [
      ["Bảo vệ mắt (Không màn hình)", "Có", "Không", "Có"],
      ["AI nghe & sửa phát âm cho bé", "Không", "Có", "Có"],
      ["Chống xao nhãng (YouTube/Game)", "Có", "Không", "Có"],
      ["Báo cáo tiến độ cho bố mẹ", "Không", "Có", "Có (qua Web/App)"]
    ]
  },
  ecosystem: {
    title: "Hôm nay bé muốn học từ gì?",
    intro: "Bộ khởi đầu gồm máy VocaMate AI dùng pin sạc, 100 thẻ từ vựng, cáp sạc và hướng dẫn nhanh.",
    topics: [
      { title: "lion", meaning: "Sư tử", image: "/assets/topic-animals.svg" },
      { title: "apple", meaning: "Quả táo", image: "/assets/topic-fruits.svg" },
      { title: "car", meaning: "Ô tô", image: "/assets/topic-vehicles.svg" },
      { title: "burger", meaning: "Bánh mì kẹp", image: "/assets/topic-foods.svg" },
      { title: "house", meaning: "Ngôi nhà", image: "/assets/topic-daily-life.svg" }
    ],
    standard: ["01 Máy VocaMate AI (nhựa ABS, bo góc, pin sạc)", "100 thẻ từ vựng nền tảng", "Cáp sạc + HDSD nhanh"],
    extension: ["Kho thẻ chủ đề: Gia đình, Trường học, Phương tiện, Động vật, Cambridge Starters...", "Phụ kiện Skin cá nhân hóa: ốp silicon, mũ, áo, kính", "Web/App theo dõi cho bố mẹ"]
  },
  pricing: {
    title: "Giữ suất sớm, tiết kiệm đến 30%",
    description: "Giá dự kiến của bộ khởi đầu là 1.490.000đ. Trong giai đoạn khảo sát, bố mẹ có thể đăng ký miễn phí. Ưu đãi áp dụng theo thứ tự đăng ký.",
    initialRegistered: 0,
    target: 100,
    packages: [
      {
        id: "super",
        name: "Super Early Bird",
        shortName: "Super Early Bird -30%",
        discount: 30,
        price: 1043000,
        originalPrice: 1490000,
        quantity: "20 suất đầu tiên",
        benefits: ["Bộ gốc (1 máy + 100 thẻ)", "Tặng kèm 01 bộ Skin trang trí tự chọn", "Ưu tiên nhận máy sớm nhất + mời test bản POC"],
        featured: true,
        quota: 20,
        claimedCount: 0
      },
      {
        id: "early",
        name: "Early Bird",
        shortName: "Early Bird -20%",
        discount: 20,
        price: 1192000,
        originalPrice: 1490000,
        quantity: "30 suất tiếp theo",
        benefits: ["Bộ gốc (1 máy + 100 thẻ)", "Tặng kèm 01 bộ thẻ chủ đề mở rộng (50 thẻ)", "Ưu tiên giao hàng đợt 1"],
        quota: 30,
        claimedCount: 0
      },
      {
        id: "pioneer",
        name: "Tiên Phong",
        shortName: "Tiên Phong -10%",
        discount: 10,
        price: 1341000,
        originalPrice: 1490000,
        quantity: "50 suất tiếp theo",
        benefits: ["Bộ gốc (1 máy + 100 thẻ)", "Miễn phí dùng thử 3 tháng gói báo cáo nâng cao"],
        quota: 50,
        claimedCount: 0
      },
      {
        id: "standard",
        name: "Tiêu Chuẩn",
        shortName: "Tiêu Chuẩn -5%",
        discount: 5,
        price: 1415000,
        originalPrice: 1490000,
        quantity: "Không giới hạn (đến hết tháng 8)",
        benefits: ["Bộ gốc (1 máy + 100 thẻ)", "Miễn phí vận chuyển toàn quốc khi mở bán"],
        quota: undefined,
        claimedCount: 0,
        soldOut: false
      }
    ] satisfies PreorderPackage[],
    policy: ["Giữ suất 0đ trong giai đoạn khảo sát / cọc 50.000đ", "Không thu đủ tiền trước khi giao", "Hoàn cọc 100% trong 24h nếu đổi ý", "Bảo hành 1 đổi 1 trong 30 ngày"]
  },
  roadmap: {
    title: "Khi nào bé sẽ được cầm VocaMate AI trên tay?",
    milestones: [
      { date: "Tháng 03/2027", title: "POC & vỏ 3D", text: "Hoàn thiện nguyên mẫu chạy thử và thiết kế vỏ." },
      { date: "Tháng 06/2027", title: "Pre-order chính thức", text: "Mở đặt trước chính thức và xác nhận số lượng." },
      { date: "Tháng 09/2027", title: "Ra mắt & giao hàng", text: "Giao máy theo thứ tự đăng ký và gói ưu đãi." }
    ],
    faq: [
      { question: "Khi nào gia đình có thể nhận máy?", answer: "VocaMate AI đang được phát triển. Dự kiến tháng 3/2027 có nguyên mẫu chạy thử, tháng 6/2027 mở đặt trước và tháng 9/2027 bắt đầu giao theo thứ tự đăng ký và gói ưu đãi." },
      { question: "Giữ suất 0đ có cần chuyển khoản không?", answer: "Không. Khi mở đặt trước chính thức, khoản cọc là 50.000đ. Bố mẹ không phải trả toàn bộ tiền trước khi giao máy." },
      { question: "Nếu đổi ý, bố mẹ có được hoàn cọc?", answer: "Theo chính sách dự kiến, VocaMate AI hoàn 100% tiền cọc trong 24 giờ nếu bố mẹ đổi ý. Máy có chính sách bảo hành một đổi một trong 30 ngày." },
      { question: "Bé có cần dùng điện thoại để học?", answer: "Bé nghe mẫu, nói vào micro và nhận phản hồi ngay trên máy. Phần web và ứng dụng dành cho bố mẹ theo dõi tiến độ." }
    ]
  },
  preorderForm: {
    title: "Giữ ngay suất ưu đãi giảm tới 30% cho bé!",
    success: "Cảm ơn anh/chị đã đăng ký giữ suất cùng VocaMate AI! Đội ngũ dự án sẽ gửi xác nhận qua Zalo và cập nhật ngay khi bản chạy thử Tháng 3 sẵn sàng.",
    ageOptions: ["4–6 tuổi", "7–8 tuổi", "Khác"]
  }
} as const;

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("vi-VN").format(value) + "đ";
