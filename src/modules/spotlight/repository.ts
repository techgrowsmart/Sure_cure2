import { Prisma, SpotlightEventType } from "@/generated/prisma/client";
import { prisma } from "@/lib/db/prisma";
import type { SpotlightCampaign, SpotlightEvent, SpotlightGeoTarget, SpotlightPayment } from "./domain";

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

type DatabaseClient = typeof prisma | Prisma.TransactionClient;
type CampaignRow = Awaited<ReturnType<typeof prisma.spotlightCampaign.findFirst>>;
type PaymentRow = Awaited<ReturnType<typeof prisma.spotlightPayment.findFirst>>;

function geoTarget(row: NonNullable<CampaignRow>): SpotlightGeoTarget {
  return {
    type: row.geoLevel,
    countryCode: "IN",
    stateCode: row.geoLevel === "STATE" ? row.geoCode : "IN-WB",
    districtId: row.geoLevel === "DISTRICT" ? row.geoCode : undefined,
    cityId: row.geoLevel === "CITY" ? row.geoCode : undefined,
    displayName: row.geoName,
  };
}

function campaignView(row: NonNullable<CampaignRow>): SpotlightCampaign {
  return {
    id: row.id,
    ownerUserId: row.ownerUserId,
    promoterEntityType: row.promoterEntityType as SpotlightCampaign["promoterEntityType"],
    promoterEntityId: row.promoterEntityId,
    planId: row.planId,
    status: row.status,
    placementScopes: row.placementScopes as SpotlightCampaign["placementScopes"],
    geoTarget: geoTarget(row),
    startsAt: row.startsAt?.toISOString(),
    endsAt: row.endsAt?.toISOString(),
    paymentStatus: row.seededPaidState && row.dataOrigin === "SEED" ? "PAID" : row.paymentStatus,
    amountPaise: row.amountPaise ?? undefined,
    currency: "INR",
    impressions: row.impressions,
    clicks: row.clicks,
    profileVisits: row.profileVisits,
    dataOrigin: row.dataOrigin === "SEED" ? "demo" : "platform",
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

function paymentView(row: NonNullable<PaymentRow>): SpotlightPayment {
  return {
    id: row.id,
    campaignId: row.campaignId,
    ownerUserId: row.ownerUserId,
    provider: "RAZORPAY",
    amountPaise: row.amountPaise,
    currency: "INR",
    status: row.status,
    razorpayOrderId: row.razorpayOrderId,
    razorpayPaymentId: row.razorpayPaymentId ?? undefined,
    receipt: row.receipt,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

class PrismaSpotlightRepository implements SpotlightRepository {
  constructor(private readonly db: DatabaseClient = prisma) {}

  transaction<T>(work: (repository: SpotlightRepository) => Promise<T>): Promise<T> {
    if (this.db !== prisma) return work(this);
    return prisma.$transaction((tx) => work(new PrismaSpotlightRepository(tx)));
  }

  async listCampaigns(ownerUserId?: string) {
    return (await this.db.spotlightCampaign.findMany({
      where: ownerUserId ? { ownerUserId } : undefined,
      orderBy: { createdAt: "desc" },
    })).map(campaignView);
  }

  async getCampaign(id: string) {
    const row = await this.db.spotlightCampaign.findUnique({ where: { id } });
    return row ? campaignView(row) : undefined;
  }

  async saveCampaign(campaign: SpotlightCampaign) {
    if (!campaign.planId || !campaign.geoTarget) throw new Error("INVALID_CAMPAIGN");
    const geoCode = campaign.geoTarget.type === "CITY" ? campaign.geoTarget.cityId : campaign.geoTarget.type === "DISTRICT" ? campaign.geoTarget.districtId : campaign.geoTarget.stateCode;
    if (!geoCode) throw new Error("INVALID_GEO_TARGET");
    const data = {
      ownerUserId: campaign.ownerUserId,
      promoterEntityType: campaign.promoterEntityType === "HEALTHCARE_VENDOR" ? "ALLIED_HEALTH" as const : campaign.promoterEntityType,
      promoterEntityId: campaign.promoterEntityId,
      planId: campaign.planId,
      status: campaign.status,
      geoLevel: campaign.geoTarget.type,
      geoCode,
      geoName: campaign.geoTarget.displayName,
      placementScopes: campaign.placementScopes,
      startsAt: campaign.startsAt ? new Date(campaign.startsAt) : null,
      endsAt: campaign.endsAt ? new Date(campaign.endsAt) : null,
      seededPaidState: campaign.dataOrigin === "demo" && campaign.paymentStatus === "PAID",
      paymentStatus: campaign.paymentStatus,
      amountPaise: campaign.amountPaise ?? null,
      currency: campaign.currency,
      impressions: campaign.impressions,
      clicks: campaign.clicks,
      profileVisits: campaign.profileVisits,
      dataOrigin: campaign.dataOrigin === "demo" ? "SEED" as const : "PLATFORM" as const,
    };
    await this.db.spotlightCampaign.upsert({ where: { id: campaign.id }, create: { id: campaign.id, ...data }, update: data });
  }

  async getPaymentByOrderId(orderId: string) {
    const row = await this.db.spotlightPayment.findUnique({ where: { razorpayOrderId: orderId } });
    return row ? paymentView(row) : undefined;
  }

  async getPaymentByProviderId(paymentId: string) {
    const row = await this.db.spotlightPayment.findUnique({ where: { razorpayPaymentId: paymentId } });
    return row ? paymentView(row) : undefined;
  }

  async listPayments(ownerUserId: string) {
    return (await this.db.spotlightPayment.findMany({ where: { ownerUserId }, orderBy: { createdAt: "desc" } })).map(paymentView);
  }

  async savePayment(payment: SpotlightPayment) {
    await this.db.spotlightPayment.upsert({
      where: { id: payment.id },
      create: { ...payment, razorpayPaymentId: payment.razorpayPaymentId ?? null, createdAt: new Date(payment.createdAt), updatedAt: new Date(payment.updatedAt) },
      update: { status: payment.status, razorpayPaymentId: payment.razorpayPaymentId ?? null, updatedAt: new Date(payment.updatedAt) },
    });
  }

  async recordEvent(event: SpotlightEvent) {
    try {
      await this.db.spotlightEvent.create({ data: { ...event, type: event.type as SpotlightEventType, broadGeo: event.broadGeo as Prisma.InputJsonValue, occurredAt: new Date(event.occurredAt) } });
      await this.db.spotlightCampaign.update({
        where: { id: event.campaignId },
        data: event.type === "IMPRESSION" ? { impressions: { increment: 1 } } : event.type === "CLICK" ? { clicks: { increment: 1 } } : { profileVisits: { increment: 1 } },
      });
      return true;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") return false;
      throw error;
    }
  }

  async hasProcessedWebhook(eventId: string) {
    return Boolean(await this.db.spotlightWebhookEvent.findUnique({ where: { id: eventId } }));
  }

  async markWebhookProcessed(eventId: string) {
    await this.db.spotlightWebhookEvent.upsert({ where: { id: eventId }, create: { id: eventId }, update: {} });
  }
}

export const spotlightRepository: SpotlightRepository = new PrismaSpotlightRepository();
