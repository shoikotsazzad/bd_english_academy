import { privacy } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/site/LegalPage";

export const metadata = buildMetadata("privacy");

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" sections={privacy} />;
}
