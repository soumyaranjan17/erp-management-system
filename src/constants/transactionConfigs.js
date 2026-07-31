// Three transaction shapes cover every transaction module in the brief:
//  - "document": party + product line items + auto tax/total calc (Quotation, Sales/Purchase Order & Invoice, Delivery Challan, Goods Receipt, Returns)
//  - "stock": product line items only, no pricing (Stock Transfer, Stock Adjustment)
//  - "payment": single-amount voucher (Payment In, Payment Out, Expenses)

export const transactionConfigs = {
  quotation: {
    title: 'Quotation', plural: 'Quotations', type: 'document',
    numberPrefix: 'QTN', partyLabel: 'Customer', partyType: 'customer', statusOptions: ['Draft', 'Sent', 'Accepted', 'Rejected', 'Expired'],
  },
  salesOrder: {
    title: 'Sales Order', plural: 'Sales Orders', type: 'document',
    numberPrefix: 'SO', partyLabel: 'Customer', partyType: 'customer', statusOptions: ['Draft', 'Confirmed', 'Processing', 'Completed', 'Cancelled'],
  },
  salesInvoice: {
    title: 'Sales Invoice', plural: 'Sales Invoices', type: 'document',
    numberPrefix: 'INV', partyLabel: 'Customer', partyType: 'customer', statusOptions: ['Draft', 'Unpaid', 'Partially Paid', 'Paid', 'Overdue'],
  },
  purchaseOrder: {
    title: 'Purchase Order', plural: 'Purchase Orders', type: 'document',
    numberPrefix: 'PO', partyLabel: 'Supplier', partyType: 'supplier', statusOptions: ['Draft', 'Sent', 'Confirmed', 'Received', 'Cancelled'],
  },
  purchaseInvoice: {
    title: 'Purchase Invoice', plural: 'Purchase Invoices', type: 'document',
    numberPrefix: 'PINV', partyLabel: 'Supplier', partyType: 'supplier', statusOptions: ['Draft', 'Unpaid', 'Partially Paid', 'Paid'],
  },
  deliveryChallan: {
    title: 'Delivery Challan', plural: 'Delivery Challans', type: 'document',
    numberPrefix: 'DC', partyLabel: 'Customer', partyType: 'customer', statusOptions: ['Draft', 'Dispatched', 'Delivered'],
  },
  goodsReceipt: {
    title: 'Goods Receipt', plural: 'Goods Receipts', type: 'document',
    numberPrefix: 'GRN', partyLabel: 'Supplier', partyType: 'supplier', statusOptions: ['Draft', 'Received', 'Inspected', 'Accepted'],
  },
  stockTransfer: {
    title: 'Stock Transfer', plural: 'Stock Transfers', type: 'stock',
    numberPrefix: 'STR', statusOptions: ['Draft', 'In Transit', 'Completed'],
  },
  stockAdjustment: {
    title: 'Stock Adjustment', plural: 'Stock Adjustments', type: 'stock',
    numberPrefix: 'ADJ', statusOptions: ['Draft', 'Approved'],
  },
  paymentIn: {
    title: 'Payment In', plural: 'Payments In', type: 'payment',
    numberPrefix: 'RCPT', partyLabel: 'Customer', partyType: 'customer', statusOptions: ['Received', 'Pending', 'Bounced'],
  },
  paymentOut: {
    title: 'Payment Out', plural: 'Payments Out', type: 'payment',
    numberPrefix: 'PAY', partyLabel: 'Supplier', partyType: 'supplier', statusOptions: ['Paid', 'Pending', 'Cancelled'],
  },
  expenses: {
    title: 'Expenses', plural: 'Expenses', type: 'payment',
    numberPrefix: 'EXP', partyLabel: 'Paid To', partyType: 'text', statusOptions: ['Paid', 'Pending', 'Reimbursed'],
  },
  returns: {
    title: 'Returns', plural: 'Returns', type: 'document',
    numberPrefix: 'RTN', partyLabel: 'Party', partyType: 'customer', statusOptions: ['Draft', 'Approved', 'Refunded'],
  },
};
