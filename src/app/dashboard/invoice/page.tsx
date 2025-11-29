import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { InvoiceListView } from 'src/sections/invoice/view';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `Receipts list | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <InvoiceListView />;
}
