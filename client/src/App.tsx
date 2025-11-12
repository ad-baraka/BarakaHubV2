import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeProvider } from "@/contexts/theme-context";
import { InvitationProvider } from "@/contexts/invitation-context";
import DashboardNew from "@/pages/dashboard-new";
import PublicOnboarding from "@/pages/public-onboarding";
import Documents from "@/pages/documents";
import Settings from "@/pages/settings";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={DashboardNew} />
      <Route path="/onboard/:token" component={PublicOnboarding} />
      <Route path="/documents" component={Documents} />
      <Route path="/settings" component={Settings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppWithSidebar({ children }: { children: React.ReactNode }) {
  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center gap-2 border-b px-6 py-3">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <div className="flex-1">
              <h2 className="text-lg font-semibold">Baraka Employee Onboarding System</h2>
            </div>
          </header>
          <main className="flex-1 overflow-auto p-8">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <InvitationProvider>
            <Switch>
              <Route path="/onboard/:token">
                <PublicOnboarding />
              </Route>
              <Route>
                <AppWithSidebar>
                  <Router />
                </AppWithSidebar>
              </Route>
            </Switch>
            <Toaster />
          </InvitationProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
