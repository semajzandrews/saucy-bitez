import type { Metadata } from "next";
import OrderApp from "@/components/OrderApp";

export const metadata: Metadata = {
  title: "Order Pickup · Saucy Bitez",
  description:
    "Browse the Saucy Bitez menu and order pickup direct from the kitchen. Demo preview of direct online ordering.",
};

export default function OrderPage() {
  return <OrderApp />;
}
