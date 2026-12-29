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
    return <span className="text-[#7E786E]">{line}</span>;
  }

  const parts = line.split(
    /("""|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|@[A-Za-z]+|\b\d+\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g
  );

  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith('"') || part.startsWith("'")) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-[#93C9A7]">
          {part}
        </span>
      );
    }
    if (part.startsWith("@")) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-[#C7B4DF]">
          {part}
        </span>
      );
    }
    if (/^\d+$/.test(part)) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-[#E5C597]">
          {part}
        </span>
      );
    }
    if (KEYWORDS.has(part)) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-[#9EC3E6] font-medium">
          {part}
        </span>
      );
    }
    if (/^[A-Z][A-Za-z0-9_]+$/.test(part)) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-[#E5C597]">
          {part}
        </span>
      );
    }
    return (
      <span key={`${lineIndex}-${idx}`} className="text-[#D8D2C8]">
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
              className="select-none w-8 pr-4 text-right text-[#615B52] shrink-0"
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
