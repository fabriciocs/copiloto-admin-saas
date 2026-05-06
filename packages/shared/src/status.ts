export const financeStatuses = ['open', 'partial', 'paid', 'overdue', 'cancelled'] as const;

export type FinanceStatus = (typeof financeStatuses)[number];
