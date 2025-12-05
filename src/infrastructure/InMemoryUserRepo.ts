import { UserRepository } from "../domain/UserRepository";

export class InMemoryUserRepo implements UserRepository {
  // This Map acts as our database table
  private db = new Map<string, any>();

  async save(email: string): Promise<void> {
    console.log(`[DB] Saving user: ${email} to In-Memory Map...`);
    this.db.set(email, { email, createdAt: new Date() });
  }

  async exists(email: string): Promise<boolean> {
    return this.db.has(email);
  }
}