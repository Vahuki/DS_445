'use client'

import React from 'react'
import { useTrafficRecognition } from '@/hooks/use-traffic-recognition'
import { InputSection } from './recognition/input-section'
import { PreviewArea } from './recognition/preview-area'
import { ResultsPanel } from './recognition/results-panel'

export function RecognitionWorkspace() {
  const {
    imageUrl,
    currentFile,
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
  } = useTrafficRecognition()

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr_340px]">
      <InputSection 
        hasImage={!!imageUrl} 
        handleFile={handleFile} 
        loadSample={loadSample} 
        reset={reset} 
      />

      <PreviewArea 
        status={status}
        imageUrl={imageUrl}
        fileType={fileType}
        mediaSize={mediaSize}
        setMediaSize={setMediaSize}
        progress={progress}
        detections={detections}
        videoRef={videoRef}
        canvasRef={canvasRef}
        startVideoDetection={startVideoDetection}
        stopVideoDetection={stopVideoDetection}
      />

      <ResultsPanel 
        status={status}
        detections={detections}
        history={history}
        currentFile={currentFile}
        imageUrl={imageUrl}
        onClearHistory={() => setHistory([])}
      />
    </div>
  )
}
