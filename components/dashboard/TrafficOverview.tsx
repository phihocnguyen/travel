import { ArrowUpRight, Eye, MousePointerClick, Search, ScrollText, Users, Video, Download } from 'lucide-react';
import type { ComponentType } from 'react';

const number = (value: number) => value.toLocaleString('vi-VN');

const activity = [
  { label: 'Lượt xem trang', value: 1824, icon: Eye, color: '#456653', background: '#eaf1e6' },
  { label: 'Lượt cuộn trang', value: 1136, icon: ScrollText, color: '#80632d', background: '#faf2df' },
  { label: 'Tìm kiếm trên trang', value: 94, icon: Search, color: '#3a7183', background: '#e5f2f4' },
  { label: 'Nhấp liên kết ngoài', value: 57, icon: MousePointerClick, color: '#705e91', background: '#f0ebf8' },
  { label: 'Tương tác video', value: 261, icon: Video, color: '#a35553', background: '#faecea' },
  { label: 'Lượt tải xuống', value: 34, icon: Download, color: '#4d6f87', background: '#eaf1f7' },
] satisfies { label: string; value: number; icon: ComponentType<{ className?: string }>; color: string; background: string }[];

const dailyViews = [238, 261, 219, 284, 247, 309, 266];
const topPages = [
  { label: 'Trang chủ', path: '/', views: 632 },
  { label: 'Khám phá', path: '/explore', views: 438 },
  { label: 'Bản đồ trải nghiệm', path: '/map', views: 304 },
  { label: 'Bài viết cộng đồng', path: '/blog', views: 226 },
];

export default function TrafficOverview({ visits, users }: { visits: number; users: number }) {
  const average = users ? (visits / users).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) : '0';
  const scrollRate = Math.round(activity[1].value / activity[0].value * 100);
  const searchRate = (activity[2].value / activity[0].value * 100).toLocaleString('vi-VN', { maximumFractionDigits: 1 });
  return <section aria-labelledby="traffic-heading" className="space-y-4">
    <div className="flex flex-wrap items-end justify-between gap-2">
      <div><h2 id="traffic-heading" className="text-lg font-semibold tracking-tight text-[#36503f]">Lưu lượng & tương tác</h2><p className="mt-1 text-sm text-[#71806d]">Theo dõi hành vi và mức độ quan tâm trên website.</p></div>
      <span className="rounded-full border border-[#dce6d5] bg-white px-3 py-1.5 text-xs font-medium text-[#456653]">Tương tác · 7 ngày gần nhất</span>
    </div>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <div className="rounded-2xl border border-[#dce7d8] bg-[#e9f1e5] p-4 sm:p-5">
        <div className="flex items-start justify-between"><span className="text-sm font-medium text-[#456653]">Lượt truy cập</span><span className="rounded-xl bg-white/70 p-2 text-[#456653]"><Users className="h-5 w-5" /></span></div>
        <p className="mt-3 text-3xl font-semibold tabular-nums tracking-tight text-[#294334]">{number(visits)}</p>
        <p className="mt-2 text-xs text-[#667c69]">Tổng số lần đăng nhập của {number(users)} người dùng từ trước đến nay</p>
      </div>
      {activity.map(({ label, value, icon: Icon, color, background }) => <div key={label} className="rounded-2xl border border-[#e3e9dd] bg-white p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2"><span className="text-sm font-medium text-[#637363]">{label}</span><span className="rounded-xl p-2" style={{ background, color }}><Icon className="h-5 w-5" /></span></div>
        <p className="mt-3 text-3xl font-semibold tabular-nums tracking-tight text-[#294334]">{number(value)}</p>
        <p className="mt-2 text-xs text-[#879384]">Trong 7 ngày gần nhất</p>
      </div>)}
    </div>
    <div className="grid gap-4 xl:grid-cols-[1.2fr_1fr]">
      <div className="rounded-3xl border border-[#e3e9dd] bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-sm font-semibold text-[#36503f]">Xu hướng xem trang</h3><p className="mt-1 text-xs text-[#829077]">Lượt xem theo ngày trong 7 ngày gần nhất</p></div><span className="flex items-center gap-1 text-xs font-medium text-[#456653]"><ArrowUpRight className="h-4 w-4" /> Cao nhất: 309 lượt/ngày</span></div>
        <div className="mt-6 flex h-36 items-end gap-2 sm:gap-3" role="img" aria-label={`Lượt xem trang từng ngày: ${dailyViews.map(number).join(', ')}`}>
          {dailyViews.map((value, index) => <div key={index} className="flex h-full flex-1 flex-col justify-end gap-2"><div className="relative flex-1"><div className="absolute inset-x-0 bottom-0 rounded-t-lg bg-[#6b936e]" style={{ height: `${value / Math.max(...dailyViews) * 100}%` }} /></div><span className="text-center text-xs text-[#829077]">N{index + 1}</span></div>)}
        </div>
      </div>
      <div className="rounded-3xl border border-[#e3e9dd] bg-white p-5">
        <h3 className="text-sm font-semibold text-[#36503f]">Trang được xem nhiều</h3><p className="mt-1 text-xs text-[#829077]">Các nội dung thu hút lượt xem</p>
        <div className="mt-5 space-y-4">{topPages.map(page => <div key={page.path}><div className="mb-1.5 flex justify-between gap-3 text-xs"><span className="font-medium text-[#536b56]">{page.label}</span><strong className="tabular-nums text-[#36503f]">{number(page.views)}</strong></div><div className="h-2 rounded-full bg-[#f0f3e9]"><div className="h-2 rounded-full bg-[#91aa74]" style={{ width: `${page.views / topPages[0].views * 100}%` }} /></div></div>)}</div>
      </div>
    </div>
    <div className="grid gap-3 md:grid-cols-3">
      <div className="rounded-2xl border border-[#e3e9dd] bg-white p-4"><p className="text-xs font-medium text-[#829077]">Mức độ khám phá</p><p className="mt-2 text-2xl font-semibold text-[#36503f]">{scrollRate}%</p><p className="mt-1 text-xs leading-relaxed text-[#71806d]">Lượt cuộn trang so với lượt xem trang.</p></div>
      <div className="rounded-2xl border border-[#e3e9dd] bg-white p-4"><p className="text-xs font-medium text-[#829077]">Nhu cầu tìm kiếm</p><p className="mt-2 text-2xl font-semibold text-[#36503f]">{searchRate}%</p><p className="mt-1 text-xs leading-relaxed text-[#71806d]">Lượt tìm kiếm nội bộ trên mỗi lượt xem trang.</p></div>
      <div className="rounded-2xl border border-[#e3e9dd] bg-white p-4"><p className="text-xs font-medium text-[#829077]">Tần suất quay lại</p><p className="mt-2 text-2xl font-semibold text-[#36503f]">{average} lần</p><p className="mt-1 text-xs leading-relaxed text-[#71806d]">Số lần đăng nhập trung bình trên mỗi người dùng.</p></div>
    </div>
  </section>;
}
