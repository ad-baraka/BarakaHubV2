import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { JoinerCard } from "@/components/joiner-card";
import { InvitationDialog } from "@/components/invitation-dialog";
import { Users, FileText, CheckCircle, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import type { NewJoiner } from "@shared/schema";

export default function DashboardNew() {
  const [invitationDialogOpen, setInvitationDialogOpen] = useState(false);

  const { data: joiners = [], isLoading } = useQuery<NewJoiner[]>({
    queryKey: ["/api/joiners"],
  });

  const stats = {
    totalJoiners: joiners.length,
    pendingDocuments: joiners.filter(j => j.offerLetterStatus === "pending").length,
    signedOffers: joiners.filter(j => j.offerLetterStatus === "signed").length,
    startingThisMonth: joiners.length,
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
        <Button 
          onClick={() => setInvitationDialogOpen(true)}
          data-testid="button-send-invitation"
          className="border-2 border-white"
        >
          <Send className="w-4 h-4 mr-2" />
          Send Invitation
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-6">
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
        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">Loading...</div>
        ) : joiners.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Users className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No new joiners yet</h3>
              <p className="text-muted-foreground mb-4">
                Send your first invitation to get started
              </p>
              <Button onClick={() => setInvitationDialogOpen(true)} className="border-2 border-white">
                <Send className="w-4 h-4 mr-2" />
                Send Invitation
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {joiners.map((joiner) => (
              <JoinerCard
                key={joiner.id}
                joiner={joiner}
                onViewDetails={handleViewDetails}
                onSendDocuments={handleSendDocuments}
              />
            ))}
          </div>
        )}
      </div>

      <InvitationDialog
        open={invitationDialogOpen}
        onOpenChange={setInvitationDialogOpen}
      />
    </div>
  );
}
