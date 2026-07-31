const status = { name: 'status', label: 'Status', type: 'select', required: true, options: ['Active', 'Inactive'], default: 'Active' };

export const extraConfigs = {
  leads: {
    title: 'Lead', plural: 'Leads',
    fields: [
      { name: 'name', label: 'Lead Name', type: 'text', required: true },
      { name: 'company', label: 'Company', type: 'text' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'phone', label: 'Phone', type: 'text', validate: 'phone' },
      { name: 'source', label: 'Source', type: 'select', options: ['Website', 'Referral', 'Cold Call', 'Social Media', 'Event'] },
      { name: 'stage', label: 'Stage', type: 'select', options: ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost'], default: 'New' },
    ],
    columns: [
      { key: 'name', label: 'Lead', sortable: true, avatar: true },
      { key: 'company', label: 'Company' },
      { key: 'source', label: 'Source' },
      { key: 'stage', label: 'Stage', type: 'status' },
    ],
  },
  contacts: {
    title: 'Contact', plural: 'Contacts',
    fields: [
      { name: 'name', label: 'Contact Name', type: 'text', required: true },
      { name: 'company', label: 'Company', type: 'text' },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'phone', label: 'Phone', type: 'text', validate: 'phone' },
      { name: 'designation', label: 'Designation', type: 'text' },
      status,
    ],
    columns: [
      { key: 'name', label: 'Contact', sortable: true, avatar: true },
      { key: 'company', label: 'Company' },
      { key: 'phone', label: 'Phone' },
      { key: 'status', label: 'Status', type: 'status' },
    ],
  },
  followUps: {
    title: 'Follow Up', plural: 'Follow Ups',
    fields: [
      { name: 'subject', label: 'Subject', type: 'text', required: true },
      { name: 'relatedTo', label: 'Related To', type: 'text' },
      { name: 'dueDate', label: 'Due Date', type: 'date', required: true },
      { name: 'assignedTo', label: 'Assigned To', type: 'text' },
      { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Completed', 'Overdue'], default: 'Pending' },
      { name: 'notes', label: 'Notes', type: 'textarea', colSpan: 2 },
    ],
    columns: [
      { key: 'subject', label: 'Subject', sortable: true },
      { key: 'relatedTo', label: 'Related To' },
      { key: 'dueDate', label: 'Due Date', type: 'date', sortable: true },
      { key: 'assignedTo', label: 'Assigned To' },
      { key: 'status', label: 'Status', type: 'status' },
    ],
  },
  attendance: {
    title: 'Attendance Record', plural: 'Attendance',
    fields: [
      { name: 'employee', label: 'Employee', type: 'text', required: true },
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'checkIn', label: 'Check In', type: 'text', placeholder: '09:15 AM' },
      { name: 'checkOut', label: 'Check Out', type: 'text', placeholder: '06:30 PM' },
      { name: 'status', label: 'Status', type: 'select', options: ['Present', 'Absent', 'Half Day', 'On Leave'], default: 'Present' },
    ],
    columns: [
      { key: 'employee', label: 'Employee', sortable: true, avatar: true },
      { key: 'date', label: 'Date', type: 'date', sortable: true },
      { key: 'checkIn', label: 'Check In' },
      { key: 'checkOut', label: 'Check Out' },
      { key: 'status', label: 'Status', type: 'status' },
    ],
  },
  leave: {
    title: 'Leave Request', plural: 'Leave Requests',
    fields: [
      { name: 'employee', label: 'Employee', type: 'text', required: true },
      { name: 'type', label: 'Leave Type', type: 'select', options: ['Casual', 'Sick', 'Earned', 'Unpaid'], required: true },
      { name: 'fromDate', label: 'From Date', type: 'date', required: true },
      { name: 'toDate', label: 'To Date', type: 'date', required: true },
      { name: 'reason', label: 'Reason', type: 'textarea', colSpan: 2 },
      { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
    ],
    columns: [
      { key: 'employee', label: 'Employee', sortable: true, avatar: true },
      { key: 'type', label: 'Type' },
      { key: 'fromDate', label: 'From', type: 'date' },
      { key: 'toDate', label: 'To', type: 'date' },
      { key: 'status', label: 'Status', type: 'status' },
    ],
  },
  payroll: {
    title: 'Payroll Record', plural: 'Payroll',
    fields: [
      { name: 'employee', label: 'Employee', type: 'text', required: true },
      { name: 'month', label: 'Month', type: 'text', placeholder: 'July 2026', required: true },
      { name: 'basic', label: 'Basic Salary (₹)', type: 'number', required: true },
      { name: 'deductions', label: 'Deductions (₹)', type: 'number', default: 0 },
      { name: 'netPay', label: 'Net Pay (₹)', type: 'number', required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Processed', 'Paid'], default: 'Pending' },
    ],
    columns: [
      { key: 'employee', label: 'Employee', sortable: true, avatar: true },
      { key: 'month', label: 'Month' },
      { key: 'netPay', label: 'Net Pay', type: 'currency', sortable: true },
      { key: 'status', label: 'Status', type: 'status' },
    ],
  },
};
