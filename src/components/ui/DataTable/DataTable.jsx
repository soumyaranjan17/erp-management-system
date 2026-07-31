import { useState } from 'react';
import {
  MdAdd, MdFileDownload, MdViewColumn, MdDeleteOutline, MdMoreVert,
  MdEdit, MdVisibility, MdDelete, MdPrint, MdSwapVert,
} from 'react-icons/md';
import styles from './DataTable.module.css';
import useDataTable from '../../../hooks/useDataTable';
import SearchBox from '../SearchBox/SearchBox';
import Pagination from '../Pagination/Pagination';
import Button from '../Button/Button';
import Dropdown, { DropdownItem, DropdownDivider } from '../Dropdown/Dropdown';
import Avatar from '../Avatar/Avatar';
import { StatusBadge } from '../Badge/Badge';
import { SkeletonTable } from '../Loader/Loader';
import EmptyState from '../EmptyState/EmptyState';
import { exportToCSV, exportToExcel, exportToPDF, printTable } from '../../../utils/export';
import { formatCurrency, formatDate } from '../../../utils/helpers';

export default function DataTable({
  title, data = [], columns = [], loading = false,
  onAdd, addLabel = 'Add New', onEdit, onView, onDelete, onBulkDelete,
  extraActions, filtersSlot, pageSize = 10,
}) {
  const [visibleCols, setVisibleCols] = useState(columns.map((c) => c.key));
  const table = useDataTable(data, { columns, pageSize });
  const activeColumns = columns.filter((c) => visibleCols.includes(c.key));

  function toggleColumn(key) {
    setVisibleCols((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  }

  function renderCell(row, col) {
    const value = row[col.key];
    if (col.render) return col.render(row);
    if (col.type === 'status') return <StatusBadge status={value} />;
    if (col.type === 'currency') return formatCurrency(value);
    if (col.type === 'date') return formatDate(value);
    if (col.avatar) {
      return (
        <span className={styles.withAvatar}>
          <Avatar name={String(value || '?')} size={28} />
          <span>{value}</span>
        </span>
      );
    }
    return value ?? '-';
  }

  const hasSelection = !!onBulkDelete;

  return (
    <div className={styles.wrap}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          {title && <h3 className={styles.title}>{title} <span className={styles.count}>{table.totalCount}</span></h3>}
        </div>
        <div className={styles.toolbarRight}>
          <SearchBox value={table.search} onChange={table.setSearch} placeholder={`Search ${title || 'records'}...`} className={styles.searchBox} />
          {filtersSlot}
          <Dropdown
            trigger={<Button variant="secondary" icon={MdViewColumn} size="sm">Columns</Button>}
            align="right" width={200}
          >
            {columns.map((c) => (
              <label key={c.key} className={styles.colToggle}>
                <input type="checkbox" checked={visibleCols.includes(c.key)} onChange={() => toggleColumn(c.key)} />
                {c.label}
              </label>
            ))}
          </Dropdown>
          <Dropdown
            trigger={<Button variant="secondary" icon={MdFileDownload} size="sm">Export</Button>}
            align="right" width={170}
          >
            <DropdownItem onClick={() => exportToCSV(activeColumns, data, title)}>Export CSV</DropdownItem>
            <DropdownItem onClick={() => exportToExcel(activeColumns, data, title)}>Export Excel</DropdownItem>
            <DropdownItem onClick={() => exportToPDF(activeColumns, data, title, title)}>Export PDF</DropdownItem>
            <DropdownDivider />
            <DropdownItem icon={MdPrint} onClick={() => printTable(title, activeColumns, data)}>Print</DropdownItem>
          </Dropdown>
          {extraActions}
          {onAdd && <Button variant="primary" icon={MdAdd} size="sm" onClick={onAdd}>{addLabel}</Button>}
        </div>
      </div>

      {hasSelection && table.selected.length > 0 && (
        <div className={styles.bulkBar}>
          <span>{table.selected.length} selected</span>
          <Button variant="danger" size="sm" icon={MdDeleteOutline} onClick={() => { onBulkDelete(table.selected); table.setSelected([]); }}>
            Delete Selected
          </Button>
        </div>
      )}

      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {hasSelection && (
                <th className={styles.checkCol}>
                  <input
                    type="checkbox"
                    checked={table.rows.length > 0 && table.rows.every((r) => table.selected.includes(r.id))}
                    onChange={table.toggleSelectAll}
                  />
                </th>
              )}
              {activeColumns.map((col) => (
                <th key={col.key} onClick={() => col.sortable && table.toggleSort(col.key)} className={col.sortable ? styles.sortable : ''}>
                  <span className={styles.thContent}>
                    {col.label}
                    {col.sortable && <MdSwapVert size={14} className={table.sortKey === col.key ? styles.sortActive : styles.sortIcon} />}
                  </span>
                </th>
              ))}
              {(onEdit || onView || onDelete) && <th className={styles.actionsCol}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {loading ? null : table.rows.map((row) => (
              <tr key={row.id}>
                {hasSelection && (
                  <td className={styles.checkCol}>
                    <input type="checkbox" checked={table.selected.includes(row.id)} onChange={() => table.toggleSelect(row.id)} />
                  </td>
                )}
                {activeColumns.map((col) => (
                  <td key={col.key}>{renderCell(row, col)}</td>
                ))}
                {(onEdit || onView || onDelete) && (
                  <td className={styles.actionsCol}>
                    <Dropdown trigger={<button className={styles.moreBtn}><MdMoreVert size={18} /></button>} align="right" width={150}>
                      {onView && <DropdownItem icon={MdVisibility} onClick={() => onView(row)}>View</DropdownItem>}
                      {onEdit && <DropdownItem icon={MdEdit} onClick={() => onEdit(row)}>Edit</DropdownItem>}
                      {onDelete && <DropdownItem icon={MdDelete} danger onClick={() => onDelete(row)}>Delete</DropdownItem>}
                    </Dropdown>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {loading && <SkeletonTable rows={6} cols={activeColumns.length} />}
        {!loading && table.rows.length === 0 && (
          <EmptyState
            title={table.search ? 'No matching records' : 'No records yet'}
            message={table.search ? 'Try a different search term.' : `Get started by adding your first ${title?.toLowerCase() || 'record'}.`}
            actionLabel={!table.search && onAdd ? addLabel : undefined}
            onAction={onAdd}
          />
        )}
      </div>

      {!loading && table.rows.length > 0 && (
        <Pagination
          page={table.page}
          totalPages={table.totalPages}
          onPageChange={table.setPage}
          rowsPerPage={table.rowsPerPage}
          onRowsPerPageChange={table.setRowsPerPage}
          totalCount={table.filteredCount}
        />
      )}
    </div>
  );
}
