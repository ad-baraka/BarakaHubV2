import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { JoinerCard } from "@/components/joiner-card";
import { Users, FileText, CheckCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import type { NewJoiner } from "@shared/schema";

//todo: remove mock functionality
const mockJoiners: NewJoiner[] = [
  {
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
    docusignEnvelopeId: "env-123",
    createdAt: new Date(),
  },
  {
    id: "2",
    invitationId: "inv-2",
    firstName: "Michael",
    lastName: "Chen",
    email: "michael.chen@company.com",
    phone: "+1 (555) 234-5678",
    address: "456 Oak Ave, Palo Alto, CA 94301",
    position: "Product Manager",
    department: "Product",
    startDate: "2025-12-15",
    salary: "135000",
    equityShares: "8000",
    vestingYears: "4",
    offerLetterStatus: "signed",
    contractStatus: "sent",
    esopStatus: "pending",
    docusignEnvelopeId: "env-124",
    createdAt: new Date(),
  },
  {
    id: "3",
    invitationId: "inv-3",
    firstName: "Emily",
    lastName: "Rodriguez",
    email: "emily.rodriguez@company.com",
    phone: "+1 (555) 345-6789",
    address: "789 Pine Rd, Mountain View, CA 94040",
    position: "UX Designer",
    department: "Design",
    startDate: "2026-01-02",
    salary: "125000",
    equityShares: "6000",
    vestingYears: "4",
    offerLetterStatus: "pending",
    contractStatus: "pending",
    esopStatus: "pending",
    docusignEnvelopeId: null,
    createdAt: new Date(),
  },
];

export default function Dashboard() {
  //todo: remove mock functionality
  const stats = {
    totalJoiners: 12,
    pendingDocuments: 8,
    signedOffers: 4,
    startingThisMonth: 3,
  };

  const handleViewDetails = (id: string) => {
    console.log('View details for joiner:', id);
  };

  const handleSendDocuments = (id: string) => {
    console.log('Send documents for joiner:', id);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-dashboard-title">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Manage employee onboarding and document workflows
          </p>
        </div>
        <Link href="/new-joiner">
          <Button data-testid="button-add-new-joiner">
            <Users className="w-4 h-4 mr-2" />
            Add New Joiner
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Joiners</CardTitle>
            <Users className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-joiners">{stats.totalJoiners}</div>
            <p className="text-xs text-muted-foreground mt-1">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Documents</CardTitle>
            <Clock className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-pending-docs">{stats.pendingDocuments}</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting action</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Signed Offers</CardTitle>
            <CheckCircle className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-signed-offers">{stats.signedOffers}</div>
            <p className="text-xs text-muted-foreground mt-1">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Starting Soon</CardTitle>
            <FileText className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-starting-soon">{stats.startingThisMonth}</div>
            <p className="text-xs text-muted-foreground mt-1">Next 30 days</p>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Recent New Joiners</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockJoiners.map((joiner) => (
            <JoinerCard
              key={joiner.id}
              joiner={joiner}
              onViewDetails={handleViewDetails}
              onSendDocuments={handleSendDocuments}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
