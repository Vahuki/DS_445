import React from 'react'
import { Loader2, CheckCircle2, X, AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Detection, groupColor } from '@/lib/traffic-signs'
import { Status, HistoryItem } from '@/hooks/use-traffic-recognition'
import { ReportModal } from './report-modal'

interface ResultsPanelProps {
  status: Status
  detections: Detection[]
  history: HistoryItem[]
  currentFile: File | null
  imageUrl: string | null
  onClearHistory: () => void
}

// Extract HistoryPanel inside here or keep it together since they are usually grouped
export function ResultsPanel({ status, detections, history, currentFile, imageUrl, onClearHistory }: ResultsPanelProps) {
  const [isReporting, setIsReporting] = React.useState(false)

  return (
    <div className="flex flex-col gap-6">
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-base">Kết quả nhận diện</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {status === 'done' && detections.length > 0 ? (
            detections.map((d) => (
              <div key={d.id} className="flex flex-col gap-2 rounded-lg border border-border p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="mt-0.5 size-3 shrink-0 rounded-sm"
                      style={{ backgroundColor: groupColor[d.group] || '#FFF' }}
                    />
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold leading-tight">
                        {d.label}
                      </span>
                      <span className="text-xs text-muted-foreground">{d.group}</span>
                    </div>
                  </div>
                  <Badge variant="secondary" className="shrink-0 font-mono text-xs">
                    {(d.confidence * 100).toFixed(1)}%
                  </Badge>
                </div>
                <Progress value={d.confidence * 100} className="h-1.5" />
              </div>
            ))
          ) : status === 'processing' ? (
            <div className="flex flex-col items-center gap-2 py-8 text-center text-muted-foreground">
              <Loader2 className="size-6 animate-spin" />
              <span className="text-sm">Đang phân tích...</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 py-8 text-center text-muted-foreground">
              <CheckCircle2 className="size-6" />
              <span className="text-sm">Tải ảnh để xem kết quả nhận diện</span>
            </div>
          )}

          {status === 'done' && (
            <>
              <Separator />
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Tổng phát hiện</span>
                <span className="font-mono font-semibold">{detections.length}</span>
              </div>
              
              {currentFile && imageUrl && (
                <button
                  onClick={() => setIsReporting(true)}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-warning/50 bg-warning/5 py-2 text-xs font-medium text-warning transition-colors hover:bg-warning/10"
                >
                  <AlertTriangle className="size-3.5" />
                  Báo cáo nhận diện sai
                </button>
              )}
            </>
          )}
        </CardContent>
      </Card>

      <HistoryPanel history={history} onClearHistory={onClearHistory} />

      {isReporting && currentFile && imageUrl && (
        <ReportModal 
          file={currentFile} 
          imageUrl={imageUrl} 
          onClose={() => setIsReporting(false)} 
        />
      )}
    </div>
  )
}

// React.memo to prevent re-rendering history unnecessarily when progress updates
const HistoryPanel = React.memo(function HistoryPanel({ history, onClearHistory }: { history: HistoryItem[], onClearHistory: () => void }) {
  return (
    <Card className="border-border">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="text-base">Lịch sử</CardTitle>
        {history.length > 0 && (
          <button
            type="button"
            onClick={onClearHistory}
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Xóa lịch sử"
          >
            <X className="size-4" />
          </button>
        )}
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {history.length === 0 ? (
          <p className="py-4 text-center text-sm text-muted-foreground">Chưa có lịch sử nhận diện</p>
        ) : (
          history.map((h) => (
            <div key={h.id} className="flex items-center justify-between gap-2 rounded-md border border-border px-3 py-2">
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-xs font-medium">{h.name}</span>
                <span className="truncate text-[11px] text-muted-foreground">{h.top}</span>
              </div>
              <Badge variant="outline" className="shrink-0 font-mono">
                {h.count}
              </Badge>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
})
