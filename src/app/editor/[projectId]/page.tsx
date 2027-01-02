import { Suspense } from "react";
import { EditorWorkspace } from "@/components/editor/EditorWorkspace";

interface EditorPageProps {
  readonly params: Promise<{ projectId: string }>;
}

async function EditorRouteContent({ params }: EditorPageProps) {
  const { projectId } = await params;
  return <EditorWorkspace projectId={projectId} />;
}

const EditorPage = ({ params }: EditorPageProps) => {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center bg-stone-50 text-sm text-stone-500">
          Opening visual editor…
        </div>
      }
    >
      <EditorRouteContent params={params} />
    </Suspense>
  );
};

export default EditorPage;
