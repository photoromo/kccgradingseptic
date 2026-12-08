import type { StructureResolver } from 'sanity/structure';
import { InvoiceView } from './InvoiceView';

// Menu order Adam sees: Projects, Reviews, Leads, Services, Counties, Site settings (+ Photo inbox).
export const structure: StructureResolver = (S) =>
  S.list().title('KCC').items([
    S.documentTypeListItem('project').title('Projects'),
    S.documentTypeListItem('review').title('Reviews'),
    S.documentTypeListItem('lead').title('Leads'),
    S.documentTypeListItem('invoice').title('Invoices'),
    S.documentTypeListItem('serviceGroup').title('Services'),
    S.documentTypeListItem('county').title('Counties'),
    S.listItem().title('Site settings').id('siteSettings').child(S.document().schemaType('siteSettings').documentId('siteSettings')),
    S.divider(),
    S.documentTypeListItem('inboxPhoto').title('Photo inbox'),
  ]);

export const defaultDocumentNode = (S: any, { schemaType }: { schemaType: string }) =>
  schemaType === 'invoice' ? S.document().views([S.view.form().title('Details'), S.view.component(InvoiceView).title('Invoice')]) : S.document().views([S.view.form()]);
