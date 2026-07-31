// Reusable export helpers used by every DataTable instance across all modules.

export function exportToCSV(columns, rows, filename = 'export') {
  const headers = columns.map((c) => `"${c.label}"`).join(',');
  const body = rows
    .map((row) => columns.map((c) => `"${String(row[c.key] ?? '').replace(/"/g, '""')}"`).join(','))
    .join('\n');
  const csv = `${headers}\n${body}`;
  downloadBlob(csv, `${filename}.csv`, 'text/csv;charset=utf-8;');
}

export async function exportToExcel(columns, rows, filename = 'export') {
  const XLSX = await import('xlsx');
  const data = rows.map((row) => {
    const obj = {};
    columns.forEach((c) => { obj[c.label] = row[c.key]; });
    return obj;
  });
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
  XLSX.writeFile(wb, `${filename}.xlsx`);
}

export async function exportToPDF(columns, rows, filename = 'export', title = 'Report') {
  const { default: jsPDF } = await import('jspdf');
  await import('jspdf-autotable');
  const doc = new jsPDF();
  doc.setFontSize(14);
  doc.text(title, 14, 16);
  doc.autoTable({
    startY: 22,
    head: [columns.map((c) => c.label)],
    body: rows.map((row) => columns.map((c) => String(row[c.key] ?? ''))),
    styles: { fontSize: 8, cellPadding: 3 },
    headStyles: { fillColor: [37, 99, 235] },
  });
  doc.save(`${filename}.pdf`);
}

function downloadBlob(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function printTable(title, columns, rows) {
  const win = window.open('', '_blank');
  const style = `
    body{font-family:Inter,sans-serif;padding:24px;color:#1E293B}
    h2{margin-bottom:16px}
    table{width:100%;border-collapse:collapse;font-size:12px}
    th,td{border:1px solid #E2E8F0;padding:8px;text-align:left}
    th{background:#F8FAFC}
  `;
  const head = columns.map((c) => `<th>${c.label}</th>`).join('');
  const body = rows
    .map((r) => `<tr>${columns.map((c) => `<td>${r[c.key] ?? ''}</td>`).join('')}</tr>`)
    .join('');
  win.document.write(`<html><head><title>${title}</title><style>${style}</style></head>
    <body><h2>${title}</h2><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></body></html>`);
  win.document.close();
  win.focus();
  win.print();
}
