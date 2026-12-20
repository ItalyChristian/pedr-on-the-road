import { SubscriptionStepper } from "@/src/features/subscription/components/SubscriptionStepper";
import { Footer } from "@/src/layout/components/Footer";
import { Header } from "@/src/layout/components/Header";

export default function EventSubscriptionPage() {
  return (
    <>
      <Header isMain={false} />
      <main>
        <SubscriptionStepper />
      </main>
      <Footer />
    </>
  );
}
