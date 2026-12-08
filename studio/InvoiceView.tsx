import { useRef, useState } from 'react';
import { Button, Card, Flex, Stack, Text, TextArea, TextInput, Box } from '@sanity/ui';
import { useClient } from 'sanity';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { money, invoiceNo, totals } from './schemas/invoice';

const PAGE_W = 816; // letter width at 96dpi

const fmtDate = (d?: string) => (d ? new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '');
const th = { textAlign: 'left' as const, padding: '8px 10px', fontSize: 12, letterSpacing: 1, textTransform: 'uppercase' as const, background: '#111', color: '#f5b800' };

function Paper({ d, node }: { d: any; node: React.RefObject<HTMLDivElement | null> }) {
  const t = totals(d);
  return (
    <div ref={node} style={{ width: PAGE_W, background: '#fff', color: '#111', padding: 48, fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 14, lineHeight: 1.45, boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24 }}>
        <div>
          <img src="/static/logo.png" alt="KCC Grading and Septic" style={{ height: 90 }} />
          <div style={{ marginTop: 8 }}>KCC Grading and Septic LLC<br />706-391-5814<br />KCCgradingseptic@gmail.com</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 2 }}>INVOICE</div>
          <div style={{ marginTop: 6 }}><b>{invoiceNo(d.number)}</b></div>
          <div>Date: {fmtDate(d.issueDate)}</div>
          {d.dueDate && <div>Due: {fmtDate(d.dueDate)}</div>}
          {d.status === 'Paid' && <div style={{ marginTop: 8, color: '#1a7f37', fontWeight: 700, fontSize: 18 }}>PAID</div>}
          {d.status === 'Void' && <div style={{ marginTop: 8, color: '#b00020', fontWeight: 700, fontSize: 18 }}>VOID</div>}
        </div>
      </div>
      <div style={{ marginTop: 28, display: 'flex', gap: 40 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, letterSpacing: 1, color: '#666', textTransform: 'uppercase' }}>Bill to</div>
          <div style={{ fontWeight: 700 }}>{d.customerName}</div>
          {d.customerAddress && <div style={{ whiteSpace: 'pre-line' }}>{d.customerAddress}</div>}
          {d.customerPhone && <div>{d.customerPhone}</div>}
          {d.customerEmail && <div>{d.customerEmail}</div>}
        </div>
        {d.jobLocation && <div style={{ flex: 1 }}><div style={{ fontSize: 12, letterSpacing: 1, color: '#666', textTransform: 'uppercase' }}>Job location</div><div>{d.jobLocation}</div></div>}
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 28 }}>
        <thead><tr><th style={th}>Description</th><th style={{ ...th, textAlign: 'right', width: 60 }}>Qty</th><th style={{ ...th, textAlign: 'right', width: 110 }}>Price</th><th style={{ ...th, textAlign: 'right', width: 120 }}>Amount</th></tr></thead>
        <tbody>
          {(d.items ?? []).map((i: any, k: number) => (
            <tr key={k} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px' }}>{i.description}</td>
              <td style={{ padding: '10px', textAlign: 'right' }}>{i.qty ?? 0}</td>
              <td style={{ padding: '10px', textAlign: 'right' }}>{money(i.rate ?? 0)}</td>
              <td style={{ padding: '10px', textAlign: 'right' }}>{money((i.qty ?? 0) * (i.rate ?? 0))}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginLeft: 'auto', width: 300, marginTop: 16 }}>
        {[['Subtotal', t.subtotal], ...(t.discount ? [['Discount', -t.discount]] : []), ...(d.taxRate ? [[`Sales tax (${d.taxRate}%)`, t.tax]] : []), ['Total', t.total], ...(t.paid ? [['Paid', -t.paid]] : [])].map(([l, v]: any) => (
          <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 10px' }}><span>{l}</span><span>{v < 0 ? '-' : ''}{money(Math.abs(v))}</span></div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', marginTop: 6, background: '#111', color: '#f5b800', fontWeight: 700, fontSize: 18 }}><span>Amount due</span><span>{money(t.due)}</span></div>
      </div>
      {d.notes && <div style={{ marginTop: 28 }}><div style={{ fontSize: 12, letterSpacing: 1, color: '#666', textTransform: 'uppercase' }}>Notes</div><div style={{ whiteSpace: 'pre-line' }}>{d.notes}</div></div>}
      {d.paymentInstructions && <div style={{ marginTop: 20 }}><div style={{ fontSize: 12, letterSpacing: 1, color: '#666', textTransform: 'uppercase' }}>Payment</div><div style={{ whiteSpace: 'pre-line' }}>{d.paymentInstructions}</div></div>}
    </div>
  );
}

export function InvoiceView(props: any) {
  const d = props.document?.displayed ?? {};
  const client = useClient({ apiVersion: '2025-01-01' });
  const node = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState('');
  const [to, setTo] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const name = `${invoiceNo(d.number)}-${(d.customerName ?? 'customer').replace(/[^a-z0-9]+/gi, '-')}`;

  const png = async () => toPng(node.current!, { pixelRatio: 2, backgroundColor: '#fff', cacheBust: true });
  const pdfBlob = async () => {
    const dataUrl = await png();
    const h = node.current!.offsetHeight;
    const pdf = new jsPDF({ unit: 'pt', format: [612, Math.max(792, (612 * h) / PAGE_W)] });
    pdf.addImage(dataUrl, 'PNG', 0, 0, 612, (612 * h) / PAGE_W);
    return pdf.output('blob') as Blob;
  };
  const save = (blob: Blob, file: string) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
  const run = (label: string, fn: () => Promise<void>) => async () => { setBusy(label); setMsg(''); try { await fn(); } catch (e: any) { setMsg('Something went wrong: ' + (e?.message ?? e)); } setBusy(''); };

  const dlPdf = run('pdf', async () => save(await pdfBlob(), name + '.pdf'));
  const dlPng = run('png', async () => save(await (await fetch(await png())).blob(), name + '.png'));
  const email = run('email', async () => {
    const addr = (to ?? d.customerEmail ?? '').trim();
    if (!addr) throw new Error('Enter the customer email first.');
    const asset = await client.assets.upload('file', await pdfBlob(), { filename: name + '.pdf', contentType: 'application/pdf' });
    await client.patch(d._id).set({ pdf: { _type: 'file', asset: { _type: 'reference', _ref: asset._id } }, emailError: '', sendRequest: { _type: 'object', requestedAt: new Date().toISOString(), to: addr, message: note } }).commit();
    setMsg(`Sending to ${addr}. The "Last emailed" time on the Details tab updates when it goes out (about a minute).`);
  });

  if (!d._id) return <Box padding={4}><Text>Save the invoice first.</Text></Box>;
  return (
    <Box padding={4}>
      <Stack space={4}>
        <Card padding={3} radius={2} shadow={1}>
          <Stack space={3}>
            <Flex gap={2} wrap="wrap">
              <Button text="Download PDF" tone="primary" onClick={dlPdf} disabled={!!busy} loading={busy === 'pdf'} />
              <Button text="Download picture (PNG)" onClick={dlPng} disabled={!!busy} loading={busy === 'png'} />
            </Flex>
            <Text size={1} muted>Email the invoice as a PDF</Text>
            <TextInput placeholder="customer@email.com" value={to ?? d.customerEmail ?? ''} onChange={(e) => setTo(e.currentTarget.value)} />
            <TextArea rows={2} placeholder="Optional message to include in the email" value={note} onChange={(e) => setNote(e.currentTarget.value)} />
            <Flex><Button text="Email invoice" tone="positive" onClick={email} disabled={!!busy} loading={busy === 'email'} /></Flex>
            {msg && <Text size={1}>{msg}</Text>}
            {d.emailedAt && <Text size={1} muted>Last emailed {new Date(d.emailedAt).toLocaleString()}</Text>}
            {d.emailError && <Text size={1} style={{ color: '#b00020' }}>Last email failed: {d.emailError}</Text>}
          </Stack>
        </Card>
        <div style={{ overflowX: 'auto' }}><Paper d={d} node={node} /></div>
      </Stack>
    </Box>
  );
}
