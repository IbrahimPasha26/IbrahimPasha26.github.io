"use client";

import { Printer } from "@phosphor-icons/react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn-primary button-sm"
    >
      <Printer size={16} weight="bold" aria-hidden="true" />
      Print or save PDF
    </button>
  );
}
