/**
 * @jest-environment node
 */

import { GET as getInvoices } from "@/app/api/invoices/route";
import { GET as getInvoice } from "@/app/api/invoices/[id]/route";
import { invoiceService } from "@/services/invoice";
import logger from "@/utils/logger";
import { NextRequest } from "next/server";
import { Logger } from "winston";

// JSON.stringify skips the message and the stack of an Error, but not its own extra fields.
const error = Object.assign(new Error("private message"), {
  meta: "private details",
});

describe("invoice routes with an error", () => {
  beforeEach(() => {
    jest.spyOn(logger, "error").mockReturnValue({} as unknown as Logger);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("Should not return the error details of the invoice list", async () => {
    jest.spyOn(invoiceService, "getInvoices").mockRejectedValue(error);

    const res = await getInvoices(
      new NextRequest("http://localhost/api/invoices")
    );

    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "Failed to get invoices" });
    expect(logger.error).toHaveBeenCalledTimes(1);
  });

  it("Should not return the error details of one invoice", async () => {
    jest.spyOn(invoiceService, "findInvoiceById").mockRejectedValue(error);

    const res = await getInvoice(
      new Request("http://localhost/api/invoices/1"),
      { params: Promise.resolve({ id: "1" }) }
    );

    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "Failed to get invoice" });
    expect(logger.error).toHaveBeenCalledTimes(1);
  });
});
