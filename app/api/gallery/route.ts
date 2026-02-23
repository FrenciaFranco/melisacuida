import { readdir } from "node:fs/promises"
import path from "node:path"

import { NextResponse } from "next/server"

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"])

export async function GET() {
  try {
    const galleryPath = path.join(process.cwd(), "public", "fotosmelisa")
    const files = await readdir(galleryPath)

    const images = files
      .filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, "es"))
      .map((file) => `/fotosmelisa/${encodeURIComponent(file)}`)

    return NextResponse.json({ images })
  } catch {
    return NextResponse.json({ images: [] })
  }
}
