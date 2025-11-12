import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Link2, Save, FileText } from "lucide-react";
import { TEMPLATES, TEMPLATE_IDS } from "@shared/templates";
import { getDocumentTypesForTemplate } from "@shared/documentTypes";
import type { DocumentTemplate } from "@shared/schema";
import { queryClient, apiRequest } from "@/lib/queryClient";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronRight } from "lucide-react";

interface DocumentTemplateLinkProps {
  templateType: string;
  documentType: string;
  documentName: string;
  description: string;
  existingLink?: string;
}

function DocumentTemplateLink({
  templateType,
  documentType,
  documentName,
  description,
  existingLink,
}: DocumentTemplateLinkProps) {
  const [link, setLink] = useState(existingLink || "");
  const { toast } = useToast();

  // Sync local state when existingLink prop changes
  useEffect(() => {
    if (existingLink) {
      setLink(existingLink);
    }
  }, [existingLink]);

  const saveTemplate = useMutation({
    mutationFn: async (googleDocsLink: string) => {
      return apiRequest("POST", "/api/document-templates", {
        templateType,
        documentType,
        googleDocsLink,
      });
    },
    onSuccess: () => {
      toast({
        title: "Template saved",
        description: `${documentName} template link has been saved successfully.`,
      });
      // Invalidate both global and per-template queries
      queryClient.invalidateQueries({ queryKey: ["/api/document-templates"] });
      queryClient.invalidateQueries({ queryKey: ["/api/document-templates", templateType] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to save template",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleSave = () => {
    saveTemplate.mutate(link);
  };

  return (
    <div className="space-y-3 p-4 rounded-md border border-card-border" data-testid={`document-template-${templateType}-${documentType}`}>
      <div>
        <h4 className="font-medium flex items-center gap-2">
          <FileText className="w-4 h-4" />
          {documentName}
        </h4>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor={`${templateType}-${documentType}-link`}>
          Google Docs Template Link
        </Label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id={`${templateType}-${documentType}-link`}
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://docs.google.com/document/d/..."
              className="pl-9"
              data-testid={`input-template-link-${templateType}-${documentType}`}
            />
          </div>
          <Button
            onClick={handleSave}
            disabled={saveTemplate.isPending || !link.trim()}
            data-testid={`button-save-${templateType}-${documentType}`}
          >
            <Save className="w-4 h-4 mr-2" />
            {saveTemplate.isPending ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>
    </div>
  );
}

interface TemplateSection {
  templateType: string;
  templateName: string;
}

function TemplateSection({ templateType, templateName }: TemplateSection) {
  const [isOpen, setIsOpen] = useState(false);
  const documentTypes = getDocumentTypesForTemplate(templateType);

  const { data: templates = [] } = useQuery<DocumentTemplate[]>({
    queryKey: ["/api/document-templates", templateType],
  });

  // Create a map of existing templates for quick lookup
  const templateMap = new Map(
    templates.map((t) => [t.documentType, t])
  );

  return (
    <Card data-testid={`template-section-${templateType}`}>
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CardHeader>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className="w-full justify-between p-0 hover-elevate"
              data-testid={`button-toggle-${templateType}`}
            >
              <div className="text-left">
                <CardTitle>{templateName}</CardTitle>
                <CardDescription className="mt-1.5">
                  Configure Google Docs templates for {documentTypes.length} document
                  {documentTypes.length !== 1 ? "s" : ""}
                </CardDescription>
              </div>
              <ChevronRight
                className={`w-5 h-5 transition-transform duration-200 ${
                  isOpen ? "rotate-90" : ""
                }`}
              />
            </Button>
          </CollapsibleTrigger>
        </CardHeader>
        
        <CollapsibleContent>
          <CardContent className="space-y-4">
            {documentTypes.map((docType) => {
              const existing = templateMap.get(docType.id);
              return (
                <DocumentTemplateLink
                  key={docType.id}
                  templateType={templateType}
                  documentType={docType.id}
                  documentName={docType.displayName}
                  description={docType.description}
                  existingLink={existing?.googleDocsLink || undefined}
                />
              );
            })}
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}

export default function Documents() {
  const { toast } = useToast();

  // Load all templates on mount
  useQuery<DocumentTemplate[]>({
    queryKey: ["/api/document-templates"],
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-documents-title">
            Document Templates
          </h1>
          <p className="text-muted-foreground mt-1">
            Configure Google Docs templates for each employment type. These templates will be used to generate documents for new joiners.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {TEMPLATE_IDS.map((templateId) => {
          const template = TEMPLATES[templateId];
          return (
            <TemplateSection
              key={templateId}
              templateType={templateId}
              templateName={template.displayName}
            />
          );
        })}
      </div>

      <Card className="bg-muted/50">
        <CardHeader>
          <CardTitle className="text-lg">How it works</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>
            1. Create your document templates in Google Docs with placeholder fields (e.g., {"{firstName}"}, {"{salary}"}, {"{startDate}"})
          </p>
          <p>
            2. Share each template document and copy the Google Docs link
          </p>
          <p>
            3. Paste the links above for each document type
          </p>
          <p>
            4. When you send an invitation, the system will use these templates to generate personalized documents with the joiner's information
          </p>
          <p>
            5. Generated documents will be converted to PDF and sent via DocuSign for signature
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
