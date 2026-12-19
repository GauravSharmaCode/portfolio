export interface DeliveryAttempt {
    attempt: number;
    eventId: string;
    orderId: string;
    amount: number;
    acknowledged: boolean;
}

export interface Invoice {
    id: string;
    source: string;
    eventId: string;
    orderId: string;
    amount: number;
}

export const SOURCE = "orders";

export const deliveries: DeliveryAttempt[] = [
    {
        attempt: 1,
        eventId: "evt_1001",
        orderId: "order_42",
        amount: 8600,
        acknowledged: false,
    },
    {
        attempt: 2,
        eventId: "evt_1001",
        orderId: "order_42",
        amount: 8600,
        acknowledged: true,
    },
    {
        attempt: 3,
        eventId: "evt_1002",
        orderId: "order_43",
        amount: 2400,
        acknowledged: true,
    },
];
