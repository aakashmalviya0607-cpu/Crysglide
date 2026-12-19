import React, { useMemo } from 'react';

type InlineRun = {
  text: string;
  bold?: boolean;
  italic?: boolean;
};

type DescriptionBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; runs: InlineRun[] }
  | { type: 'list'; items: InlineRun[][] }
  | { type: 'keyvalue'; label: string; value: string };

const CAUTION_REGEX = /^(avoid|do not|don't|warning|caution|note|not for|never)\b/i;

function normalizeSpaces(str: string): string {
  return str.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
}

function stripLeadingBullet(str: string): string {
  return str.replace(/^[\s•·▪▸►\-*–—✓✔✅☑️]+/, '').trim();
}

function runsToPlainText(runs: InlineRun[]): string {
  return normalizeSpaces(runs.map((r) => r.text).join(''));
}

function collectInlineRuns(node: Node, style: { bold?: boolean; italic?: boolean } = {}): InlineRun[] {
  const runs: InlineRun[] = [];
  if (node.nodeType === Node.TEXT_NODE) {
    const text = (node.textContent ?? '').replace(/\u00a0/g, ' ');
    if (text) {
      runs.push({ text, bold: style.bold, italic: style.italic });
    }
    return runs;
  }

  if (node.nodeType !== Node.ELEMENT_NODE) return runs;
  const el = node as HTMLElement;
  const tag = el.tagName.toLowerCase();

  if (tag === 'br') {
    runs.push({ text: '\n' });
    return runs;
  }

  if (tag === 'script' || tag === 'style' || tag === 'iframe') {
    return runs;
  }

  const nextStyle = {
    bold: style.bold || tag === 'strong' || tag === 'b',
    italic: style.italic || tag === 'em' || tag === 'i',
  };

  for (const child of Array.from(el.childNodes)) {
    runs.push(...collectInlineRuns(child, nextStyle));
  }
  return runs;
}

function splitRunsByLineBreak(runs: InlineRun[]): InlineRun[][] {
  const lines: InlineRun[][] = [[]];
  for (const run of runs) {
    if (!run.text.includes('\n')) {
      lines[lines.length - 1].push(run);
      continue;
    }
    const parts = run.text.split('\n');
    parts.forEach((part, idx) => {
      if (part) {
        lines[lines.length - 1].push({ text: part, bold: run.bold, italic: run.italic });
      }
      if (idx < parts.length - 1) {
        lines.push([]);
      }
    });
  }
  return lines.filter((line) => runsToPlainText(line).length > 0);
}

function looksLikeHeading(lineText: string, runs: InlineRun[]): boolean {
  const clean = normalizeSpaces(lineText);
  if (!clean || clean.length > 58) return false;
  if (/[.!?]$/.test(clean) && clean.split(' ').length > 5) return false;
  const nonSpaceRuns = runs.filter((r) => normalizeSpaces(r.text).length > 0);
  const allBold = nonSpaceRuns.length > 0 && nonSpaceRuns.every((r) => r.bold);
  if (allBold && clean.length <= 54) return true;
  if (clean.endsWith(':') && clean.split(' ').length <= 6) return true;
  if (/^[A-Z0-9][A-Za-z0-9\s&/–-]+$/.test(clean) && clean.split(' ').length <= 5 && clean.length >= 4) {
    return false;
  }
  return false;
}

function extractKeyValue(lineText: string): { label: string; value: string } | null {
  const match = lineText.match(/^([A-Za-z][A-Za-z0-9\s&/()-]{1,30}):\s+(.{6,})$/);
  if (!match) return null;
  return { label: normalizeSpaces(match[1]), value: normalizeSpaces(match[2]) };
}

function parsePlainTextLines(rawText: string): DescriptionBlock[] {
  const lines = rawText
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const blocks: DescriptionBlock[] = [];
  let pendingList: InlineRun[][] = [];

  const flushList = () => {
    if (pendingList.length > 0) {
      blocks.push({ type: 'list', items: pendingList });
      pendingList = [];
    }
  };

  for (const line of lines) {
    const isBullet = /^[\s]*([•·▪▸►✓✔✅☑️]|[-*–—]\s+)/.test(line);
    if (isBullet) {
      const cleaned = stripLeadingBullet(line);
      if (cleaned) pendingList.push([{ text: cleaned }]);
      continue;
    }

    flushList();

    if (line.endsWith(':') && line.length <= 48 && line.split(' ').length <= 6) {
      blocks.push({ type: 'heading', text: line.slice(0, -1).trim() });
      continue;
    }

    const kv = extractKeyValue(line);
    if (kv && !CAUTION_REGEX.test(kv.label)) {
      blocks.push({ type: 'keyvalue', label: kv.label, value: kv.value });
      continue;
    }

    // If a single long block contains multiple sentences, keep cleanly readable paragraphs
    blocks.push({ type: 'paragraph', runs: [{ text: line }] });
  }

  flushList();
  return blocks;
}

function parseDescriptionBlocks(descriptionHtml: string, description: string): DescriptionBlock[] {
  const hasHtmlTags = descriptionHtml && /<[a-z][\s\S]*>/i.test(descriptionHtml);
  if (!hasHtmlTags || typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    return parsePlainTextLines(description || descriptionHtml || '');
  }

  const doc = new DOMParser().parseFromString(descriptionHtml, 'text/html');
  const blocks: DescriptionBlock[] = [];

  const flushOrMergeList = (items: InlineRun[][]) => {
    const cleanItems = items
      .map((runs) => {
        const plain = runsToPlainText(runs);
        if (!plain) return null;
        return runs.map((r, i) =>
          i === 0 ? { ...r, text: stripLeadingBullet(r.text) } : r,
        );
      })
      .filter((x): x is InlineRun[] => Boolean(x && runsToPlainText(x).length > 0));

    if (cleanItems.length === 0) return;
    const prev = blocks[blocks.length - 1];
    if (prev && prev.type === 'list') {
      prev.items.push(...cleanItems);
    } else {
      blocks.push({ type: 'list', items: cleanItems });
    }
  };

  const processContainer = (parent: Element) => {
    for (const child of Array.from(parent.children)) {
      const tag = child.tagName.toLowerCase();
      if (tag === 'script' || tag === 'style' || tag === 'iframe') continue;

      if (tag === 'h1' || tag === 'h2' || tag === 'h3' || tag === 'h4' || tag === 'h5' || tag === 'h6') {
        const text = normalizeSpaces(child.textContent ?? '').replace(/:$/, '');
        if (text) blocks.push({ type: 'heading', text });
        continue;
      }

      if (tag === 'ul' || tag === 'ol') {
        const listItems = Array.from(child.querySelectorAll(':scope > li')).map((li) =>
          collectInlineRuns(li),
        );
        flushOrMergeList(listItems);
        continue;
      }

      if (tag === 'table') {
        const rows = Array.from(child.querySelectorAll('tr'));
        for (const row of rows) {
          const cells = Array.from(row.querySelectorAll('th, td'));
          if (cells.length >= 2) {
            const label = normalizeSpaces(cells[0].textContent ?? '').replace(/:$/, '');
            const value = normalizeSpaces(cells.slice(1).map((c) => c.textContent ?? '').join(' '));
            if (label && value) {
              blocks.push({ type: 'keyvalue', label, value });
            }
          }
        }
        continue;
      }

      if (tag === 'div' || tag === 'section' || tag === 'article' || tag === 'blockquote') {
        const hasBlockChildren = Array.from(child.children).some((el) =>
          ['p', 'ul', 'ol', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'table', 'section'].includes(
            el.tagName.toLowerCase(),
          ),
        );
        if (hasBlockChildren) {
          processContainer(child);
          continue;
        }
      }

      const rawRuns = collectInlineRuns(child);
      const lines = splitRunsByLineBreak(rawRuns);

      for (const lineRuns of lines) {
        const lineText = runsToPlainText(lineRuns);
        if (!lineText) continue;

        if (/^([•·▪▸►✓✔✅☑️]|[-*–—]\s+)/.test(lineText)) {
          flushOrMergeList([lineRuns]);
          continue;
        }

        if (looksLikeHeading(lineText, lineRuns)) {
          blocks.push({ type: 'heading', text: lineText.replace(/:$/, '').trim() });
          continue;
        }

        const kv = extractKeyValue(lineText);
        if (kv && !CAUTION_REGEX.test(kv.label)) {
          blocks.push({ type: 'keyvalue', label: kv.label, value: kv.value });
          continue;
        }

        blocks.push({ type: 'paragraph', runs: lineRuns });
      }
    }
  };

  processContainer(doc.body);

  if (blocks.length === 0) {
    return parsePlainTextLines(description || doc.body.textContent || '');
  }

  return blocks;
}

export function getShortProductSummary(description: string, maxChars = 190): string {
  const cleaned = normalizeSpaces(description);
  if (!cleaned) return '';
  if (cleaned.length <= maxChars) return cleaned;

  const slice = cleaned.slice(0, maxChars);
  const lastSentenceEnd = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('! '), slice.lastIndexOf('? '));
  if (lastSentenceEnd > 70) {
    return slice.slice(0, lastSentenceEnd + 1).trim();
  }
  const lastSpace = slice.lastIndexOf(' ');
  return `${slice.slice(0, lastSpace > 60 ? lastSpace : maxChars).trim()}…`;
}

function renderRuns(runs: InlineRun[]): React.ReactNode {
  return runs.map((run, idx) => {
    if (run.bold && run.italic) {
      return (
        <strong key={idx} className="font-semibold text-pine-950 italic">
          {run.text}
        </strong>
      );
    }
    if (run.bold) {
      return (
        <strong key={idx} className="font-semibold text-pine-950">
          {run.text}
        </strong>
      );
    }
    if (run.italic) {
      return (
        <em key={idx} className="italic">
          {run.text}
        </em>
      );
    }
    return <React.Fragment key={idx}>{run.text}</React.Fragment>;
  });
}

interface FormattedDescriptionProps {
  descriptionHtml: string;
  description: string;
}

export const FormattedDescription: React.FC<FormattedDescriptionProps> = ({
  descriptionHtml,
  description,
}) => {
  const blocks = useMemo(
    () => parseDescriptionBlocks(descriptionHtml, description),
    [descriptionHtml, description],
  );

  // Group consecutive keyvalue blocks into a clean specs grid
  const groupedBlocks = useMemo(() => {
    const out: Array<DescriptionBlock | { type: 'kvgroup'; items: { label: string; value: string }[] }> = [];
    for (const block of blocks) {
      if (block.type === 'keyvalue') {
        const last = out[out.length - 1];
        if (last && last.type === 'kvgroup') {
          last.items.push({ label: block.label, value: block.value });
        } else {
          out.push({ type: 'kvgroup', items: [{ label: block.label, value: block.value }] });
        }
      } else {
        out.push(block);
      }
    }
    return out;
  }, [blocks]);

  if (groupedBlocks.length === 0) return null;

  let firstParagraphRendered = false;

  return (
    <div className="flex flex-col gap-5">
      {groupedBlocks.map((block, index) => {
        if (block.type === 'heading') {
          return (
            <h3
              key={index}
              className="font-display text-xl sm:text-2xl font-semibold text-pine-950 tracking-[-0.015em] pt-3 first:pt-0 flex items-center gap-2.5"
            >
              <span className="w-1.5 h-5 rounded-full bg-cobalt-600 shrink-0" aria-hidden="true" />
              <span>{block.text}</span>
            </h3>
          );
        }

        if (block.type === 'kvgroup') {
          return (
            <dl
              key={index}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-1"
            >
              {block.items.map((item) => (
                <div
                  key={`${item.label}-${item.value}`}
                  className="rounded-xl bg-cobalt-50 border border-cobalt-100 p-4 flex flex-col gap-1"
                >
                  <dt className="text-xs font-semibold text-cobalt-700">{item.label}</dt>
                  <dd className="text-sm text-pine-950 leading-relaxed">{item.value}</dd>
                </div>
              ))}
            </dl>
          );
        }

        if (block.type === 'list') {
          return (
            <ul
              key={index}
              className="rounded-xl bg-canvas border border-border-hairline p-5 sm:p-6 flex flex-col gap-3.5"
            >
              {block.items.map((itemRuns, itemIdx) => {
                const plain = runsToPlainText(itemRuns);
                const isCaution = CAUTION_REGEX.test(plain);
                return (
                  <li key={itemIdx} className="flex items-start gap-3 text-sm sm:text-[15px] text-ink leading-relaxed">
                    <span
                      className={`material-symbols-outlined text-[18px] shrink-0 mt-0.5 ${
                        isCaution ? 'text-coral-600' : 'text-leaf-600'
                      }`}
                      aria-hidden="true"
                    >
                      {isCaution ? 'warning' : 'check_circle'}
                    </span>
                    <span>{renderRuns(itemRuns)}</span>
                  </li>
                );
              })}
            </ul>
          );
        }

        const isLead = !firstParagraphRendered && index === 0;
        if (block.type === 'paragraph') {
          firstParagraphRendered = true;
          const plain = runsToPlainText(block.runs);
          const isCaution = CAUTION_REGEX.test(plain);

          if (isCaution) {
            return (
              <div
                key={index}
                className="rounded-xl bg-amber-50 border border-amber-100 p-4 sm:p-5 flex items-start gap-3 text-sm text-pine-950 leading-relaxed"
              >
                <span
                  className="material-symbols-outlined text-[18px] text-amber-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  info
                </span>
                <p>{renderRuns(block.runs)}</p>
              </div>
            );
          }

          return (
            <p
              key={index}
              className={
                isLead
                  ? 'text-base sm:text-lg text-pine-950 leading-relaxed max-w-prose'
                  : 'text-sm sm:text-[15px] text-ink-muted leading-relaxed max-w-prose'
              }
            >
              {renderRuns(block.runs)}
            </p>
          );
        }

        return null;
      })}
    </div>
  );
};
