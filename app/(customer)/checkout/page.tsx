import { CheckoutForm } from "@/components/customer/CheckoutForm";
import { RequireBranch } from "@/components/customer/RequireBranch";

export default function CheckoutPage() {
  return (
    <RequireBranch>
      <CheckoutForm />
    </RequireBranch>
  );
}
