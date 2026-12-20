import { Invoice, SOURCE } from "./events";

export interface DeliveryResult {
    created: boolean;
    conflict: boolean;
    invoice: Invoice;
}

function cloneInvoice(invoice: Invoice): Invoice {
    return { ...invoice };
}

export class InvoiceStore {
    private readonly invoices = new Map<string, Invoice>();
    private nextId = 1;

    create(eventId: string, orderId: string, amount: number): DeliveryResult {
        const existing = this.invoices.get(eventId);
        if (existing) {
            const conflict = existing.orderId !== orderId || existing.amount !== amount;
            return { created: false, conflict, invoice: cloneInvoice(existing) };
        }

        const invoice: Invoice = {
            id: `inv_${this.nextId++}`,
            source: SOURCE,
            eventId,
            orderId,
            amount,
        };
        this.invoices.set(eventId, invoice);
        return { created: true, conflict: false, invoice: cloneInvoice(invoice) };
    }

    list(): Invoice[] {
        return [...this.invoices.values()].map(cloneInvoice);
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
        return { created: true, conflict: false, invoice: cloneInvoice(invoice) };
    }

    list(): Invoice[] {
        return this.invoices.map(cloneInvoice);
    }
}
