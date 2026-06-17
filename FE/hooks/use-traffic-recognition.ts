import { useCallback, useRef, useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Detection, parseDetections } from '@/lib/traffic-signs'

export type Status = 'idle' | 'processing' | 'done'

export type HistoryItem = {
  id: number
  name: string
  count: number
  top: string
}

export function useTrafficRecognition() {
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [currentFile, setCurrentFile] = useState<File | null>(null)
  const [fileName, setFileName] = useState<string>('')
  const [status, setStatus] = useState<Status>('idle')
  const [progress, setProgress] = useState(0)
  const [detections, setDetections] = useState<Detection[]>([])
  const [history, setHistory] = useState<HistoryItem[]>([])

  const [fileType, setFileType] = useState<'image' | 'video' | null>(null)
  const [mediaSize, setMediaSize] = useState<{ w: number; h: number } | null>(null)
  
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isPredictingRef = useRef(false)
  const requestRef = useRef<number | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null)
  const wsRef = useRef<WebSocket | null>(null)
  const lastSpokenRef = useRef<Record<string, number>>({})

  const speakAlert = useCallback((text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return

    const now = Date.now()
    const lastSpoken = lastSpokenRef.current[text] || 0
    if (now - lastSpoken < 5000) return
    lastSpokenRef.current[text] = now

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'vi-VN'
    utterance.rate = 1.1
    window.speechSynthesis.speak(utterance)
  }, [])
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) abortControllerRef.current.abort()
      if (wsRef.current) wsRef.current.close()
    }
  }, [])

  const reset = useCallback(() => {
    setImageUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return null
    })
    setCurrentFile(null)
    setFileName('')
    setStatus('idle')
    setProgress(0)
    setDetections([])
    setFileType(null)
    setMediaSize(null)
    if (requestRef.current) cancelAnimationFrame(requestRef.current)
    if (wsRef.current) {
      wsRef.current.close()
      wsRef.current = null
    }
    isPredictingRef.current = false
  }, [])

  const runImageDetection = useCallback((file: File) => {
    setStatus('processing')
    setProgress(0)
    setDetections([])

    const interval = setInterval(() => {
      setProgress((p: number) => Math.min(p + Math.random() * 22 + 8, 90))
    }, 180)

    const imgUrl = URL.createObjectURL(file)
    const img = new window.Image()
    img.onload = async () => {
      const { naturalWidth, naturalHeight } = img
      setMediaSize({ w: naturalWidth, h: naturalHeight })

      const formData = new FormData()
      formData.append('file', file)
      formData.append('conf', '0.1')

      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/predict/json'
        const res = await fetch(apiUrl, { 
          method: 'POST', 
          body: formData,
          headers: { 'Bypass-Tunnel-Reminder': 'true' }
        })
        const data = await res.json()

        clearInterval(interval)
        setProgress(100)

        if (data.error) {
          toast.error(data.error)
          setStatus('idle')
          return
        }

        const newDetections = parseDetections(data, naturalWidth, naturalHeight)
        setDetections(newDetections)
        newDetections.forEach((d) => speakAlert(d.label))
        setStatus('done')
        setHistory((h: HistoryItem[]) => [{ id: Date.now(), name: file.name, count: newDetections.length, top: newDetections[0]?.label ?? '—' }, ...h].slice(0, 6))
        toast.success(`Phát hiện ${newDetections.length} biển báo`, { description: `Mô hình YOLOv8m · ${file.name}` })
      } catch (err) {
        clearInterval(interval)
        setProgress(0)
        setStatus('idle')
        toast.error('Lỗi kết nối API', { description: 'Vui lòng kiểm tra backend đã chạy chưa (http://localhost:8000)' })
      }
    }
    img.onerror = () => {
      clearInterval(interval)
      setProgress(0)
      setStatus('idle')
      toast.error('Không thể đọc ảnh')
    }
    img.src = imgUrl
  }, [])

  const startVideoDetection = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return
    const video = videoRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    async function processFrame() {
      if (video.paused || video.ended) {
        isPredictingRef.current = false
        return
      }

      if (!isPredictingRef.current && video.videoWidth > 0) {
        isPredictingRef.current = true
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        ctx?.drawImage(video, 0, 0, canvas.width, canvas.height)

        canvas.toBlob((blob) => {
          if (!blob) {
            isPredictingRef.current = false
            requestRef.current = requestAnimationFrame(processFrame)
            return
          }
          if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
            wsRef.current.send(blob)
          } else {
            isPredictingRef.current = false
          }
        }, 'image/jpeg', 0.6) // Quality = 0.6 để stream nhanh hơn
      } else {
        requestRef.current = requestAnimationFrame(processFrame)
      }
    }

    // Cấp phát WebSocket nếu chưa có
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      const httpUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
      const wsUrl = httpUrl.replace(/^http/, 'ws') + '/ws/predict'
      const ws = new WebSocket(wsUrl)
      wsRef.current = ws

      ws.onopen = () => {
        isPredictingRef.current = false
        if (requestRef.current) cancelAnimationFrame(requestRef.current)
        requestRef.current = requestAnimationFrame(processFrame)
      }

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data)
          if (!data.error && data.detections) {
            const newDetections = parseDetections({ detections: data.detections }, canvas.width, canvas.height)
            setDetections(newDetections)
            newDetections.forEach((d) => speakAlert(d.label))
          }
        } catch (e) {
          console.error('Lỗi parse websocket message', e)
        } finally {
          isPredictingRef.current = false
          if (!video.paused && !video.ended) {
            requestRef.current = requestAnimationFrame(processFrame)
          }
        }
      }

      ws.onerror = () => {
        toast.error('Mất kết nối stream')
        isPredictingRef.current = false
      }
      
      // Nếu chưa kết nối xong, chỉ return chờ onopen
      return
    }

    requestRef.current = requestAnimationFrame(processFrame)
  }, [])

  const stopVideoDetection = useCallback(() => {
    if (requestRef.current) cancelAnimationFrame(requestRef.current)
    isPredictingRef.current = false
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
      abortControllerRef.current = null
    }
    // Note: Không close WS ở đây để tránh bị mất kết nối khi Pause video
  }, [])

  const handleFile = useCallback(
    (file: File | undefined) => {
      if (!file) return
      const isImage = file.type.startsWith('image/')
      const isVideo = file.type.startsWith('video/')
      if (!isImage && !isVideo) {
        toast.error('Vui lòng chọn tệp ảnh hoặc video hợp lệ')
        return
      }

      const url = URL.createObjectURL(file)
      setImageUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev)
        return url
      })
      setCurrentFile(file)
      setFileName(file.name)

      if (isImage) {
        setFileType('image')
        runImageDetection(file)
      } else {
        setFileType('video')
        setStatus('done')
        setProgress(100)
        setDetections([])
        toast.info('Đang phát video. Hệ thống sẽ phân tích liên tục.', { description: file.name })
      }
    },
    [runImageDetection],
  )

  const loadSample = useCallback(async () => {
    try {
      const res = await fetch('/sample-traffic.png')
      const blob = await res.blob()
      const file = new File([blob], 'sample-traffic.png', { type: 'image/png' })
      handleFile(file)
    } catch (e) {
      toast.error('Không thể tải ảnh mẫu')
    }
  }, [handleFile])

  return {
    imageUrl,
    currentFile,
    fileName,
    status,
    progress,
    detections,
    history,
    fileType,
    mediaSize,
    setMediaSize,
    videoRef,
    canvasRef,
    handleFile,
    loadSample,
    reset,
    startVideoDetection,
    stopVideoDetection,
    setHistory
  }
}
