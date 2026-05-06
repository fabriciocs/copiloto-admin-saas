import crypto from 'node:crypto';
import type {
  CreateChargeInput,
  CreateChargeOutput,
  NormalizedPaymentEvent,
  PaymentGatewayPort
} from './PaymentGatewayPort.js';

export class MockPaymentGatewayAdapter implements PaymentGatewayPort {
  async createCharge(input: CreateChargeInput): Promise<CreateChargeOutput> {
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

  async normalizeWebhook(
    _headers: Record<string, string | string[] | undefined>,
    body: unknown
  ): Promise<NormalizedPaymentEvent> {
    const event = body as Record<string, unknown>;

    return {
      provider: 'mock',
      externalEventId: String(event.id),
      externalChargeId: String(event.chargeId),
      status: String(event.status) as NormalizedPaymentEvent['status'],
      paidAmountCents: event.paidAmountCents as number | undefined,
      occurredAt: String(event.occurredAt ?? new Date().toISOString()),
      raw: event
    };
  }
}
