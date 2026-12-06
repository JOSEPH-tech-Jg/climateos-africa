import { Injectable, Logger } from "@nestjs/common";
import { normalizePhone } from "../../common/utils/phone";

export interface StkPushInput {
  phone: string;
  amount: number;
  accountReference?: string;
  description?: string;
}

@Injectable()
export class MpesaService {
  private readonly logger = new Logger(MpesaService.name);

  get configured(): boolean {
    return Boolean(
      process.env.MPESA_CONSUMER_KEY &&
        process.env.MPESA_CONSUMER_SECRET &&
        process.env.MPESA_SHORTCODE &&
        process.env.MPESA_PASSKEY,
    );
  }

  private get baseUrl(): string {
    return process.env.MPESA_ENV === "production"
      ? "https://api.safaricom.co.ke"
      : "https://sandbox.safaricom.co.ke";
  }

  async stkPush(input: StkPushInput): Promise<{
    configured: boolean;
    status: "simulated" | "pending" | "failed";
    checkoutRequestId?: string;
    message: string;
  }> {
    if (!this.configured) {
      this.logger.log(
        `[mpesa:simulated] ${input.phone} KES ${input.amount} ${
          input.accountReference ?? ""
        }`,
      );
      return {
        configured: false,
        status: "simulated",
        message:
          "M-Pesa is not configured in this environment. No money was moved.",
      };
    }

    try {
      const token = await this.accessToken();
      const timestamp = this.timestamp();
      const password = Buffer.from(
        `${process.env.MPESA_SHORTCODE}${process.env.MPESA_PASSKEY}${timestamp}`,
      ).toString("base64");
      const response = await fetch(
        `${this.baseUrl}/mpesa/stkpush/v1/processrequest`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            BusinessShortCode: process.env.MPESA_SHORTCODE,
            Password: password,
            Timestamp: timestamp,
            TransactionType: "CustomerPayBillOnline",
            Amount: Math.max(1, Math.round(input.amount)),
            PartyA: normalizePhone(input.phone).replace("+", ""),
            PartyB: process.env.MPESA_SHORTCODE,
            PhoneNumber: normalizePhone(input.phone).replace("+", ""),
            CallBackURL:
              process.env.MPESA_CALLBACK_URL ??
              "https://api.climateos.africa/api/integrations/mpesa/callback",
            AccountReference: input.accountReference ?? "ClimateOS",
            TransactionDesc: input.description ?? "ClimateOS payment",
          }),
        },
      );
      if (!response.ok)
        throw new Error(`M-Pesa returned ${response.status}`);
      const data = (await response.json()) as any;
      if (data.ResponseCode !== "0") throw new Error(data.ResponseDescription);
      return {
        configured: true,
        status: "pending",
        checkoutRequestId: data.CheckoutRequestID,
        message: "Approve the payment prompt on your phone.",
      };
    } catch (error) {
      this.logger.error("M-Pesa STK push failed", error as Error);
      return {
        configured: true,
        status: "failed",
        message: (error as Error).message,
      };
    }
  }

  private async accessToken(): Promise<string> {
    const credentials = Buffer.from(
      `${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`,
    ).toString("base64");
    const response = await fetch(
      `${this.baseUrl}/oauth/v1/generate?grant_type=client_credentials`,
      { headers: { Authorization: `Basic ${credentials}` } },
    );
    if (!response.ok) throw new Error(`M-Pesa auth returned ${response.status}`);
    const data = (await response.json()) as any;
    return data.access_token;
  }

  private timestamp(): string {
    const now = new Date();
    const pad = (value: number) => String(value).padStart(2, "0");
    return `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(
      now.getDate(),
    )}${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
  }
}
