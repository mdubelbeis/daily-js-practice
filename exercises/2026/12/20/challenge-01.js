// See README.md for challenge requirements.

export function findInvoice(invoices, invoiceId) {
  return invoices.find((invoice) => invoice.id === invoiceId) ?? null;
}
