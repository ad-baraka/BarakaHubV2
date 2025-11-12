import { FileText, Home, Settings, Briefcase, ChevronRight, Send } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useInvitation } from "@/contexts/invitation-context";

const hrMenuItems = [
  {
    title: "New Joiner Dashboard",
    url: "/",
    icon: Home,
  },
  {
    title: "Onboarding Documents",
    url: "/documents",
    icon: FileText,
  },
];

const templates = [
  { name: "Full Time Employee - DIFC", testId: "full-time-employee-difc" },
  { name: "Contractor - DIFC", testId: "contractor-difc" },
  { name: "Contractor", testId: "contractor" },
  { name: "Contractor - Marketing", testId: "contractor-marketing" },
];

export function AppSidebar() {
  const [location] = useLocation();
  const [isHROpen, setIsHROpen] = useState(true);
  const [isSendInvitationOpen, setIsSendInvitationOpen] = useState(false);
  const { openInvitationWith } = useInvitation();

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>HR Portal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <Collapsible open={isHROpen} onOpenChange={setIsHROpen} className="group/collapsible">
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton data-testid="button-human-resources">
                      <Briefcase />
                      <span>Human Resources</span>
                      <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {hrMenuItems.map((item) => (
                        <SidebarMenuSubItem key={item.title}>
                          <SidebarMenuSubButton asChild isActive={location === item.url}>
                            <Link href={item.url} data-testid={`link-${item.title.toLowerCase().replace(/ /g, '-')}`}>
                              <item.icon />
                              <span>{item.title}</span>
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                      
                      <Collapsible open={isSendInvitationOpen} onOpenChange={setIsSendInvitationOpen} className="group/send-invitation">
                        <SidebarMenuSubItem>
                          <CollapsibleTrigger asChild>
                            <SidebarMenuSubButton data-testid="button-send-invitation">
                              <Send />
                              <span>Send Invitation</span>
                              <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/send-invitation:rotate-90" />
                            </SidebarMenuSubButton>
                          </CollapsibleTrigger>
                          <CollapsibleContent>
                            <SidebarMenuSub>
                              {templates.map((template) => (
                                <SidebarMenuSubItem key={template.name}>
                                  <SidebarMenuSubButton
                                    onClick={() => openInvitationWith(template.name)}
                                    data-testid={`button-template-${template.testId}`}
                                  >
                                    <span className="text-sm">{template.name}</span>
                                  </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                              ))}
                            </SidebarMenuSub>
                          </CollapsibleContent>
                        </SidebarMenuSubItem>
                      </Collapsible>
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={location === "/settings"}>
              <Link href="/settings" data-testid="link-settings">
                <Settings />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
