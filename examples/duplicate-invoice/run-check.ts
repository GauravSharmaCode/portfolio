import { deliveries } from "./events";
import { InvoiceStore, UnsafeInvoiceStore } from "./invoice-store";

function replay(store: InvoiceStore | UnsafeInvoiceStore): number {
    for (const delivery of deliveries) {
        store.create(delivery.eventId, delivery.orderId, delivery.amount);
    }
    return store.list().length;
}

const before = replay(new UnsafeInvoiceStore());
const after = replay(new InvoiceStore());
const distinctEvents = new Set(deliveries.map((delivery) => delivery.eventId)).size;

if (before !== deliveries.length || after !== distinctEvents) {
    throw new Error(
        `Expected ${deliveries.length} before and ${distinctEvents} after; got ${before} and ${after}.`,
    );
}

console.log(
    JSON.stringify(
        {
            deliveries: deliveries.length,
            distinctEvents,
            invoicesBefore: before,
            invoicesAfter: after,
            scope: "local invoice creation only",
        },
        null,
        2,
    ),
);
