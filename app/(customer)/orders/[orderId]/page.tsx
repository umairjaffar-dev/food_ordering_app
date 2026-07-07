import { OrderTrackingView } from "@/components/customer/OrderTrackingView";

export default async function OrderTrackingPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;

  return <OrderTrackingView orderId={orderId} />;
}
