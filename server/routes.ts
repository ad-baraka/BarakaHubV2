import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertInvitationSchema, 
  publicOnboardingSchema,
  type PublicOnboardingFormData,
  insertDocumentTemplateSchema,
  updateDocumentTemplateSchema,
} from "@shared/schema";
import { sendEmail, generateOnboardingEmail } from "./email";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Send invitation to new joiner
  app.post("/api/invitations", async (req, res) => {
    try {
      const data = insertInvitationSchema.parse(req.body);
      const invitation = await storage.createInvitation(data);
      
      // Generate unique onboarding link
      const baseUrl = process.env.REPL_SLUG 
        ? `https://${process.env.REPL_SLUG}.${process.env.REPL_OWNER}.repl.co`
        : `http://localhost:${process.env.PORT || 5000}`;
      const onboardingLink = `${baseUrl}/onboard/${invitation.token}`;
      
      // Send email invitation
      const emailContent = generateOnboardingEmail(
        invitation.email,
        onboardingLink,
        invitation.position,
        invitation.department,
        invitation.firstName,
        invitation.lastName,
        invitation.message || undefined
      );
      
      await sendEmail(emailContent);
      
      res.json({ 
        success: true, 
        invitation,
        message: "Invitation sent successfully"
      });
    } catch (error: any) {
      res.status(400).json({ 
        success: false, 
        message: error.message || "Failed to send invitation" 
      });
    }
  });

  // Get all invitations (for admin dashboard)
  app.get("/api/invitations", async (req, res) => {
    try {
      const invitations = await storage.getAllInvitations();
      res.json(invitations);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Verify invitation token (when user visits onboarding link)
  app.get("/api/invitations/:token", async (req, res) => {
    try {
      const invitation = await storage.getInvitationByToken(req.params.token);
      
      if (!invitation) {
        return res.status(404).json({ 
          success: false, 
          message: "Invalid or expired invitation link" 
        });
      }
      
      if (invitation.isUsed) {
        return res.status(400).json({ 
          success: false, 
          message: "This invitation has already been used" 
        });
      }
      
      res.json({ 
        success: true, 
        invitation: {
          position: invitation.position,
          department: invitation.department,
          probationMonths: invitation.probationMonths,
          noticeMonths: invitation.noticeMonths,
          firstName: invitation.firstName,
          lastName: invitation.lastName,
        }
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Submit onboarding form (public endpoint)
  app.post("/api/onboarding", async (req, res) => {
    try {
      const data: PublicOnboardingFormData = publicOnboardingSchema.parse(req.body);
      
      // Verify token
      const invitation = await storage.getInvitationByToken(data.token);
      
      if (!invitation) {
        return res.status(404).json({ 
          success: false, 
          message: "Invalid invitation link" 
        });
      }
      
      if (invitation.isUsed) {
        return res.status(400).json({ 
          success: false, 
          message: "This invitation has already been used" 
        });
      }
      
      // Create new joiner record
      const newJoiner = await storage.createNewJoiner({
        invitationId: invitation.id,
        firstName: data.firstName,
        lastName: data.lastName,
        email: invitation.email,
        phone: data.phone,
        address: data.address,
        position: invitation.position,
        department: invitation.department,
        probationMonths: invitation.probationMonths ?? null,
        noticeMonths: invitation.noticeMonths ?? null,
        startDate: data.startDate,
        salary: invitation.salary,
        equityShares: invitation.equityShares ?? null,
        vestingYears: invitation.vestingYears ?? null,
        cliffYears: invitation.cliffYears ?? null,
        vacationDays: invitation.vacationDays ?? null,
        remoteVacationDays: invitation.remoteVacationDays ?? null,
      });
      
      // Mark invitation as used
      await storage.markInvitationAsUsed(data.token);
      
      res.json({ 
        success: true, 
        message: "Onboarding information submitted successfully",
        joiner: newJoiner,
        // Signal frontend to invalidate cache
        invalidateCache: ["/api/joiners", "/api/invitations"]
      });
    } catch (error: any) {
      res.status(400).json({ 
        success: false, 
        message: error.message || "Failed to submit onboarding information" 
      });
    }
  });

  // Get all new joiners (for admin dashboard)
  app.get("/api/joiners", async (req, res) => {
    try {
      const joiners = await storage.getAllNewJoiners();
      res.json(joiners);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Update document status
  app.patch("/api/joiners/:id/documents/:docType", async (req, res) => {
    try {
      const { id, docType } = req.params;
      const { status } = req.body;
      
      if (!['offer', 'contract', 'esop'].includes(docType)) {
        return res.status(400).json({ message: "Invalid document type" });
      }
      
      await storage.updateNewJoinerDocumentStatus(
        id, 
        docType as 'offer' | 'contract' | 'esop', 
        status
      );
      
      res.json({ success: true, message: "Document status updated" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Document template routes
  
  // Get all document templates
  app.get("/api/document-templates", async (req, res) => {
    try {
      const templates = await storage.getAllDocumentTemplates();
      res.json(templates);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get document templates by template type
  app.get("/api/document-templates/:templateType", async (req, res) => {
    try {
      const { templateType } = req.params;
      const templates = await storage.getDocumentTemplatesByType(templateType);
      res.json(templates);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Create or update a document template
  app.post("/api/document-templates", async (req, res) => {
    try {
      const data = insertDocumentTemplateSchema.parse(req.body);
      
      // Check if template already exists
      const existing = await storage.getDocumentTemplate(
        data.templateType,
        data.documentType
      );
      
      if (existing) {
        // Update existing template
        const updated = await storage.updateDocumentTemplate(existing.id, data);
        return res.json({ 
          success: true, 
          template: updated,
          message: "Document template updated successfully"
        });
      } else {
        // Create new template
        const template = await storage.createDocumentTemplate(data);
        return res.json({ 
          success: true, 
          template,
          message: "Document template created successfully"
        });
      }
    } catch (error: any) {
      res.status(400).json({ 
        success: false, 
        message: error.message || "Failed to save document template" 
      });
    }
  });

  // Update a document template by ID
  app.patch("/api/document-templates/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const data = updateDocumentTemplateSchema.parse(req.body);
      
      const updated = await storage.updateDocumentTemplate(id, data);
      
      if (!updated) {
        return res.status(404).json({ 
          success: false, 
          message: "Document template not found" 
        });
      }
      
      res.json({ 
        success: true, 
        template: updated,
        message: "Document template updated successfully"
      });
    } catch (error: any) {
      res.status(400).json({ 
        success: false, 
        message: error.message || "Failed to update document template" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
