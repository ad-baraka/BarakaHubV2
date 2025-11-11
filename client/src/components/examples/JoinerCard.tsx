import { JoinerCard } from '../joiner-card';

export default function JoinerCardExample() {
  const mockJoiner = {
    id: "1",
    invitationId: "inv-1",
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@company.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main St, San Francisco, CA 94105",
    position: "Senior Software Engineer",
    department: "Engineering",
    startDate: "2025-12-01",
    salary: "145000",
    equityShares: "10000",
    vestingYears: "4",
    offerLetterStatus: "sent",
    contractStatus: "pending",
    esopStatus: "pending",
    docusignEnvelopeId: null,
    createdAt: new Date(),
  };

  return (
    <div className="p-8 max-w-md">
      <JoinerCard
        joiner={mockJoiner}
        onViewDetails={(id) => console.log('View details:', id)}
        onSendDocuments={(id) => console.log('Send documents:', id)}
      />
    </div>
  );
}
