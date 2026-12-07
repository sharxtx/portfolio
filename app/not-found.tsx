import Link from "next/link";
import { accentText, muted, Page, rise, SiteHeader } from "@/components/site/ui";

export default function NotFound() {
  return (
    <Page>
      <SiteHeader />
      <div {...rise(1)}>
        <p className="mt-16">This page doesn&apos;t exist.</p>
        <p className={muted}>
          <Link href="/" className={accentText}>Back home →</Link>
        </p>
      </div>
    </Page>
  );
}
