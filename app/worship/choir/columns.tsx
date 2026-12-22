"use client"

import { ColumnDef, SortDirection } from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowUpDown, Lock, Video } from "lucide-react"
import { DataTableColumnFilter } from "@/components/DataTableColumnFilter"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type ChoirHymnRow = {
  id?: string | number
  date: string
  hymnName: string
  choirGroup: string
  conductorOrAccompanist?: string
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

function ProtectedVideoCell({
  value,
  downloadUrl,
}: {
  value: string | null
  downloadUrl: string | null
}) {
  const { isUnlocked, handleAssetAccess } = useAuth()

  if (!value || !downloadUrl) {
    return <span className="text-xs text-muted-foreground">/</span>
  }

  const handleAccess = () => {
    handleAssetAccess({
      name: value,
      type: "視頻 (MP4)",
      downloadUrl,
    })
  }

  return (
    <button
      type="button"
      onClick={handleAccess}
      className="inline-flex items-center gap-1.5 font-medium text-brand-orange hover:underline focus:outline-none cursor-pointer text-left"
    >
      <Video className="h-3.5 w-3.5 shrink-0" />
      <span>{value}</span>
      {!isUnlocked && <Lock className="h-3 w-3 text-muted-foreground shrink-0" />}
    </button>
  )
}

export const getColumns = (): ColumnDef<ChoirHymnRow>[] => [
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
    meta: { className: "md:w-[16%]" },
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
    accessorKey: "hymnName",
    header: () => <div>獻詩名稱</div>,
    meta: { className: "md:w-[26%]" },
    cell: ({ row }) => (
      <span className="font-semibold text-slate-900">
        {row.original.hymnName}
      </span>
    ),
  },
  {
    accessorKey: "choirGroup",
    header: ({ column }) => (
      <DataTableColumnFilter column={column} title="詩班組別" />
    ),
    filterFn: "arrIncludesSome",
    meta: { className: "md:w-[16%]" },
  },
  {
    accessorKey: "conductorOrAccompanist",
    header: () => <div>指揮 / 伴奏</div>,
    meta: { className: "md:w-[26%]" },
    cell: ({ row }) => (
      <span className="text-muted-foreground">
        {row.original.conductorOrAccompanist || "—"}
      </span>
    ),
  },
  {
    accessorKey: "mp4",
    header: () => <div>錄影 (MP4)</div>,
    meta: { className: "md:w-[16%]" },
    cell: ({ row }) => (
      <ProtectedVideoCell
        value={row.original.mp4 ? "按此下載" : null}
        downloadUrl={row.original.mp4}
      />
    ),
  },
]