"use client";

import { downloadCsv, downloadGanttPng } from "@/lib/export";
import type { SimulationResult } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";

interface ExportButtonsProps {
  result: SimulationResult;
}

const buttonClass = "btn-base btn-ghost px-3 py-1.5 text-xs";

function DownloadIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
      aria-hidden
    >
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

export default function ExportButtons({ result }: ExportButtonsProps) {
  const { t } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => downloadCsv(result)}
        className={buttonClass}
      >
        <DownloadIcon />
        {t("exportCsv")}
      </button>
      <button
        type="button"
        onClick={() => downloadGanttPng(result, t("idle"))}
        className={buttonClass}
      >
        <DownloadIcon />
        {t("exportPng")}
      </button>
    </div>
  );
}
