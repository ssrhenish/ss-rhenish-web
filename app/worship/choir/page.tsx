"use client"

import React, { useEffect, useMemo, useState } from "react"
import { Video, ExternalLink } from "lucide-react"
import { getColumns, type ChoirHymnRow } from "./columns"
import { DataTable } from "./data"

const SAMPLE_CHOIR_DATA: ChoirHymnRow[] = [
  {
    id: 1,
    date: "2025-01-01",
    hymnName: "主恩頌",
    choirGroup: "成年詩班",
    conductorOrAccompanist: "指揮：陳導師 / 伴奏：林同工",
    mp4: null,
  },
  {
    id: 2,
    date: "2025-02-14",
    hymnName: "十架愛",
    choirGroup: "恩典詩班",
    conductorOrAccompanist: "指揮：張導師",
    mp4: "250214_choir_mp4",
  },
  {
    id: 3,
    date: "2025-03-20",
    hymnName: "復活的盼望",
    choirGroup: "以馬內利詩班",
    conductorOrAccompanist: "伴奏：黃同工",
    mp4: null,
  },
]

export default function ChoirHymnsPage() {
  const columns = useMemo(() => getColumns(), [])
  const [choirData, setChoirData] = useState<ChoirHymnRow[]>([])

  useEffect(() => {
    const fetchChoirData = async () => {
      try {
        // Edit this endpoint to your SharePoint choir route handler
        const res = await fetch("/api/sharepoint/choir")
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const result = await res.json()
        setChoirData(Array.isArray(result?.data) ? result.data : SAMPLE_CHOIR_DATA)
      } catch (error) {
        console.error("SharePoint Choir API Error:", error)
        setChoirData(SAMPLE_CHOIR_DATA)
      }
    }

    fetchChoirData()
  }, [])

  return (
    <div className="container mx-auto py-10 px-4 space-y-6">
      {/* FACEBOOK LIVE STREAMING PROMO BANNER */}
      <div className="rounded-xl border border-blue-200 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-6 text-white shadow-md">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-200 border border-blue-400/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              每週線上崇拜直播
            </div>
            <h2 className="text-2xl font-bold tracking-tight">
              主日崇拜直播 · 每週日上午 11:00
            </h2>
            <p className="text-sm text-slate-300 max-w-xl">
              歡迎未能親臨現場的弟兄姊妹與朋友，透過我們的 Facebook 專頁參與直播與同心敬拜。
            </p>
          </div>

          <a
            href="https://www.facebook.com/ss.rhenish"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-md hover:bg-blue-500 transition-all shrink-0"
          >
            <Video className="w-4 h-4" />
            前往 Facebook 直播專頁
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>
        </div>
      </div>

      {/* HEADER TITLE */}
      <div className="pt-2">
        <h1 className="text-3xl font-bold tracking-tight">詩班獻詩</h1>
        <p className="text-sm text-muted-foreground mt-1">
          查閱過往詩班獻詩名稱、詩班組別、指揮及伴奏資料與錄影下載。
        </p>
      </div>

      {/* DATA TABLE */}
      <DataTable columns={columns} data={choirData} />
    </div>
  )
}