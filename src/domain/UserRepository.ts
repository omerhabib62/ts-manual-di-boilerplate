// The Rulebook. Any database must obey this.
export interface UserRepository {
  save(email: string): Promise<void>;
  exists(email: string): Promise<boolean>;
}