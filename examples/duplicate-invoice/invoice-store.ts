import { Invoice, SOURCE } from "./events";

export interface DeliveryResult {
    created: boolean;
    invoice: Invoice;
}

export class InvoiceStore {
    private readonly invoices: Invoice[] = [];
    private nextId = 1;

    create(eventId: string, orderId: string, amount: number): DeliveryResult {
        const existing = this.invoices.find(
            (invoice) => invoice.source === SOURCE && invoice.eventId === eventId,
        );

        if (existing) {
            return { created: false, invoice: existing };
        }

        const invoice: Invoice = {
            id: `inv_${this.nextId++}`,
            source: SOURCE,
            eventId,
            orderId,
            amount,
        };
        this.invoices.push(invoice);
        return { created: true, invoice };
    }

    list(): Invoice[] {
        return [...this.invoices];
    }
}

export class UnsafeInvoiceStore {
    private readonly invoices: Invoice[] = [];
    private nextId = 1;

    create(eventId: string, orderId: string, amount: number): DeliveryResult {
        const invoice: Invoice = {
            id: `inv_${this.nextId++}`,
            source: SOURCE,
            eventId,
            orderId,
            amount,
        };
        this.invoices.push(invoice);
        return { created: true, invoice };
    }

    list(): Invoice[] {
        return [...this.invoices];
    }
}
