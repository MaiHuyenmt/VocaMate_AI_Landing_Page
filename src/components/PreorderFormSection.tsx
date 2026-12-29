import { useState, type FormEvent } from "react";
import { isPreorderPackageSoldOut, vocamateConfig, type PackageClaims, type PackageId } from "../data/vocamate";

interface Props {
  selectedPackage: PackageId | null;
  onSelect: (id: PackageId) => void;
  onSuccess: () => void;
  claimedByPackage?: PackageClaims;
}

interface Lead {
  name: string;
  phone: string;
  age: string;
  packageId: PackageId;
  createdAt: string;
}

const WEBHOOK_PATTERN = /^https:\/\/script\.google\.com\/(a\/)?macros\/.+\/exec$/;

async function sendToSheet(rawUrl: string, lead: Lead) {
  const url = rawUrl.trim();
  // URL thiếu https:// sẽ bị trình duyệt gửi về chính website và trả về lỗi 405.
  if (!WEBHOOK_PATTERN.test(url)) {
    throw new Error(`VITE_SHEETS_WEBHOOK_URL không hợp lệ: "${rawUrl}". Cần dạng https://script.google.com/macros/s/.../exec`);
  }
  // text/plain giúp tránh preflight OPTIONS mà Apps Script không hỗ trợ.
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ ...lead, package: lead.packageId })
  });
  const result = await response.json();
  if (result.status !== "ok") throw new Error(result.message ?? "Apps Script báo lỗi");
}

export function PreorderFormSection({ selectedPackage, onSelect, onSuccess, claimedByPackage }: Props) {
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { preorderForm, pricing, sheetsWebhookUrl } = vocamateConfig;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedPackage) {
      setStatus("Vui lòng chọn một gói còn suất.");
      return;
    }
    const selectedPackageConfig = pricing.packages.find((pkg) => pkg.id === selectedPackage);
    if (!selectedPackageConfig || isPreorderPackageSoldOut(selectedPackageConfig, claimedByPackage)) {
      setStatus("Đã đủ số lượng");
      return;
    }
    const form = event.currentTarget;
    const data = new FormData(form);
    const lead: Lead = {
      name: String(data.get("name") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      age: String(data.get("age") ?? ""),
      packageId: selectedPackage,
      createdAt: new Date().toISOString()
    };
    setSubmitting(true);
    setStatus("");

    try {
      const parsed = JSON.parse(localStorage.getItem("vocamate-leads") ?? "[]");
      const stored = (Array.isArray(parsed) ? parsed : []) as Lead[];
      stored.push(lead);
      localStorage.setItem("vocamate-leads", JSON.stringify(stored));

      if (sheetsWebhookUrl) {
        try {
          await sendToSheet(sheetsWebhookUrl, lead);
          setStatus(preorderForm.success);
        } catch (error) {
          console.error("Gửi Google Sheets thất bại:", error);
          setStatus("Đã lưu đăng ký trên thiết bị này. Kết nối Google Sheets đang tạm lỗi — đội ngũ sẽ kiểm tra lại.");
        }
      } else {
        setStatus(preorderForm.success);
      }
      onSuccess();
      form.reset();
    } catch {
      setStatus("Không thể lưu đăng ký. Anh/chị vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="preorder-form" className="bg-voca-cream py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 md:items-center lg:px-10">
        <div>
          <p className="text-sm font-black uppercase tracking-wide text-voca-mint">Giữ suất trước — chọn gói sau</p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-voca-navy">{preorderForm.title}</h2>
          <p className="mt-5 text-slate-600">Điền 4 thông tin dưới đây. Đội ngũ sẽ gửi xác nhận qua Zalo và cập nhật khi bản chạy thử Tháng 3 sẵn sàng.</p>
          <p className="mt-5 rounded-2xl bg-white p-4 text-sm font-bold text-voca-mint">✓ Không cần thanh toán ngay — chỉ đăng ký quan tâm.</p>
        </div>
        <form onSubmit={submit} className="w-full rounded-3xl bg-white p-4 shadow-xl sm:p-6 md:p-8">
          <label className="block text-sm font-bold">Họ tên / Cách gọi<input name="name" required placeholder="Nguyễn Văn A" className="mt-2 min-h-12 w-full rounded-xl border border-slate-200 px-4 py-3 text-base outline-none focus:border-voca-mint" /></label>
          <label className="mt-4 block text-sm font-bold">Số điện thoại / Zalo<input name="phone" required pattern="[0-9+ ]{9,15}" placeholder="0900 000 000" className="mt-2 min-h-12 w-full rounded-xl border border-slate-200 px-4 py-3 text-base outline-none focus:border-voca-mint" /></label>
          <label className="mt-4 block text-sm font-bold">Độ tuổi của bé<select name="age" required defaultValue="" className="mt-2 min-h-12 w-full rounded-xl border border-slate-200 px-4 py-3 text-base outline-none focus:border-voca-mint"><option value="" disabled>Chọn độ tuổi</option>{preorderForm.ageOptions.map((age) => <option key={age}>{age}</option>)}</select></label>
          <label className="mt-4 block text-sm font-bold">Gói ưu đãi<select value={selectedPackage ?? ""} onChange={(event) => onSelect(event.target.value as PackageId)} required className="mt-2 min-h-12 w-full rounded-xl border border-slate-200 px-4 py-3 text-base outline-none focus:border-voca-mint">
            <option value="" disabled>Chọn gói còn suất</option>
            {pricing.packages.map((pkg) => {
              const soldOut = isPreorderPackageSoldOut(pkg, claimedByPackage);
              return <option key={pkg.id} value={pkg.id} disabled={soldOut}>{pkg.shortName}{soldOut ? " — (Đã đủ số lượng)" : ""}</option>;
            })}
          </select></label>
          <button disabled={submitting} className="mt-6 min-h-12 w-full whitespace-nowrap rounded-full bg-voca-amber px-4 py-4 text-base font-black text-voca-navy shadow-lg shadow-amber-200 hover:bg-voca-amber-hover disabled:opacity-60">{submitting ? "Đang xác nhận..." : "Xác nhận giữ suất ưu đãi →"}</button>
          <p role="status" className="mt-4 min-h-12 text-center text-sm font-bold leading-6 text-voca-mint">{status}</p>
        </form>
      </div>
    </section>
  );
}
