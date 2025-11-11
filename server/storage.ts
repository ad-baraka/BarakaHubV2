import { 
  type User, 
  type InsertUser,
  type Invitation,
  type InsertInvitation,
  type NewJoiner,
  type InsertNewJoiner,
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
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private invitations: Map<string, Invitation>;
  private newJoiners: Map<string, NewJoiner>;

  constructor() {
    this.users = new Map();
    this.invitations = new Map();
    this.newJoiners = new Map();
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
}

export const storage = new MemStorage();
