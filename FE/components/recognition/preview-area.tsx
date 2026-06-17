import React from 'react'
import { ImageIcon, Loader2, CheckCircle2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Detection, groupColor } from '@/lib/traffic-signs'
import { Status } from '@/hooks/use-traffic-recognition'

interface PreviewAreaProps {
  status: Status
  imageUrl: string | null
  fileType: 'image' | 'video' | null
  mediaSize: { w: number; h: number } | null
  setMediaSize: (size: { w: number; h: number }) => void
  progress: number
  detections: Detection[]
  videoRef: React.RefObject<HTMLVideoElement | null>
  canvasRef: React.RefObject<HTMLCanvasElement | null>
  startVideoDetection: () => void
  stopVideoDetection: () => void
}

export function PreviewArea({
  status,
  imageUrl,
  fileType,
  mediaSize,
  setMediaSize,
  progress,
  detections,
  videoRef,
  canvasRef,
  startVideoDetection,
  stopVideoDetection,
}: PreviewAreaProps) {
  return (
    <div className="flex flex-col gap-6">
      <Card className="border-border">
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle className="text-base">Khu vực xử lý</CardTitle>
          <StatusBadge status={status} />
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg border border-border bg-secondary/40">
            {imageUrl ? (
              <div className="flex h-full w-full items-center justify-center p-2">
                <div
                  className="relative flex items-center justify-center overflow-hidden rounded-md"
                  style={{
                    aspectRatio: mediaSize ? `${mediaSize.w} / ${mediaSize.h}` : 'auto',
                    maxHeight: '100%',
                    maxWidth: '100%',
                    width: mediaSize ? 'auto' : '100%',
                    height: mediaSize ? 'auto' : '100%',
                  }}
                >
                  {fileType === 'image' ? (
                    <img
                      src={imageUrl || '/placeholder.svg'}
                      alt="Đầu vào"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <video
                      ref={videoRef as React.RefObject<HTMLVideoElement>}
                      src={imageUrl}
                      controls
                      autoPlay
                      loop
                      muted
                      crossOrigin="anonymous"
                      className="h-full w-full object-contain"
                      onLoadedMetadata={(e) => {
                        const target = e.currentTarget
                        setMediaSize({ w: target.videoWidth, h: target.videoHeight })
                      }}
                      onPlay={startVideoDetection}
                      onPause={stopVideoDetection}
                    />
                  )}
                  {status === 'done' &&
                    detections.map((d) => (
                      <div
                        key={d.id}
                        className="absolute pointer-events-none transition-all duration-75"
                        style={{
                          left: `${d.box.x * 100}%`,
                          top: `${d.box.y * 100}%`,
                          width: `${d.box.w * 100}%`,
                          height: `${d.box.h * 100}%`,
                          border: `2px solid ${groupColor[d.group] || '#FFF'}`,
                          boxShadow: `0 0 0 1px ${groupColor[d.group] || '#FFF'}40`,
                        }}
                      >
                        <span
                          className="absolute -top-6 left-0 whitespace-nowrap rounded px-1.5 py-0.5 font-mono text-[11px] font-medium text-white"
                          style={{ backgroundColor: groupColor[d.group] || '#000' }}
                        >
                          {d.label} {(d.confidence * 100).toFixed(1)}%
                        </span>
                      </div>
                    ))}
                  {status === 'processing' && fileType === 'image' && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background/70 backdrop-blur-sm">
                      <Loader2 className="size-8 animate-spin text-primary" />
                      <span className="font-mono text-xs text-muted-foreground">Đang suy luận...</span>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 text-muted-foreground">
                <ImageIcon className="size-10" />
                <span className="text-sm">Chưa có ảnh đầu vào</span>
              </div>
            )}
          </div>

          {status !== 'idle' && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  {status === 'processing' ? 'Tiến trình suy luận' : 'Hoàn tất'}
                </span>
                <span className="font-mono">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} />
              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 font-mono text-[11px] text-muted-foreground">
                <span>Preprocess 640×640</span>
                <span>·</span>
                <span>Inference YOLOv8m</span>
                <span>·</span>
                <span>NMS IoU 0.45</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Hidden canvas for video processing */}
      <canvas ref={canvasRef as React.RefObject<HTMLCanvasElement>} className="hidden" />
    </div>
  )
}

function StatusBadge({ status }: { status: Status }) {
  if (status === 'processing')
    return (
      <Badge className="gap-1.5 bg-warning text-warning-foreground">
        <Loader2 className="size-3 animate-spin" />
        Đang xử lý
      </Badge>
    )
  if (status === 'done')
    return (
      <Badge className="gap-1.5 bg-success text-success-foreground">
        <CheckCircle2 className="size-3" />
        Hoàn tất
      </Badge>
    )
  return (
    <Badge variant="secondary" className="gap-1.5">
      Sẵn sàng
    </Badge>
  )
}
