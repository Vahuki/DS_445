import React, { useRef, useState } from 'react'
import { Upload, RotateCcw, Sparkles } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface InputSectionProps {
  hasImage: boolean
  handleFile: (file: File | undefined) => void
  loadSample: () => void
  reset: () => void
}

export function InputSection({ hasImage, handleFile, loadSample, reset }: InputSectionProps) {
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="flex flex-col gap-6">
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-base">Ảnh đầu vào</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <input
            ref={inputRef}
            type="file"
            accept="image/*,video/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0] || undefined)}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDragging(false)
              handleFile(e.dataTransfer.files?.[0] || undefined)
            }}
            className={cn(
              'flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed px-4 py-10 text-center transition-colors',
              dragging
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/50 hover:bg-muted/50',
            )}
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Upload className="size-5" />
            </span>
            <span className="text-sm font-medium">Kéo thả hoặc nhấp để tải ảnh/video</span>
            <span className="text-xs text-muted-foreground">JPG, PNG, MP4, WEBM</span>
          </button>
          
          <button
            type="button"
            onClick={loadSample}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
          >
            <Sparkles className="size-4 text-primary" />
            Dùng ảnh mẫu
          </button>
          
          {hasImage && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <RotateCcw className="size-4" />
              Đặt lại
            </button>
          )}
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-base">Cấu hình mô hình</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 text-sm">
          <ConfigRow label="Mô hình" value="YOLOv8m" />
          <ConfigRow label="Confidence ngưỡng" value="0.10" />
          <ConfigRow label="IoU ngưỡng" value="0.45" />
          <ConfigRow label="Image size" value="640 × 640" />
          <ConfigRow label="Thiết bị" value="GPU · CUDA" />
        </CardContent>
      </Card>
    </div>
  )
}

function ConfigRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-mono text-xs">{value}</span>
    </div>
  )
}
