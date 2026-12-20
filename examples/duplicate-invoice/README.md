# Duplicate invoice demonstration

This is an independent example using fictional orders. It is not a client incident and does not make a claim about an external billing provider.

## What it demonstrates

1. The same event, `evt_1001`, is delivered twice because its first acknowledgement is delayed.
2. The unsafe handler creates one local invoice for every delivery attempt.
3. The corrected handler uses the event ID as the invoice identity. A repeated event with the same order and amount returns the existing invoice.
4. A repeated event ID with a different order or amount is reported as a conflict and does not create another invoice.
5. A later event with a different ID, `evt_1002`, still creates its own invoice.

## Run the check

From the portfolio repository:

```bash
npm run check:example
```

The expected measured result is 3 delivery attempts, 3 invoices before the change, 2 distinct events, and 2 invoices after the change.
