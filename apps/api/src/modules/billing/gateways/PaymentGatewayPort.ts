export type CreateChargeInput = {
  companyId: string;
  accountReceivableId: string;
  clientName: string;
  clientEmail?: string;
  amountCents: number;
  dueDate: string;
  description: string;
};

export type CreateChargeOutput = {
  provider: 'mock' | 'asaas';
  externalId: string;
  paymentUrl: string;
  status: 'created' | 'pending' | 'failed';
  raw?: unknown;
};

export type NormalizedPaymentEvent = {
  provider: 'mock' | 'asaas';
  externalEventId: string;
  externalChargeId: string;
  status: 'pending' | 'paid' | 'overdue' | 'cancelled' | 'failed';
  paidAmountCents?: number;
  occurredAt: string;
  raw: unknown;
};

export interface PaymentGatewayPort {
  createCharge(input: CreateChargeInput): Promise<CreateChargeOutput>;
  normalizeWebhook(
    headers: Record<string, string | string[] | undefined>,
    body: unknown
  ): Promise<NormalizedPaymentEvent>;
}
