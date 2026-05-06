import crypto from 'node:crypto';
export class MockPaymentGatewayAdapter {
    async createCharge(input) {
        const externalId = `mock_${crypto.randomUUID()}`;
        return {
            provider: 'mock',
            externalId,
            paymentUrl: `https://pay.example.test/${externalId}`,
            status: 'created',
            raw: {
                accountReceivableId: input.accountReceivableId
            }
        };
    }
    async normalizeWebhook(_headers, body) {
        const event = body;
        return {
            provider: 'mock',
            externalEventId: String(event.id),
            externalChargeId: String(event.chargeId),
            status: String(event.status),
            paidAmountCents: event.paidAmountCents,
            occurredAt: String(event.occurredAt ?? new Date().toISOString()),
            raw: event
        };
    }
}
