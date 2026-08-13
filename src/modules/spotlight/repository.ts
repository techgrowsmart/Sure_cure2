import type { SpotlightCampaign, SpotlightEvent, SpotlightPayment } from "./domain";

export interface SpotlightRepository {
  transaction<T>(work: (repository: SpotlightRepository) => Promise<T>): Promise<T>;
  listCampaigns(ownerUserId?: string): Promise<SpotlightCampaign[]>;
  getCampaign(id: string): Promise<SpotlightCampaign | undefined>;
  saveCampaign(campaign: SpotlightCampaign): Promise<void>;
  getPaymentByOrderId(orderId: string): Promise<SpotlightPayment | undefined>;
  getPaymentByProviderId(paymentId: string): Promise<SpotlightPayment | undefined>;
  listPayments(ownerUserId: string): Promise<SpotlightPayment[]>;
  savePayment(payment: SpotlightPayment): Promise<void>;
  recordEvent(event: SpotlightEvent): Promise<boolean>;
  hasProcessedWebhook(eventId: string): Promise<boolean>;
  markWebhookProcessed(eventId: string): Promise<void>;
}

class MockSpotlightRepository implements SpotlightRepository {
  async transaction<T>(work: (repository: SpotlightRepository) => Promise<T>): Promise<T> {
    return work(this);
  }

  async listCampaigns(ownerUserId?: string): Promise<SpotlightCampaign[]> {
    return [];
  }

  async getCampaign(id: string): Promise<SpotlightCampaign | undefined> {
    return undefined;
  }

  async saveCampaign(campaign: SpotlightCampaign): Promise<void> {
    // Mock implementation - no-op
  }

  async getPaymentByOrderId(orderId: string): Promise<SpotlightPayment | undefined> {
    return undefined;
  }

  async getPaymentByProviderId(paymentId: string): Promise<SpotlightPayment | undefined> {
    return undefined;
  }

  async listPayments(ownerUserId: string): Promise<SpotlightPayment[]> {
    return [];
  }

  async savePayment(payment: SpotlightPayment): Promise<void> {
    // Mock implementation - no-op
  }

  async recordEvent(event: SpotlightEvent): Promise<boolean> {
    return true;
  }

  async hasProcessedWebhook(eventId: string): Promise<boolean> {
    return false;
  }

  async markWebhookProcessed(eventId: string): Promise<void> {
    // Mock implementation - no-op
  }
}

export const spotlightRepository: SpotlightRepository = new MockSpotlightRepository();
