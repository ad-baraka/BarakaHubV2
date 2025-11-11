import { DocumentPreview } from "@/components/document-preview";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Send, Download } from "lucide-react";

export default function Documents() {
  const handleDownload = () => {
    console.log('Download all documents');
  };

  const handleSendToDocuSign = () => {
    console.log('Send to DocuSign');
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-documents-title">Documents</h1>
          <p className="text-muted-foreground mt-1">
            View and manage generated onboarding documents
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleDownload} data-testid="button-download-all">
            <Download className="w-4 h-4 mr-2" />
            Download All
          </Button>
          <Button onClick={handleSendToDocuSign} data-testid="button-send-docusign">
            <Send className="w-4 h-4 mr-2" />
            Send to DocuSign
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Sarah Johnson - Senior Software Engineer</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <DocumentPreview
              title="Offer Letter"
              status="sent"
              onDownload={() => console.log('Download offer letter')}
            />
            <DocumentPreview
              title="Employment Contract"
              status="pending"
              onDownload={() => console.log('Download contract')}
            />
            <DocumentPreview
              title="ESOP Agreement"
              status="pending"
              onDownload={() => console.log('Download ESOP')}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Michael Chen - Product Manager</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <DocumentPreview
              title="Offer Letter"
              status="signed"
              onDownload={() => console.log('Download offer letter')}
            />
            <DocumentPreview
              title="Employment Contract"
              status="sent"
              onDownload={() => console.log('Download contract')}
            />
            <DocumentPreview
              title="ESOP Agreement"
              status="pending"
              onDownload={() => console.log('Download ESOP')}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
