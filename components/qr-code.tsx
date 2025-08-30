"use client"

import { useEffect, useRef } from "react"
import QRCodeLib from "qrcode"

interface QRCodeProps {
  value: string
  size?: number
  className?: string
}

export function QRCode({ value, size = 128, className = "" }: QRCodeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    QRCodeLib.toCanvas(canvasRef.current, value, {
      width: size,
      margin: 2,
      color: {
        dark: "#000000",
        light: "#ffffff",
      },
    }).catch((err) => {
      console.error("QR Code generation failed:", err)
    })
  }, [value, size])

  return (
    <div className={`inline-block ${className}`}>
      <canvas ref={canvasRef} className="border border-stone-200 rounded-lg" />
      <p className="text-xs text-stone-600 mt-2 text-center">Scan to access menu</p>
    </div>
  )
}
