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
    return <span className="text-[#6e6e75]">{line}</span>;
  }

  const parts = line.split(
    /("""|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|@[A-Za-z]+|\b\d+\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g
  );

  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith('"') || part.startsWith("'")) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-[#80c7a2]">
          {part}
        </span>
      );
    }
    if (part.startsWith("@")) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-[#c4b5d6]">
          {part}
        </span>
      );
    }
    if (/^\d+$/.test(part)) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-[#d6b485]">
          {part}
        </span>
      );
    }
    if (KEYWORDS.has(part)) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-[#9ec3e6] font-medium">
          {part}
        </span>
      );
    }
    if (/^[A-Z][A-Za-z0-9_]+$/.test(part)) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-[#e3c89e]">
          {part}
        </span>
      );
    }
    return (
      <span key={`${lineIndex}-${idx}`} className="text-[#c9c9ce]">
        {part}
      </span>
    );
  });
}

export function SyntaxCode({ code }: SyntaxCodeProps) {
  const lines = code.split("\n");
  return (
    <pre className="overflow-x-auto font-mono text-[12px] sm:text-[13px] leading-[22px] py-1 tabular-nums">
      <code>
        {lines.map((line, idx) => (
          <div key={idx} className="flex">
            <span
              className="select-none w-8 pr-4 text-right text-[#55555c] shrink-0"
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
