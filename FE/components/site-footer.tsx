import Link from 'next/link'
import { ScanLine } from 'lucide-react'

const tech = ['YOLOv8', 'Faster R-CNN', 'FastAPI', 'OpenCV', 'Docker', 'Roboflow']

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ScanLine className="size-5" />
            </span>
            <span className="text-sm font-bold">VTSR</span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Hệ thống nhận diện biển báo giao thông Việt Nam ứng dụng Deep
            Learning và Computer Vision. Đề tài nghiên cứu khoa học.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-sm font-semibold">Điều hướng</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Trang chủ
            </Link>
            <Link href="/he-thong" className="hover:text-foreground">
              Hệ thống nhận diện
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-sm font-semibold">Công nghệ</h4>
          <div className="flex flex-wrap gap-2">
            {tech.map((t) => (
              <span
                key={t}
                className="rounded-md bg-card px-2.5 py-1 font-mono text-xs text-muted-foreground ring-1 ring-border"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-muted-foreground sm:px-6 lg:px-8">
          Đồ án nghiên cứu Trí tuệ nhân tạo · Computer Vision · Deep Learning ·
          2026
        </div>
      </div>
    </footer>
  )
}
