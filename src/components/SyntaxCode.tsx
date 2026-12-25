"use client";

interface SyntaxCodeProps {
  code: string;
}

const KEYWORDS = new Set([
  "SELECT",
  "FROM",
  "WHERE",
  "AND",
  "IN",
  "ORDER",
  "BY",
  "ASC",
  "DISTINCT",
  "LEFT",
  "JOIN",
  "FETCH",
  "public",
  "class",
  "private",
  "final",
  "return",
  "int",
  "new",
]);

function highlightLine(line: string, lineIndex: number) {
  const trimmed = line.trimStart();
  if (trimmed.startsWith("//") || trimmed.startsWith("--")) {
    return <span className="text-slate-500">{line}</span>;
  }

  // Split preserving strings, annotations, numbers, identifiers, punctuation
  const parts = line.split(
    /("""|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|@[A-Za-z]+|\b\d+\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g
  );

  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith('"') || part.startsWith("'")) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-term-green">
          {part}
        </span>
      );
    }
    if (part.startsWith("@")) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-term-purple">
          {part}
        </span>
      );
    }
    if (/^\d+$/.test(part)) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-term-amber">
          {part}
        </span>
      );
    }
    if (KEYWORDS.has(part)) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-term-blue font-medium">
          {part}
        </span>
      );
    }
    if (/^[A-Z][A-Za-z0-9_]+$/.test(part)) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-[#FFA657]">
          {part}
        </span>
      );
    }
    return (
      <span key={`${lineIndex}-${idx}`} className="text-term-body">
        {part}
      </span>
    );
  });
}

export function SyntaxCode({ code }: SyntaxCodeProps) {
  const lines = code.split("\n");
  return (
    <pre className="overflow-x-auto font-mono text-xs sm:text-sm leading-6 py-2">
      <code>
        {lines.map((line, idx) => (
          <div key={idx} className="flex">
            <span
              className="select-none w-8 pr-4 text-right text-slate-600 shrink-0"
              aria-hidden="true"
            >
              {idx + 1}
            </span>
            <span className="whitespace-pre">{highlightLine(line, idx)}</span>
          </div>
        ))}
      </code>
    </pre>
  );
}
