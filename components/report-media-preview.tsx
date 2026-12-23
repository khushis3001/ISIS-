"use client"

import { useEffect, useState } from "react"
import { Film, Image as ImageIcon, X } from "lucide-react"

export function ReportMediaPreview({ file, onRemove }: { file: File; onRemove: () => void }) {
  const [previewUrl, setPreviewUrl] = useState("")

  useEffect(() => {
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  const isImage = file.type.startsWith("image/")

  return (
    <li className="report-media-item">
      <span className="report-media-thumb">
        {previewUrl && isImage ? <img src={previewUrl} alt={`Preview of ${file.name}`} /> : isImage ? <ImageIcon size={17} /> : <Film size={17} />}
      </span>
      <span className="report-media-name" title={file.name}>{file.name}<small>{(file.size / (1024 * 1024)).toFixed(1)} MB · {isImage ? "Photo" : "Video"}</small></span>
      <button type="button" className="report-media-remove" aria-label={`Remove ${file.name}`} onClick={onRemove}><X size={15} /></button>
    </li>
  )
}
