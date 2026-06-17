import React, { useRef, useState, useEffect } from 'react'
import { X, Save, AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { toast } from 'sonner'
import { SIGN_MAP } from '@/lib/traffic-signs'

interface ReportModalProps {
  file: File
  imageUrl: string
  onClose: () => void
}

export function ReportModal({ file, imageUrl, onClose }: ReportModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  
  const [isDrawing, setIsDrawing] = useState(false)
  const [startPos, setStartPos] = useState({ x: 0, y: 0 })
  const [box, setBox] = useState<{ x: number, y: number, w: number, h: number } | null>(null)
  const [label, setLabel] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 })
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const img = new Image()
    img.src = imageUrl
    img.onload = () => {
      setImageSize({ width: img.naturalWidth, height: img.naturalHeight })
    }
  }, [imageUrl])

  // Update canvas sizing based on container
  useEffect(() => {
    if (!containerRef.current || imageSize.width === 0) return
    const container = containerRef.current
    const rect = container.getBoundingClientRect()
    
    // Calculate aspect ratio fit
    const imgRatio = imageSize.width / imageSize.height
    const containerRatio = rect.width / rect.height
    
    let w, h
    if (imgRatio > containerRatio) {
      w = rect.width
      h = rect.width / imgRatio
    } else {
      h = rect.height
      w = rect.height * imgRatio
    }
    
    setCanvasSize({ width: w, height: h })
  }, [imageSize])

  // Draw image and box
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || canvasSize.width === 0) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = new Image()
    img.src = imageUrl
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      
      if (box) {
        ctx.strokeStyle = '#ef4444' // red-500
        ctx.lineWidth = 2
        ctx.strokeRect(box.x, box.y, box.w, box.h)
        ctx.fillStyle = 'rgba(239, 68, 68, 0.2)'
        ctx.fillRect(box.x, box.y, box.w, box.h)
      }
    }
  }, [imageUrl, canvasSize, box])

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setStartPos({ x, y })
    setIsDrawing(true)
    setBox({ x, y, w: 0, h: 0 })
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const currentX = e.clientX - rect.left
    const currentY = e.clientY - rect.top
    
    setBox({
      x: Math.min(startPos.x, currentX),
      y: Math.min(startPos.y, currentY),
      w: Math.abs(currentX - startPos.x),
      h: Math.abs(currentY - startPos.y)
    })
  }

  const handleMouseUp = () => {
    setIsDrawing(false)
  }

  const handleSubmit = async () => {
    if (!box || box.w < 5 || box.h < 5) {
      toast.error('Vui lòng khoanh vùng biển báo trên ảnh')
      return
    }
    if (!label.trim()) {
      toast.error('Vui lòng nhập tên biển báo đúng')
      return
    }

    setIsSubmitting(true)

    // Convert drawn box to YOLO format (center x, center y, w, h normalized to 0-1)
    const normalizedW = box.w / canvasSize.width
    const normalizedH = box.h / canvasSize.height
    const normalizedXCenter = (box.x + box.w / 2) / canvasSize.width
    const normalizedYCenter = (box.y + box.h / 2) / canvasSize.height

    const formData = new FormData()
    formData.append('file', file)
    formData.append('label', label)
    formData.append('x_center', normalizedXCenter.toString())
    formData.append('y_center', normalizedYCenter.toString())
    formData.append('width', normalizedW.toString())
    formData.append('height', normalizedH.toString())

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
      const res = await fetch(`${apiUrl}/report`, {
        method: 'POST',
        body: formData,
        headers: { 'Bypass-Tunnel-Reminder': 'true' }
      })
      const data = await res.json()
      if (data.status === 'success') {
        toast.success('Gửi báo cáo thành công', { description: 'Cảm ơn bạn đã giúp cải thiện AI' })
        onClose()
      } else {
        throw new Error(data.error || 'Unknown error')
      }
    } catch (e) {
      toast.error('Không thể gửi báo cáo', { description: 'Vui lòng kiểm tra lại kết nối server' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm">
      <Card className="flex h-full max-h-[800px] w-full max-w-4xl flex-col shadow-xl">
        <CardHeader className="flex flex-row items-center justify-between border-b px-6 py-4">
          <div className="flex flex-col gap-1">
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="size-5 text-warning" />
              Báo cáo nhận diện sai (Active Learning)
            </CardTitle>
            <CardDescription>Khoanh vùng lại biển báo và cung cấp nhãn đúng để huấn luyện lại mô hình</CardDescription>
          </div>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-muted">
            <X className="size-5" />
          </button>
        </CardHeader>
        
        <CardContent className="flex flex-1 flex-col gap-6 overflow-hidden p-6 lg:flex-row">
          <div className="flex flex-1 flex-col gap-2">
            <span className="text-sm font-medium">1. Kéo thả chuột để khoanh vùng</span>
            <div 
              ref={containerRef}
              className="relative flex flex-1 items-center justify-center overflow-hidden rounded-md border border-dashed border-border bg-muted/30"
            >
              <canvas
                ref={canvasRef}
                width={canvasSize.width}
                height={canvasSize.height}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                className="cursor-crosshair"
                style={{ width: canvasSize.width, height: canvasSize.height }}
              />
            </div>
          </div>

          <div className="flex w-full flex-col gap-4 lg:w-80">
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium">2. Nhập tên biển báo đúng</span>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="Ví dụ: Cấm đi ngược chiều, P-102..."
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                list="sign-options"
              />
              <datalist id="sign-options">
                {Object.entries(SIGN_MAP).map(([code, name]) => (
                  <option key={code} value={code}>{name}</option>
                ))}
              </datalist>
            </div>

            <div className="rounded-md bg-muted p-3 text-xs text-muted-foreground">
              <p>Hệ thống sẽ lưu hình ảnh này cùng tọa độ bounding box bạn vừa vẽ vào CSDL.</p>
              <p className="mt-2">Quá trình Retrain sẽ tự động gom các báo cáo này để cập nhật tệp weights (yolov8m_final.pt) mới.</p>
            </div>

            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="mt-auto flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
            >
              {isSubmitting ? (
                'Đang gửi...'
              ) : (
                <>
                  <Save className="size-4" />
                  Gửi báo cáo
                </>
              )}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
