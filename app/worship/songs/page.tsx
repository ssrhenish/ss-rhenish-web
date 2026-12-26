"use client"

import React, { useEffect, useMemo, useState } from "react"
import { Video, ExternalLink } from "lucide-react"
import { getColumns, WorshipSongDetails } from "./columns"
import { DataTable } from "./data"

const SAMPLE_SONGS_DATA: WorshipSongDetails[] = [
  {
    id: 1,
    date: "2025-01-05",
    session: "lunch",
    songs: ["恩典之路", "主祢是我一切", "願祢榮耀彰顯"],
    leader: "敬拜隊 A組",
    mp3: "250105_lunch_mp3",
    mp4: null,
  },
  {
    id: 2,
    date: "2025-01-12",
    session: "third",
    songs: ["全因為你", "深深愛祢", "我要向山舉目"],
    leader: "敬拜隊 B組",
    mp3: "250112_3rd_mp3",
    mp4: "250112_3rd_mp4",
  },
  {
    id: 3,
    date: "2025-01-19",
    session: "joint",
    songs: ["你是唯一", "何等奇妙", "齊來敬拜"],
    leader: "敬拜隊 C組",
    mp3: null,
    mp4: null,
  },
]

export default function WorshipHymnsPage() {
  const columns = useMemo(() => getColumns(), [])
  const [songsData, setSongsData] = useState<WorshipSongDetails[]>([])

  useEffect(() => {
    const fetchSongsData = async () => {
      try {
        // Edit this endpoint to your SharePoint songs route handler
        const res = await fetch("/api/sharepoint/songs")
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const result = await res.json()
        setSongsData(Array.isArray(result?.data) ? result.data : SAMPLE_SONGS_DATA)
      } catch (error) {
        console.error("SharePoint Songs API Error:", error)
        setSongsData(SAMPLE_SONGS_DATA)
      }
    }

    fetchSongsData()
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
        <h1 className="text-3xl font-bold tracking-tight">詩歌敬拜</h1>
        <p className="text-sm text-muted-foreground mt-1">
          查閱主日敬拜堂次、詩歌列表、領詩及錄音錄影下載。
        </p>
      </div>

      {/* DATA TABLE */}
      <DataTable columns={columns} data={songsData} />
    </div>
  )
}