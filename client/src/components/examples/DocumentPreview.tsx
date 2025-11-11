import { DocumentPreview } from '../document-preview';

export default function DocumentPreviewExample() {
  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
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
  );
}
