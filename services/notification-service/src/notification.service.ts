export interface Notice { channel: "sms" | "push" | "email"; to: string; body: string; }
export class NotificationService {
  private sent: Notice[] = [];
  dispatch(notice: Notice) { this.sent.push(notice); return { accepted: true, queued: this.sent.length }; }
  history() { return this.sent; }
}
