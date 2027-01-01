import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";
import { sanityEnv } from "@/sanity/env";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!sanityEnv.hasConfig) {
    return (
      <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-16 text-foreground">
        <p className="font-mono text-sm text-accent">SANITY STUDIO SETUP</p>
        <h1 className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl">
          Connect your Sanity project
        </h1>
        <p className="mt-4 leading-7 text-muted">
          Add your project ID and dataset to <span className="font-mono text-foreground">.env.local</span>,
          then restart the development server. The values are available in your Sanity project settings.
        </p>
        <p className="mt-4 text-sm text-muted">
          Required: <span className="font-mono">NEXT_PUBLIC_SANITY_PROJECT_ID</span> and{" "}
          <span className="font-mono">NEXT_PUBLIC_SANITY_DATASET</span>.
        </p>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
