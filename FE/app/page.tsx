import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  ScanLine,
  Target,
  Layers,
  Gauge,
  ShieldCheck,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { technologies, signGroups } from '@/lib/data'

export default function HomePage() {
  return (
    <main className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-secondary/30">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-6">
            <Badge
              variant="outline"
              className="w-fit gap-1.5 border-primary/30 bg-primary/5 text-primary"
            >
              <ScanLine className="size-3.5" />
              Computer Vision · Deep Learning
            </Badge>
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Nhận diện biển báo giao thông{' '}
              <span className="text-primary">Việt Nam</span> bằng AI
            </h1>
            <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Hệ thống ứng dụng YOLOv8, Faster R-CNN và Computer Vision để phát
              hiện, phân loại biển báo giao thông theo thời gian thực — kèm
              bounding box và confidence score, cung cấp qua REST API FastAPI.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/he-thong"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Bắt đầu nhận diện
                <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-4 border-t border-border pt-6">
              <Stat value="0.984" label="mAP@50" />
              <Stat value="66.7" label="FPS (YOLOv8m)" />
              <Stat value="4" label="Nhóm biển báo" />
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
              <Image
                src="/hero-detection.png"
                alt="Trực quan hóa phát hiện biển báo giao thông với bounding box"
                width={720}
                height={540}
                priority
                className="h-auto w-full"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 hidden rounded-lg border border-border bg-card px-4 py-3 shadow-lg sm:block">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-success" />
                <span className="font-mono text-xs text-muted-foreground">
                  Detected: Giới hạn tốc độ 60 ·{' '}
                  <span className="text-success">98.4%</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Mục tiêu nghiên cứu
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight">
            Xây dựng hệ thống nhận diện chính xác và thời gian thực
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Feature
            icon={Target}
            title="Phát hiện chính xác"
            desc="Định vị biển báo trong ảnh giao thông với bounding box và độ tin cậy cao."
          />
          <Feature
            icon={Layers}
            title="Phân loại nhóm biển"
            desc="Phân loại biển cấm, nguy hiểm, hiệu lệnh và chỉ dẫn theo chuẩn QCVN."
          />
          <Feature
            icon={Gauge}
            title="Hiệu năng thời gian thực"
            desc="Tối ưu tốc độ suy luận đạt trên 60 FPS phù hợp ứng dụng thực tế."
          />
          <Feature
            icon={ShieldCheck}
            title="Ý nghĩa thực tiễn"
            desc="Hỗ trợ xe tự hành, giám sát giao thông và an toàn đường bộ."
          />
        </div>
      </section>

      {/* Sign groups */}
      <section className="border-y border-border bg-secondary/30">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-3">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Đối tượng nhận diện
            </span>
            <h2 className="text-balance text-3xl font-bold tracking-tight">
              Bốn nhóm biển báo giao thông Việt Nam
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {signGroups.map((group) => (
              <Card key={group.id} className="border-border">
                <CardContent className="flex flex-col gap-3 p-5">
                  <Badge variant="secondary" className="w-fit font-normal">
                    {group.shape}
                  </Badge>
                  <h3 className={`text-lg font-semibold ${group.color}`}>
                    {group.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {group.description}
                  </p>
                  <ul className="mt-1 flex flex-col gap-1.5">
                    {group.examples.map((ex) => (
                      <li
                        key={ex}
                        className="flex items-center gap-2 text-xs text-muted-foreground"
                      >
                        <span className="size-1 rounded-full bg-foreground/40" />
                        {ex}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Công nghệ chính
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight">
            Tech Stack của hệ thống
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech) => (
            <Card key={tech.name} className="border-border">
              <CardContent className="flex flex-col gap-2 p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-base font-bold">
                    {tech.name}
                  </span>
                  <Badge variant="outline" className="text-xs font-normal">
                    {tech.role}
                  </Badge>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {tech.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-6 rounded-2xl bg-sidebar px-8 py-14 text-center text-sidebar-foreground">
            <h2 className="max-w-2xl text-balance text-3xl font-bold tracking-tight">
              Trải nghiệm hệ thống nhận diện biển báo ngay
            </h2>
            <p className="max-w-xl text-pretty text-sm leading-relaxed text-sidebar-foreground/70">
              Tải lên ảnh giao thông và xem mô hình AI phát hiện, phân loại biển
              báo cùng confidence score trong thời gian thực.
            </p>
            <Link
              href="/he-thong"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Mở hệ thống nhận diện
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-mono text-2xl font-bold text-foreground">
        {value}
      </span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  )
}

function Feature({
  icon: Icon,
  title,
  desc,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  desc: string
}) {
  return (
    <Card className="border-border">
      <CardContent className="flex flex-col gap-3 p-5">
        <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="size-5" />
        </span>
        <h3 className="text-base font-semibold">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
      </CardContent>
    </Card>
  )
}
