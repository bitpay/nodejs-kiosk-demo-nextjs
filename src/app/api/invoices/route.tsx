import { invoiceService } from '@/services/invoice';
import logger from '@/utils/logger';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const page = parseInt(req.nextUrl.searchParams.get('page') as string) || 1;
  const limit = parseInt(req.nextUrl.searchParams.get('limit') as string) || 10;

  try {
    const { invoices, count, next, prev } = await invoiceService.getInvoices(
      page,
      limit
    );

    return NextResponse.json({
      data: invoices,
      total: count,
      next,
      prev,
    });
  } catch (e) {
    logger.error({
      code: 'INVOICE_LIST_FAIL',
      message: 'Failed to get invoices',
      context: {
        errorMessage: e instanceof Error ? e.message : 'Unknown error.',
        stackTrace: e instanceof Error ? e.stack : undefined,
      },
    });

    return NextResponse.json({ error: 'Failed to get invoices' }, { status: 500 });
  }
}
