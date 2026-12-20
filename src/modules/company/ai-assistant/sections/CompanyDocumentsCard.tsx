import { FileText, Trash2 } from "lucide-react";
import { type ChangeEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldError } from "@/components/ui/field-error";
import { Label } from "@/components/ui/label";
import { checkDocument, maxDocumentMb, toDocumentParts } from "../assistant-answer";
import type { TCompanyDocument } from "../assistant.types";

type TCompanyDocumentsCardProps = {
  documents: TCompanyDocument[];
  onAdd: (document: TCompanyDocument) => void;
  onRemove: (document: TCompanyDocument) => void;
};

export function CompanyDocumentsCard(props: TCompanyDocumentsCardProps) {
  const { documents, onAdd, onRemove } = props;
  const [error, setError] = useState("");

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;

    const isDuplicate = documents.some((item) => item.name === file.name);
    const message = isDuplicate
      ? "A document with this name is already here. Remove it first."
      : checkDocument(file);
    setError(message);
    if (!message) {
      // A browser can read a text file. The backend has to read a PDF, so it has no parts yet.
      const isText = /\.txt$/i.test(file.name);
      const parts = isText ? toDocumentParts(await file.text()) : [];
      onAdd({ id: crypto.randomUUID(), name: file.name, parts });
    }
    // The same file can be chosen again after a mistake.
    input.value = "";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Company documents</CardTitle>
        <p className="text-body-sm text-muted">
          Answers from a document show its name and the part used.
        </p>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {documents.length > 0 && (
          <ul className="flex flex-col gap-2">
            {documents.map((document) => (
              <li key={document.id} className="flex items-center gap-3">
                <FileText className="size-5 shrink-0 text-muted" aria-hidden="true" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-body-sm">{document.name}</span>
                  {document.parts.length === 0 && (
                    <span className="text-caption-sm text-muted">Waiting to be read</span>
                  )}
                </span>
                <Button
                  variant="icon"
                  size="icon"
                  aria-label={`Remove ${document.name}`}
                  onClick={() => onRemove(document)}
                >
                  <Trash2 aria-hidden="true" />
                </Button>
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-col gap-1">
          <Label htmlFor="assistant-document">
            Add a PDF or text file, up to {maxDocumentMb} MB
          </Label>
          <input
            id="assistant-document"
            type="file"
            accept=".pdf,.txt"
            className="w-full text-body-sm file:mr-3 file:h-10 file:rounded-sm file:border file:border-ink file:bg-canvas file:px-4 file:text-caption"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "assistant-document-error" : undefined}
            onChange={handleFile}
          />
          <FieldError id="assistant-document-error">{error}</FieldError>
        </div>
      </CardContent>
    </Card>
  );
}
