export interface ParsedCsvData {
  headers: string[];
  rows: Record<string, string>[];
}

function splitCsvLine(line: string, delimiter: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

export function parseCsvText(rawText: string): ParsedCsvData {
  const normalized = rawText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!normalized) {
    return { headers: [], rows: [] };
  }

  const lines = normalized.split('\n').filter((line) => line.trim().length > 0);
  if (lines.length === 0) {
    return { headers: [], rows: [] };
  }

  // Detect comma vs semicolon delimiter automatically
  const firstLine = lines[0];
  const commaCount = (firstLine.match(/,/g) || []).length;
  const semiCount = (firstLine.match(/;/g) || []).length;
  const delimiter = semiCount > commaCount ? ';' : ',';

  const headers = splitCsvLine(firstLine, delimiter).map((h, idx) => h || `column_${idx + 1}`);
  const rows: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = splitCsvLine(lines[i], delimiter);
    const rowObj: Record<string, string> = {};
    headers.forEach((header, idx) => {
      rowObj[header] = values[idx] ?? '';
    });
    rows.push(rowObj);
  }

  return { headers, rows };
}

export function serializeToCsv(headers: string[], rows: Record<string, string>[]): string {
  const escapeCell = (val: string) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const headerLine = headers.map(escapeCell).join(',');
  const bodyLines = rows.map((row) => headers.map((h) => escapeCell(row[h] ?? '')).join(','));
  return [headerLine, ...bodyLines].join('\n');
}

export function deduplicateRows(
  rows: Record<string, string>[],
  keyColumn: string
): { uniqueRows: Record<string, string>[]; removedCount: number } {
  const seen = new Set<string>();
  const uniqueRows: Record<string, string>[] = [];
  let removedCount = 0;

  for (const row of rows) {
    const rawKey = (row[keyColumn] ?? '').trim().toLowerCase();
    const fallbackKey = JSON.stringify(row).toLowerCase();
    const signature = rawKey || fallbackKey;

    if (seen.has(signature)) {
      removedCount++;
    } else {
      seen.add(signature);
      uniqueRows.push(row);
    }
  }

  return { uniqueRows, removedCount };
}

export function extractUniqueDomains(rawInput: string): string[] {
  const matches = rawInput.match(/(?:https?:\/\/)?(?:www\.)?([a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+)/gi) || [];
  const cleaned = matches
    .map((m) =>
      m
        .toLowerCase()
        .replace(/^https?:\/\//, '')
        .replace(/^www\./, '')
        .split('/')[0]
        .trim()
    )
    .filter((d) => d.includes('.') && !d.endsWith('.'));

  return Array.from(new Set(cleaned)).sort();
}

export function filterRowsByRule(
  rows: Record<string, string>[],
  column: string,
  operator: 'contains' | 'equals' | 'gt' | 'lt',
  value: string
): Record<string, string>[] {
  const query = value.trim().toLowerCase();
  if (!query || !column) return rows;

  return rows.filter((row) => {
    const cellRaw = (row[column] ?? '').trim();
    const cellLower = cellRaw.toLowerCase();

    if (operator === 'contains') {
      return cellLower.includes(query);
    }
    if (operator === 'equals') {
      return cellLower === query;
    }
    const numCell = parseFloat(cellRaw.replace(/[^0-9.-]+/g, ''));
    const numQuery = parseFloat(query.replace(/[^0-9.-]+/g, ''));
    if (Number.isNaN(numCell) || Number.isNaN(numQuery)) return false;

    return operator === 'gt' ? numCell > numQuery : numCell < numQuery;
  });
}
