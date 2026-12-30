import { invoiceService } from '@/services/invoice';
import logger from '@/utils/logger';
import { NextResponse } from 'next/server';

export async function GET(_req: Request, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = parseInt(params.id);

  try {
    const invoice = await invoiceService.findInvoiceById(id);
    return NextResponse.json({ data: invoice });
  } catch (e) {
    logger.error({
      code: 'INVOICE_GET_FAIL',
      message: 'Failed to get invoice',
      context: {
        id,
        errorMessage: e instanceof Error ? e.message : 'Unknown error.',
        stackTrace: e instanceof Error ? e.stack : undefined,
      },
    });

    return NextResponse.json({ error: 'Failed to get invoice' }, { status: 500 });
  }
}
