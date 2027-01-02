import { Suspense } from "react";
import { PreviewClient } from "@/components/preview/PreviewClient";

interface PreviewPageProps {
  readonly params: Promise<{ projectId: string }>;
}

async function PreviewRouteContent({ params }: PreviewPageProps) {
  const { projectId } = await params;
  return <PreviewClient projectId={projectId} />;
}

const PreviewPage = ({ params }: PreviewPageProps) => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-stone-50 text-sm text-stone-500">
          Loading preview…
        </div>
      }
    >
      <PreviewRouteContent params={params} />
    </Suspense>
  );
};

export default PreviewPage;
