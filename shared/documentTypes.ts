// Document types configuration for each employment template

export interface DocumentTypeConfig {
  id: string;
  displayName: string;
  description: string;
}

export const DOCUMENT_TYPES: Record<string, DocumentTypeConfig[]> = {
  "full-time-difc": [
    {
      id: "offer-letter",
      displayName: "Offer Letter",
      description: "Official offer letter with compensation details",
    },
    {
      id: "employment-contract",
      displayName: "Employment Contract",
      description: "Full-time employment agreement",
    },
    {
      id: "esop-agreement",
      displayName: "ESOP Agreement",
      description: "Employee Stock Ownership Plan agreement",
    },
  ],
  "contractor-difc": [
    {
      id: "offer-letter",
      displayName: "Offer Letter",
      description: "Contractor offer letter",
    },
    {
      id: "contractor-agreement",
      displayName: "Contractor Agreement",
      description: "Independent contractor agreement for DIFC",
    },
  ],
  "contractor": [
    {
      id: "offer-letter",
      displayName: "Offer Letter",
      description: "Contractor offer letter",
    },
    {
      id: "contractor-agreement",
      displayName: "Contractor Agreement",
      description: "Standard independent contractor agreement",
    },
  ],
  "contractor-marketing": [
    {
      id: "offer-letter",
      displayName: "Offer Letter",
      description: "Marketing contractor offer letter",
    },
    {
      id: "contractor-agreement",
      displayName: "Contractor Agreement",
      description: "Marketing contractor agreement",
    },
  ],
};

// Helper function to get document types for a template
export function getDocumentTypesForTemplate(templateType: string): DocumentTypeConfig[] {
  return DOCUMENT_TYPES[templateType] || [];
}

// Get all unique document type IDs
export function getAllDocumentTypeIds(): string[] {
  const allTypes = Object.values(DOCUMENT_TYPES).flat();
  return Array.from(new Set(allTypes.map(t => t.id)));
}
