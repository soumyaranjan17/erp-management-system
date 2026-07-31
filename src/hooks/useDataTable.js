import { useMemo, useState } from 'react';

export default function useDataTable(rows, { columns, pageSize = 10 }) {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(pageSize);
  const [selected, setSelected] = useState([]);

  const filtered = useMemo(() => {
    if (!search.trim()) return rows;
    const q = search.toLowerCase();
    return rows.filter((row) =>
      columns.some((col) => String(row[col.key] ?? '').toLowerCase().includes(q))
    );
  }, [rows, search, columns]);

  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    const copy = [...filtered];
    copy.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (av == null) return 1;
      if (bv == null) return -1;
      if (typeof av === 'number' && typeof bv === 'number') return sortDir === 'asc' ? av - bv : bv - av;
      return sortDir === 'asc'
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
    return copy;
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / rowsPerPage));
  const clampedPage = Math.min(page, totalPages);
  const paginated = useMemo(
    () => sorted.slice((clampedPage - 1) * rowsPerPage, clampedPage * rowsPerPage),
    [sorted, clampedPage, rowsPerPage]
  );

  function toggleSort(key) {
    if (sortKey !== key) {
      setSortKey(key);
      setSortDir('asc');
    } else if (sortDir === 'asc') {
      setSortDir('desc');
    } else {
      setSortKey(null);
    }
    setPage(1);
  }

  function toggleSelect(id) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function toggleSelectAll() {
    const idsOnPage = paginated.map((r) => r.id);
    const allSelected = idsOnPage.every((id) => selected.includes(id));
    setSelected((prev) =>
      allSelected ? prev.filter((id) => !idsOnPage.includes(id)) : [...new Set([...prev, ...idsOnPage])]
    );
  }

  return {
    search, setSearch: (v) => { setSearch(v); setPage(1); },
    sortKey, sortDir, toggleSort,
    page: clampedPage, setPage, totalPages,
    rowsPerPage, setRowsPerPage: (n) => { setRowsPerPage(n); setPage(1); },
    selected, toggleSelect, toggleSelectAll, setSelected,
    rows: paginated,
    filteredCount: sorted.length,
    totalCount: rows.length,
  };
}
