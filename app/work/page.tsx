import { PageHeader } from "@/components/layout/PageHeader";
import { WorkGrid } from "@/components/studio/Showcase";
import { ContactCta } from "@/components/studio/Sections";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Work",
  description:
    "Websites, software and products designed and built by AJ Toolbox, including Stealth Performance Co, the Chembridge LMS and the Chembridge website.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHeader
        title="Selected projects."
        intro="Client websites and software, plus the products we build in-house. Each one is live, or being built right now."
      />
      <div className="container-x mt-20">
        <WorkGrid />
      </div>
      <ContactCta title="Have a project in mind? Let's talk." intro="Pick a time for a free consultation and it lands straight in our calendar. Prefer to write? Message us and you'll hear back within one working day." />
    </>
  );
}
