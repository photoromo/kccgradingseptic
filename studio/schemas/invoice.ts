import { defineType, defineField } from 'sanity';

export const money = (n: number) => '$' + (Number.isFinite(n) ? n : 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const invoiceNo = (n?: number) => 'INV-' + String(n ?? 0).padStart(4, '0');
export function totals(d: any) {
  const items = (d?.items ?? []) as { qty?: number; rate?: number }[];
  const subtotal = items.reduce((s, i) => s + (Number(i.qty) || 0) * (Number(i.rate) || 0), 0);
  const discount = Number(d?.discount) || 0;
  const taxable = Math.max(subtotal - discount, 0);
  const tax = taxable * ((Number(d?.taxRate) || 0) / 100);
  const total = taxable + tax;
  const paid = Number(d?.amountPaid) || 0;
  return { subtotal, discount, tax, total, paid, due: Math.max(total - paid, 0) };
}

// liveEdit: invoices save instantly and stay editable. There is no draft/publish step.
export default defineType({
  name: 'invoice', title: 'Invoice', type: 'document', liveEdit: true,
  fields: [
    defineField({
      name: 'number', title: 'Invoice number', type: 'number', validation: (r) => r.required().integer().min(1),
      initialValue: async (_p: any, ctx: any) => {
        const last = await ctx.getClient({ apiVersion: '2025-01-01' }).fetch('*[_type=="invoice"]|order(number desc)[0].number');
        return (last ?? 0) + 1;
      },
    }),
    defineField({ name: 'status', type: 'string', options: { list: ['Draft', 'Sent', 'Paid', 'Void'], layout: 'radio' }, initialValue: 'Draft' }),
    defineField({ name: 'issueDate', title: 'Invoice date', type: 'date', initialValue: () => new Date().toISOString().slice(0, 10) }),
    defineField({ name: 'dueDate', title: 'Due date', type: 'date' }),
    defineField({ name: 'customerName', title: 'Bill to: name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'customerEmail', title: 'Bill to: email', type: 'string' }),
    defineField({ name: 'customerPhone', title: 'Bill to: phone', type: 'string' }),
    defineField({ name: 'customerAddress', title: 'Bill to: mailing address', type: 'text', rows: 2 }),
    defineField({ name: 'jobLocation', title: 'Job location', type: 'string', description: 'Optional. Where the work was done.' }),
    defineField({
      name: 'items', title: 'Line items', type: 'array',
      of: [{
        type: 'object', name: 'lineItem',
        fields: [
          defineField({ name: 'description', type: 'string', validation: (r) => r.required() }),
          defineField({ name: 'qty', title: 'Quantity', type: 'number', initialValue: 1 }),
          defineField({ name: 'rate', title: 'Price each ($)', type: 'number' }),
        ],
        preview: {
          select: { t: 'description', q: 'qty', r: 'rate' },
          prepare: ({ t, q, r }: any) => ({ title: t, subtitle: `${q ?? 0} x ${money(r ?? 0)} = ${money((q ?? 0) * (r ?? 0))}` }),
        },
      }],
    }),
    defineField({ name: 'discount', title: 'Discount ($)', type: 'number' }),
    defineField({ name: 'taxRate', title: 'Sales tax (%)', type: 'number', description: 'Leave empty for no tax.' }),
    defineField({ name: 'amountPaid', title: 'Already paid / deposit ($)', type: 'number' }),
    defineField({ name: 'notes', title: 'Notes to customer', type: 'text', rows: 3 }),
    defineField({ name: 'paymentInstructions', type: 'text', rows: 3, initialValue: 'Make checks payable to KCC Grading and Septic LLC. Thank you for your business!' }),
    defineField({ name: 'emailedAt', title: 'Last emailed', type: 'datetime', readOnly: true }),
    defineField({ name: 'emailError', type: 'string', readOnly: true }),
    defineField({ name: 'pdf', type: 'file', hidden: true }),
    defineField({ name: 'sendRequest', type: 'object', hidden: true, fields: [defineField({ name: 'requestedAt', type: 'datetime' }), defineField({ name: 'to', type: 'string' }), defineField({ name: 'message', type: 'text' })] }),
  ],
  orderings: [{ title: 'Newest first', name: 'num', by: [{ field: 'number', direction: 'desc' }] }],
  preview: {
    select: { n: 'number', c: 'customerName', s: 'status', items: 'items', disc: 'discount', tax: 'taxRate' },
    prepare: ({ n, c, s, items, disc, tax }: any) => ({ title: `${invoiceNo(n)}  ${c ?? ''}`, subtitle: `${s ?? 'Draft'} · ${money(totals({ items, discount: disc, taxRate: tax }).total)}` }),
  },
});
