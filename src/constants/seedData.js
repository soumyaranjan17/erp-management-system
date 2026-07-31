import { uid } from '../utils/helpers';

const row = (obj) => ({ id: uid(), createdAt: new Date().toISOString(), ...obj });

export const SEED_DATA = {
  country: [
    row({ name: 'India', code: 'IN', dialCode: '+91', status: 'Active' }),
    row({ name: 'United States', code: 'US', dialCode: '+1', status: 'Active' }),
    row({ name: 'United Arab Emirates', code: 'AE', dialCode: '+971', status: 'Active' }),
  ],
  state: [
    row({ name: 'Odisha', code: 'OD', country: 'India', status: 'Active' }),
    row({ name: 'Maharashtra', code: 'MH', country: 'India', status: 'Active' }),
    row({ name: 'Karnataka', code: 'KA', country: 'India', status: 'Active' }),
  ],
  city: [
    row({ name: 'Bhubaneswar', state: 'Odisha', pincode: '751001', status: 'Active' }),
    row({ name: 'Mumbai', state: 'Maharashtra', pincode: '400001', status: 'Active' }),
    row({ name: 'Bengaluru', state: 'Karnataka', pincode: '560001', status: 'Active' }),
  ],
  company: [
    row({ name: 'NexusERP Technologies Pvt Ltd', gstin: '21AAAAA0000A1Z5', pan: 'AAAAA0000A', email: 'accounts@nexuserp.com', phone: '9876543210', address: 'Patia, Bhubaneswar, Odisha', status: 'Active' }),
  ],
  branch: [
    row({ name: 'Bhubaneswar HQ', company: 'NexusERP Technologies Pvt Ltd', city: 'Bhubaneswar', phone: '9876543210', status: 'Active' }),
    row({ name: 'Mumbai Branch', company: 'NexusERP Technologies Pvt Ltd', city: 'Mumbai', phone: '9876500000', status: 'Active' }),
  ],
  department: [
    row({ name: 'Sales', code: 'SAL', head: 'Priya Nair', status: 'Active' }),
    row({ name: 'Finance', code: 'FIN', head: 'Rohit Verma', status: 'Active' }),
    row({ name: 'Warehouse', code: 'WHS', head: 'Suresh Patil', status: 'Active' }),
  ],
  designation: [
    row({ name: 'Sales Executive', department: 'Sales', level: 3, status: 'Active' }),
    row({ name: 'Accountant', department: 'Finance', level: 3, status: 'Active' }),
    row({ name: 'Warehouse Manager', department: 'Warehouse', level: 4, status: 'Active' }),
  ],
  employee: [
    row({ name: 'Aarav Sharma', email: 'aarav@nexuserp.com', phone: '9898989898', department: 'Sales', designation: 'Sales Executive', dateOfJoining: '2023-04-10', salary: 45000, status: 'Active' }),
    row({ name: 'Priya Nair', email: 'priya@nexuserp.com', phone: '9898989899', department: 'Sales', designation: 'Sales Executive', dateOfJoining: '2022-01-15', salary: 60000, status: 'Active' }),
    row({ name: 'Rohit Verma', email: 'rohit@nexuserp.com', phone: '9898989800', department: 'Finance', designation: 'Accountant', dateOfJoining: '2021-08-01', salary: 52000, status: 'Active' }),
  ],
  customer: [
    row({ name: 'Kalinga Retail Pvt Ltd', company: 'Kalinga Retail', email: 'purchase@kalingaretail.com', phone: '9776655440', gstin: '21BBBBB1111B1Z2', city: 'Bhubaneswar', creditLimit: 500000, status: 'Active' }),
    row({ name: 'Sunrise Traders', company: 'Sunrise Traders', email: 'info@sunrisetraders.com', phone: '9887766550', gstin: '27CCCCC2222C1Z3', city: 'Mumbai', creditLimit: 300000, status: 'Active' }),
    row({ name: 'Deccan Mart', company: 'Deccan Mart', email: 'accounts@deccanmart.com', phone: '9665544330', gstin: '29DDDDD3333D1Z4', city: 'Bengaluru', creditLimit: 250000, status: 'Active' }),
  ],
  supplier: [
    row({ name: 'Odisha Steel Suppliers', email: 'sales@odishasteel.com', phone: '9556677889', gstin: '21EEEEE4444E1Z5', city: 'Bhubaneswar', category: 'Raw Material', status: 'Active' }),
    row({ name: 'Global Packaging Co.', email: 'orders@globalpack.com', phone: '9445566778', gstin: '27FFFFF5555F1Z6', city: 'Mumbai', category: 'Packaging', status: 'Active' }),
  ],
  productCategory: [
    row({ name: 'Electronics', parent: '-', status: 'Active' }),
    row({ name: 'Office Supplies', parent: '-', status: 'Active' }),
    row({ name: 'Raw Materials', parent: '-', status: 'Active' }),
  ],
  product: [
    row({ name: 'Wireless Mouse', sku: 'ELE-001', category: 'Electronics', unit: 'Pcs', hsn: '8471', purchasePrice: 350, salePrice: 599, taxPercent: 18, openingStock: 120, reorderLevel: 20, status: 'Active' }),
    row({ name: 'A4 Copier Paper (Ream)', sku: 'OFF-014', category: 'Office Supplies', unit: 'Pcs', hsn: '4802', purchasePrice: 220, salePrice: 320, taxPercent: 12, openingStock: 8, reorderLevel: 15, status: 'Active' }),
    row({ name: 'Steel Rod 12mm', sku: 'RAW-102', category: 'Raw Materials', unit: 'Kg', hsn: '7213', purchasePrice: 58, salePrice: 72, taxPercent: 18, openingStock: 4000, reorderLevel: 500, status: 'Active' }),
    row({ name: 'Mechanical Keyboard', sku: 'ELE-009', category: 'Electronics', unit: 'Pcs', hsn: '8471', purchasePrice: 1400, salePrice: 2199, taxPercent: 18, openingStock: 5, reorderLevel: 10, status: 'Active' }),
    row({ name: 'Office Chair (Ergo)', sku: 'OFF-021', category: 'Office Supplies', unit: 'Pcs', hsn: '9401', purchasePrice: 3200, salePrice: 4999, taxPercent: 18, openingStock: 18, reorderLevel: 5, status: 'Active' }),
  ],
  unit: [
    row({ name: 'Pieces', symbol: 'Pcs', status: 'Active' }),
    row({ name: 'Kilogram', symbol: 'Kg', status: 'Active' }),
    row({ name: 'Box', symbol: 'Box', status: 'Active' }),
  ],
  warehouse: [
    row({ name: 'Main Warehouse', location: 'Bhubaneswar', manager: 'Suresh Patil', capacity: 20000, status: 'Active' }),
    row({ name: 'Mumbai Depot', location: 'Mumbai', manager: 'Anil Kumar', capacity: 12000, status: 'Active' }),
  ],
  tax: [
    row({ name: 'GST 18%', type: 'GST', percent: 18, status: 'Active' }),
    row({ name: 'GST 12%', type: 'GST', percent: 12, status: 'Active' }),
    row({ name: 'GST 5%', type: 'GST', percent: 5, status: 'Active' }),
  ],
  currency: [
    row({ name: 'Indian Rupee', code: 'INR', symbol: '₹', exchangeRate: 1, status: 'Active' }),
    row({ name: 'US Dollar', code: 'USD', symbol: '$', exchangeRate: 83.2, status: 'Active' }),
  ],
  paymentMode: [
    row({ name: 'Cash', type: 'Cash', status: 'Active' }),
    row({ name: 'UPI', type: 'Digital', status: 'Active' }),
    row({ name: 'NEFT', type: 'Bank', status: 'Active' }),
    row({ name: 'Cheque', type: 'Cheque', status: 'Active' }),
  ],
  transport: [
    row({ name: 'Odisha Roadways', vehicleNo: 'OD-02-AB-4521', phone: '9334455667', gstin: '21GGGGG6666G1Z7', status: 'Active' }),
  ],
  bank: [
    row({ name: 'HDFC Bank', accountNo: '50100123456789', ifsc: 'HDFC0001234', branch: 'Patia, Bhubaneswar', balance: 1250000, status: 'Active' }),
    row({ name: 'ICICI Bank', accountNo: '00340120987654', ifsc: 'ICIC0003401', branch: 'Mumbai Fort', balance: 640000, status: 'Active' }),
  ],
  expenseCategory: [
    row({ name: 'Office Rent', description: 'Monthly office & warehouse rent', status: 'Active' }),
    row({ name: 'Utilities', description: 'Electricity, water, internet', status: 'Active' }),
    row({ name: 'Travel & Conveyance', description: 'Staff travel reimbursements', status: 'Active' }),
  ],

  // Transactions
  quotation: [
    row({ number: 'QTN-1001', party: 'Kalinga Retail Pvt Ltd', date: '2026-07-10', dueDate: '2026-07-20', status: 'Sent', items: [{ id: uid(), product: 'Wireless Mouse', qty: 50, rate: 599, tax: 18 }], total: 35341 }),
  ],
  salesOrder: [
    row({ number: 'SO-2041', party: 'Sunrise Traders', date: '2026-07-12', dueDate: '2026-07-25', status: 'Processing', items: [{ id: uid(), product: 'Office Chair (Ergo)', qty: 10, rate: 4999, tax: 18 }], total: 58988 }),
  ],
  salesInvoice: [
    row({ number: 'INV-3301', party: 'Kalinga Retail Pvt Ltd', date: '2026-07-15', dueDate: '2026-07-30', status: 'Unpaid', items: [{ id: uid(), product: 'Mechanical Keyboard', qty: 5, rate: 2199, tax: 18 }], total: 12974 }),
    row({ number: 'INV-3300', party: 'Deccan Mart', date: '2026-07-05', dueDate: '2026-07-20', status: 'Paid', items: [{ id: uid(), product: 'A4 Copier Paper (Ream)', qty: 100, rate: 320, tax: 12 }], total: 35840 }),
    row({ number: 'INV-3299', party: 'Sunrise Traders', date: '2026-06-28', dueDate: '2026-07-13', status: 'Overdue', items: [{ id: uid(), product: 'Wireless Mouse', qty: 200, rate: 599, tax: 18 }], total: 141364 }),
  ],
  purchaseOrder: [], purchaseInvoice: [], deliveryChallan: [], goodsReceipt: [],
  stockTransfer: [], stockAdjustment: [],
  paymentIn: [
    row({ number: 'RCPT-501', party: 'Deccan Mart', date: '2026-07-06', mode: 'UPI', amount: 35840, status: 'Received' }),
  ],
  paymentOut: [], expenses: [
    row({ number: 'EXP-101', party: 'Office Rent', date: '2026-07-01', mode: 'NEFT', amount: 45000, status: 'Paid' }),
  ],
  returns: [],

  // CRM & HR extra modules
  leads: [
    row({ name: 'Amit Das', company: 'Coastal Foods Pvt Ltd', email: 'amit@coastalfoods.com', phone: '9776612340', source: 'Website', stage: 'Qualified' }),
    row({ name: 'Neha Singh', company: 'Bright Interiors', email: 'neha@brightinteriors.com', phone: '9887701122', source: 'Referral', stage: 'New' }),
  ],
  contacts: [
    row({ name: 'Suresh Patil', company: 'Kalinga Retail Pvt Ltd', email: 'suresh@kalingaretail.com', phone: '9776655441', designation: 'Purchase Manager', status: 'Active' }),
  ],
  followUps: [
    row({ subject: 'Send revised quotation', relatedTo: 'Coastal Foods Pvt Ltd', dueDate: '2026-07-29', assignedTo: 'Priya Nair', status: 'Pending' }),
  ],
  attendance: [
    row({ employee: 'Aarav Sharma', date: '2026-07-25', checkIn: '09:12 AM', checkOut: '06:20 PM', status: 'Present' }),
    row({ employee: 'Priya Nair', date: '2026-07-25', checkIn: '09:05 AM', checkOut: '06:45 PM', status: 'Present' }),
  ],
  leave: [
    row({ employee: 'Rohit Verma', type: 'Casual', fromDate: '2026-08-03', toDate: '2026-08-04', reason: 'Personal work', status: 'Pending' }),
  ],
  payroll: [
    row({ employee: 'Aarav Sharma', month: 'June 2026', basic: 45000, deductions: 3200, netPay: 41800, status: 'Paid' }),
    row({ employee: 'Priya Nair', month: 'June 2026', basic: 60000, deductions: 4400, netPay: 55600, status: 'Paid' }),
  ],
};
