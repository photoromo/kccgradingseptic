import type { StructureResolver } from 'sanity/structure';
import { InvoiceView } from './InvoiceView';

export const structure: StructureResolver = (S) =>
  S.list().title('KCC').items([
    S.documentTypeListItem('project').title('Projects'),
    S.documentTypeListItem('review').title('Reviews'),
    S.documentTypeListItem('invoice').title('Invoices'),
    S.documentTypeListItem('serviceGroup').title('Services'),
    S.documentTypeListItem('county').title('Counties'),
    S.listItem().title('Site settings').id('siteSettings').child(S.document().schemaType('siteSettings').documentId('siteSettings')),
  ]);

export const defaultDocumentNode = (S: any, { schemaType }: { schemaType: string }) =>
  schemaType === 'invoice' ? S.document().views([S.view.form().title('Details'), S.view.component(InvoiceView).title('Invoice')]) : S.document().views([S.view.form()]);
