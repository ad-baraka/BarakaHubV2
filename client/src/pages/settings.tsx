import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Settings as SettingsIcon, Key, Building, Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/theme-context";

export default function Settings() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const handleSaveDocuSign = () => {
    console.log('Save DocuSign settings');
  };

  const handleSaveCompany = () => {
    console.log('Save company settings');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2" data-testid="text-settings-title">
          <SettingsIcon className="w-8 h-8" />
          Settings
        </h1>
        <p className="text-muted-foreground mt-1">
          Configure your onboarding system and integrations
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {isDark ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            Appearance
          </CardTitle>
          <CardDescription>
            Customize how the application looks and feels
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div>
                <Label htmlFor="theme-toggle" className="text-base font-medium">
                  Dark Mode
                </Label>
                <p className="text-sm text-muted-foreground">
                  {isDark ? "Currently using dark theme" : "Currently using light theme"}
                </p>
              </div>
            </div>
            <Switch
              id="theme-toggle"
              checked={isDark}
              onCheckedChange={toggleTheme}
              data-testid="switch-theme-toggle"
              className="border-2 border-white"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="w-5 h-5" />
            DocuSign Integration
          </CardTitle>
          <CardDescription>
            Configure your DocuSign API credentials for automated document signing
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="integration-key">Integration Key</Label>
            <Input
              id="integration-key"
              placeholder="Enter your DocuSign integration key"
              data-testid="input-integration-key"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="user-id">User ID (GUID)</Label>
            <Input
              id="user-id"
              placeholder="Enter your DocuSign user ID"
              data-testid="input-user-id"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="account-id">Account ID</Label>
            <Input
              id="account-id"
              placeholder="Enter your DocuSign account ID"
              data-testid="input-account-id"
            />
          </div>
          <Button onClick={handleSaveDocuSign} data-testid="button-save-docusign">
            Save DocuSign Settings
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="w-5 h-5" />
            Company Information
          </CardTitle>
          <CardDescription>
            This information will be used in generated documents
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="company-name">Company Name</Label>
            <Input
              id="company-name"
              placeholder="Acme Inc."
              data-testid="input-company-name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="company-address">Company Address</Label>
            <Input
              id="company-address"
              placeholder="123 Business St, City, State 12345"
              data-testid="input-company-address"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="hr-email">HR Contact Email</Label>
            <Input
              id="hr-email"
              type="email"
              placeholder="hr@company.com"
              data-testid="input-hr-email"
            />
          </div>
          <Button onClick={handleSaveCompany} data-testid="button-save-company">
            Save Company Information
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
