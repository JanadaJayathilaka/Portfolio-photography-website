import { AlertCircle, ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui";

interface PreviewErrorStateProps {
  readonly message: string;
}

export const PreviewErrorState = ({ message }: PreviewErrorStateProps) => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 p-6 text-center">
      <div className="max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-700">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h1 className="mt-4 font-sans text-2xl font-semibold tracking-tight text-stone-900">
          Preview Unavailable
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-stone-600">{message}</p>
        <div className="mt-6 flex justify-center gap-3">
          <ButtonLink
            href="/templates"
            variant="primary"
            size="md"
            radius="lg"
            className="gap-2 px-5 py-2.5"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Browse Templates
          </ButtonLink>
        </div>
      </div>
    </div>
  );
};
