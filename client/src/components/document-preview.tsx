import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./status-badge";

interface DocumentPreviewProps {
  title: string;
  status: "pending" | "sent" | "signed" | "failed";
  onDownload?: () => void;
}

export function DocumentPreview({ title, status, onDownload }: DocumentPreviewProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-3">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          <CardTitle className="text-base font-semibold">{title}</CardTitle>
        </div>
        <StatusBadge status={status} />
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="aspect-[8.5/11] bg-muted rounded-md border flex items-center justify-center">
            <FileText className="w-12 h-12 text-muted-foreground" />
          </div>
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={onDownload}
            data-testid="button-download-document"
          >
            <Download className="w-4 h-4 mr-1" />
            Download Preview
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
