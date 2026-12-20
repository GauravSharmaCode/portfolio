import { deliveries } from "./events";
import { InvoiceStore, UnsafeInvoiceStore } from "./invoice-store";

function assert(condition: boolean, message: string) {
    if (!condition) {
        throw new Error(message);
    }
}

const unsafe = new UnsafeInvoiceStore();
for (const delivery of deliveries) {
    const result = unsafe.create(delivery.eventId, delivery.orderId, delivery.amount);
    assert(result.created && !result.conflict, "Unsafe store should create every delivery.");
}

const safe = new InvoiceStore();
const results = deliveries.map((delivery) => safe.create(delivery.eventId, delivery.orderId, delivery.amount));
assert(results[0].created && !results[0].conflict, "First evt_1001 should create an invoice.");
assert(!results[1].created && !results[1].conflict, "Repeated evt_1001 should return the existing invoice.");
assert(results[1].invoice.id === results[0].invoice.id, "Repeated evt_1001 should keep the same invoice id.");
assert(results[1].invoice.orderId === "order_42" && results[1].invoice.amount === 8600, "Repeated evt_1001 should keep the original payload.");
assert(results[2].created && results[2].invoice.eventId === "evt_1002", "evt_1002 should still create an invoice.");

const invoices = safe.list();
assert(unsafe.list().length === deliveries.length, "Unsafe store should keep one invoice per delivery.");
assert(invoices.length === 2, "Safe store should keep one invoice per event id.");
assert(invoices.map((invoice) => invoice.eventId).join(",") === "evt_1001,evt_1002", "Safe store should deduplicate by event id, not order id.");

const conflict = safe.create("evt_1001", "order_99", 1);
assert(!conflict.created && conflict.conflict, "A repeated event id with a different payload should conflict.");
assert(conflict.invoice.orderId === "order_42" && conflict.invoice.amount === 8600, "A conflict should return the stored invoice, not the new payload.");
assert(safe.list().length === 2, "A conflict should not create another invoice.");

const listed = safe.list();
listed[0].amount = 0;
assert(safe.list()[0].amount === 8600, "list() should not expose mutable invoice records.");

console.log(
    JSON.stringify(
        {
            deliveries: deliveries.length,
            distinctEvents: new Set(deliveries.map((delivery) => delivery.eventId)).size,
            invoicesBefore: unsafe.list().length,
            invoicesAfter: safe.list().length,
            conflictDetected: conflict.conflict,
            scope: "local invoice creation only",
        },
        null,
        2,
    ),
);
