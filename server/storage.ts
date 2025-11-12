import { 
  type User, 
  type InsertUser,
  type Invitation,
  type InsertInvitation,
  type NewJoiner,
  type InsertNewJoiner,
  type DocumentTemplate,
  type InsertDocumentTemplate,
  type UpdateDocumentTemplate,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Invitation methods
  createInvitation(invitation: InsertInvitation): Promise<Invitation>;
  getInvitationByToken(token: string): Promise<Invitation | undefined>;
  markInvitationAsUsed(token: string): Promise<void>;
  getAllInvitations(): Promise<Invitation[]>;
  
  // New joiner methods
  createNewJoiner(joiner: InsertNewJoiner): Promise<NewJoiner>;
  getAllNewJoiners(): Promise<NewJoiner[]>;
  getNewJoinerById(id: string): Promise<NewJoiner | undefined>;
  updateNewJoinerDocumentStatus(
    id: string, 
    docType: 'offer' | 'contract' | 'esop', 
    status: string
  ): Promise<void>;

  // Document template methods
  createDocumentTemplate(template: InsertDocumentTemplate): Promise<DocumentTemplate>;
  updateDocumentTemplate(id: string, template: UpdateDocumentTemplate): Promise<DocumentTemplate | undefined>;
  getDocumentTemplatesByType(templateType: string): Promise<DocumentTemplate[]>;
  getAllDocumentTemplates(): Promise<DocumentTemplate[]>;
  getDocumentTemplate(templateType: string, documentType: string): Promise<DocumentTemplate | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private invitations: Map<string, Invitation>;
  private newJoiners: Map<string, NewJoiner>;
  private documentTemplates: Map<string, DocumentTemplate>;

  constructor() {
    this.users = new Map();
    this.invitations = new Map();
    this.newJoiners = new Map();
    this.documentTemplates = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createInvitation(insertInvitation: InsertInvitation): Promise<Invitation> {
    const id = randomUUID();
    const token = randomUUID();
    const invitation: Invitation = {
      ...insertInvitation,
      id,
      token,
      message: insertInvitation.message ?? null,
      probationMonths: insertInvitation.probationMonths ?? null,
      noticeMonths: insertInvitation.noticeMonths ?? null,
      startDate: insertInvitation.startDate ?? null,
      equityShares: insertInvitation.equityShares ?? null,
      vestingYears: insertInvitation.vestingYears ?? null,
      cliffYears: insertInvitation.cliffYears ?? null,
      vacationDays: insertInvitation.vacationDays ?? null,
      remoteVacationDays: insertInvitation.remoteVacationDays ?? null,
      isUsed: false,
      createdAt: new Date(),
      usedAt: null,
    };
    this.invitations.set(token, invitation);
    return invitation;
  }

  async getInvitationByToken(token: string): Promise<Invitation | undefined> {
    return this.invitations.get(token);
  }

  async markInvitationAsUsed(token: string): Promise<void> {
    const invitation = this.invitations.get(token);
    if (invitation) {
      invitation.isUsed = true;
      invitation.usedAt = new Date();
      this.invitations.set(token, invitation);
    }
  }

  async getAllInvitations(): Promise<Invitation[]> {
    return Array.from(this.invitations.values());
  }

  async createNewJoiner(insertJoiner: InsertNewJoiner): Promise<NewJoiner> {
    const id = randomUUID();
    const joiner: NewJoiner = {
      ...insertJoiner,
      id,
      invitationId: insertJoiner.invitationId ?? null,
      probationMonths: insertJoiner.probationMonths ?? null,
      noticeMonths: insertJoiner.noticeMonths ?? null,
      equityShares: insertJoiner.equityShares ?? null,
      vestingYears: insertJoiner.vestingYears ?? null,
      cliffYears: insertJoiner.cliffYears ?? null,
      vacationDays: insertJoiner.vacationDays ?? null,
      remoteVacationDays: insertJoiner.remoteVacationDays ?? null,
      offerLetterStatus: "pending",
      contractStatus: "pending",
      esopStatus: "pending",
      docusignEnvelopeId: null,
      createdAt: new Date(),
    };
    this.newJoiners.set(id, joiner);
    return joiner;
  }

  async getAllNewJoiners(): Promise<NewJoiner[]> {
    return Array.from(this.newJoiners.values());
  }

  async getNewJoinerById(id: string): Promise<NewJoiner | undefined> {
    return this.newJoiners.get(id);
  }

  async updateNewJoinerDocumentStatus(
    id: string, 
    docType: 'offer' | 'contract' | 'esop', 
    status: string
  ): Promise<void> {
    const joiner = this.newJoiners.get(id);
    if (joiner) {
      if (docType === 'offer') {
        joiner.offerLetterStatus = status;
      } else if (docType === 'contract') {
        joiner.contractStatus = status;
      } else if (docType === 'esop') {
        joiner.esopStatus = status;
      }
      this.newJoiners.set(id, joiner);
    }
  }

  async createDocumentTemplate(insertTemplate: InsertDocumentTemplate): Promise<DocumentTemplate> {
    const id = randomUUID();
    const template: DocumentTemplate = {
      ...insertTemplate,
      id,
      googleDocsLink: insertTemplate.googleDocsLink ?? null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const key = `${insertTemplate.templateType}-${insertTemplate.documentType}`;
    this.documentTemplates.set(key, template);
    return template;
  }

  async updateDocumentTemplate(id: string, updateTemplate: UpdateDocumentTemplate): Promise<DocumentTemplate | undefined> {
    const template = Array.from(this.documentTemplates.values()).find(t => t.id === id);
    if (template) {
      const updated: DocumentTemplate = {
        ...template,
        ...updateTemplate,
        updatedAt: new Date(),
      };
      const key = `${updated.templateType}-${updated.documentType}`;
      this.documentTemplates.set(key, updated);
      return updated;
    }
    return undefined;
  }

  async getDocumentTemplatesByType(templateType: string): Promise<DocumentTemplate[]> {
    return Array.from(this.documentTemplates.values())
      .filter(t => t.templateType === templateType);
  }

  async getAllDocumentTemplates(): Promise<DocumentTemplate[]> {
    return Array.from(this.documentTemplates.values());
  }

  async getDocumentTemplate(templateType: string, documentType: string): Promise<DocumentTemplate | undefined> {
    const key = `${templateType}-${documentType}`;
    return this.documentTemplates.get(key);
  }
}

export const storage = new MemStorage();
