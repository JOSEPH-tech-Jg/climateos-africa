import { serve } from "@climateos/server-kit";
import { NotificationService } from "./notification.service";
const notifications = new NotificationService();
serve("notification-service", Number(process.env.PORT ?? 8006), {
  "POST /notify": ({ body }) => notifications.dispatch(body as never),
  "GET /notify": () => notifications.history(),
});
