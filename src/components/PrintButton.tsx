"use client";

import { Printer } from "@phosphor-icons/react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn-primary-sm"
    >
      <Printer size={14} weight="regular" aria-hidden="true" />
      Print or save PDF
    </button>
  );
}
