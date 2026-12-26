"use client"

import { ColumnDef, SortDirection } from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown, Lock, Music, Video } from "lucide-react"
import { DataTableColumnFilter } from "@/components/DataTableColumnFilter"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export type WorshipSession = "lunch" | "third" | "christmas" | "joint"

export type WorshipSongDetails = {
  id?: string | number
  date: string
  session: WorshipSession
  songs: string[] // mostly ~3 songs in a week
  leader: string
  mp3: string | null
  mp4: string | null
}

type ColumnSortState = false | SortDirection

function SortIcon({ sorted }: { sorted: ColumnSortState }) {
  const className = cn(
    "ml-2 h-4 w-4",
    sorted ? "text-brand-orange" : "text-muted-foreground"
  )

  if (sorted === "asc") return <ArrowUp className={className} />
  if (sorted === "desc") return <ArrowDown className={className} />
  return <ArrowUpDown className={className} />
}

function ProtectedAssetCell({
  value,
  type,
  downloadUrl,
}: {
  value: string | null
  type: "mp3" | "mp4"
  downloadUrl: string | null
}) {
  const { isUnlocked, handleAssetAccess } = useAuth()

  if (!value || !downloadUrl) {
    return <span className="text-xs text-muted-foreground">/</span>
  }

  const handleAccess = () => {
    handleAssetAccess({
      name: value,
      type: type === "mp3" ? "錄音 (MP3)" : "視頻 (MP4)",
      downloadUrl,
    })
  }

  return (
    <button
      type="button"
      onClick={handleAccess}
      className="inline-flex items-center gap-1.5 font-medium text-brand-orange hover:underline focus:outline-none cursor-pointer text-left"
    >
      {type === "mp3" ? (
        <Music className="h-3.5 w-3.5 shrink-0" />
      ) : (
        <Video className="h-3.5 w-3.5 shrink-0" />
      )}
      <span>{value}</span>
      {!isUnlocked && <Lock className="h-3 w-3 text-muted-foreground shrink-0" />}
    </button>
  )
}

export const getColumns = (): ColumnDef<WorshipSongDetails>[] => [
  {
    accessorKey: "date",
    header: ({ column }) => {
      const sorted: ColumnSortState = column.getIsSorted()
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(sorted === "asc")}
        >
          主日
          <SortIcon sorted={sorted} />
        </Button>
      )
    },
    meta: { className: "md:w-[13%]" },
    cell: ({ row }) => {
      const parsed = new Date(row.original.date)
      if (Number.isNaN(parsed.getTime())) {
        return <span className="font-medium">{row.original.date}</span>
      }
      return (
        <span className="font-medium">
          {parsed.toLocaleDateString("zh-HK", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
      )
    },
  },
  {
    accessorKey: "session",
    header: ({ column }) => (
      <DataTableColumnFilter column={column} title="崇拜堂次" />
    ),
    filterFn: "arrIncludesSome",
    meta: { className: "w-[11%]" },
    cell: ({ row }) => {
      switch (row.original.session) {
        case "lunch":
          return <Badge className="w-15 bg-blue-50 text-blue-700 hover:bg-blue-100">午堂</Badge>
        case "third":
          return <Badge className="w-15 bg-green-50 text-green-700 hover:bg-green-100">第三堂</Badge>
        case "christmas":
          return <Badge className="w-15 bg-red-50 text-red-700 hover:bg-red-100">聖誕崇拜</Badge>
        case "joint":
          return <Badge className="w-15 bg-purple-50 text-purple-700 hover:bg-purple-100">合堂</Badge>
        default:
          return null
      }
    },
  },
  {
    accessorKey: "songs",
    header: () => <div>詩歌列表</div>,
    meta: { className: "md:w-[32%]" },
    cell: ({ row }) => {
      const list = row.original.songs ?? []
      if (!list.length) {
        return <span className="text-muted-foreground">—</span>
      }
      return (
        <ol className="list-decimal list-inside space-y-0.5 text-slate-900 font-medium">
          {list.map((song, idx) => (
            <li key={`${row.id ?? row.original.date}-${idx}`}>{song}</li>
          ))}
        </ol>
      )
    },
  },
  {
    accessorKey: "leader",
    header: ({ column }) => (
      <DataTableColumnFilter column={column} title="領詩" />
    ),
    filterFn: "arrIncludesSome",
    meta: { className: "md:w-[14%]" },
  },
  {
    accessorKey: "mp3",
    header: () => <div>錄音 (MP3)</div>,
    meta: { className: "md:w-[15%]" },
    cell: ({ row }) => (
      <ProtectedAssetCell
        value={row.original.mp3 ? "按此下載" : null}
        type="mp3"
        downloadUrl={row.original.mp3}
      />
    ),
  },
  {
    accessorKey: "mp4",
    header: () => <div>錄影 (MP4)</div>,
    meta: { className: "md:w-[15%]" },
    cell: ({ row }) => (
      <ProtectedAssetCell
        value={row.original.mp4 ? "按此下載" : null}
        type="mp4"
        downloadUrl={row.original.mp4}
      />
    ),
  },
]