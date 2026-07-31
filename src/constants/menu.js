import {
  MdDashboard, MdStorage, MdShoppingCart, MdShoppingBag, MdInventory,
  MdAccountBalance, MdPeople, MdGroups, MdAssessment, MdBarChart, MdSettings,
} from 'react-icons/md';

export const menu = [
  { label: 'Dashboard', icon: MdDashboard, path: '/dashboard' },
  {
    label: 'Masters', icon: MdStorage, path: '/masters',
    children: [
      { label: 'Country', path: '/masters/country' },
      { label: 'State', path: '/masters/state' },
      { label: 'City', path: '/masters/city' },
      { label: 'Company', path: '/masters/company' },
      { label: 'Branch', path: '/masters/branch' },
      { label: 'Department', path: '/masters/department' },
      { label: 'Designation', path: '/masters/designation' },
      { label: 'Employee', path: '/masters/employee' },
      { label: 'Customer', path: '/masters/customer' },
      { label: 'Supplier', path: '/masters/supplier' },
      { label: 'Product Category', path: '/masters/productCategory' },
      { label: 'Product', path: '/masters/product' },
      { label: 'Unit', path: '/masters/unit' },
      { label: 'Warehouse', path: '/masters/warehouse' },
      { label: 'Tax', path: '/masters/tax' },
      { label: 'Currency', path: '/masters/currency' },
      { label: 'Payment Mode', path: '/masters/paymentMode' },
      { label: 'Transport', path: '/masters/transport' },
      { label: 'Bank', path: '/masters/bank' },
      { label: 'Expense Category', path: '/masters/expenseCategory' },
    ],
  },
  {
    label: 'Sales', icon: MdShoppingCart, path: '/sales',
    children: [
      { label: 'Quotation', path: '/transactions/quotation' },
      { label: 'Sales Order', path: '/transactions/salesOrder' },
      { label: 'Sales Invoice', path: '/transactions/salesInvoice' },
      { label: 'Delivery Challan', path: '/transactions/deliveryChallan' },
      { label: 'Payment In', path: '/transactions/paymentIn' },
      { label: 'Returns', path: '/transactions/returns' },
    ],
  },
  {
    label: 'Purchase', icon: MdShoppingBag, path: '/purchase',
    children: [
      { label: 'Purchase Order', path: '/transactions/purchaseOrder' },
      { label: 'Purchase Invoice', path: '/transactions/purchaseInvoice' },
      { label: 'Goods Receipt', path: '/transactions/goodsReceipt' },
      { label: 'Payment Out', path: '/transactions/paymentOut' },
    ],
  },
  {
    label: 'Inventory', icon: MdInventory, path: '/inventory',
    children: [
      { label: 'Current Stock', path: '/inventory/current-stock' },
      { label: 'Low Stock', path: '/inventory/low-stock' },
      { label: 'Stock Transfer', path: '/transactions/stockTransfer' },
      { label: 'Stock Adjustment', path: '/transactions/stockAdjustment' },
      { label: 'Batch & Serial', path: '/inventory/batch-serial' },
    ],
  },
  {
    label: 'Finance', icon: MdAccountBalance, path: '/finance',
    children: [
      { label: 'Ledger', path: '/finance/ledger' },
      { label: 'Cash Book', path: '/finance/cash-book' },
      { label: 'Bank Book', path: '/finance/bank-book' },
      { label: 'Journal', path: '/finance/journal' },
      { label: 'Expenses', path: '/transactions/expenses' },
      { label: 'Profit & Loss', path: '/finance/profit-loss' },
      { label: 'Balance Sheet', path: '/finance/balance-sheet' },
    ],
  },
  {
    label: 'HR', icon: MdPeople, path: '/hr',
    children: [
      { label: 'Employees', path: '/masters/employee' },
      { label: 'Attendance', path: '/hr/attendance' },
      { label: 'Leave', path: '/hr/leave' },
      { label: 'Payroll', path: '/hr/payroll' },
    ],
  },
  {
    label: 'CRM', icon: MdGroups, path: '/crm',
    children: [
      { label: 'Leads', path: '/crm/leads' },
      { label: 'Contacts', path: '/crm/contacts' },
      { label: 'Customers', path: '/masters/customer' },
      { label: 'Follow Ups', path: '/crm/followUps' },
    ],
  },
  {
    label: 'Reports', icon: MdAssessment, path: '/reports',
    children: [
      { label: 'Sales Report', path: '/reports/sales' },
      { label: 'Purchase Report', path: '/reports/purchase' },
      { label: 'Inventory Report', path: '/reports/inventory' },
      { label: 'Customer Report', path: '/reports/customer' },
      { label: 'Supplier Report', path: '/reports/supplier' },
      { label: 'GST Report', path: '/reports/gst' },
      { label: 'Employee Report', path: '/reports/employee' },
    ],
  },
  { label: 'Analytics', icon: MdBarChart, path: '/analytics' },
  {
    label: 'Settings', icon: MdSettings, path: '/settings',
    children: [
      { label: 'Company Settings', path: '/settings/company' },
      { label: 'Branch Settings', path: '/settings/branch' },
      { label: 'Profile', path: '/settings/profile' },
      { label: 'Users & Roles', path: '/settings/users' },
    ],
  },
];
