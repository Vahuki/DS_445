import { RecognitionWorkspace } from '@/components/recognition-workspace'

export const metadata = {
  title: 'Hệ thống nhận diện | VTSR',
  description:
    'Tải lên ảnh giao thông và nhận diện biển báo bằng mô hình YOLOv8m với bounding box và confidence score.',
}

export default function RecognitionPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-3">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">
          Demo trực tiếp
        </span>
        <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          Hệ thống nhận diện biển báo
        </h1>
        <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
          Tải lên ảnh giao thông để mô hình phân tích, phát hiện và phân loại
          biển báo. Kết quả hiển thị bounding box, nhóm biển báo và confidence
          score theo thời gian thực.
        </p>
      </div>
      <RecognitionWorkspace />
    </main>
  )
}
