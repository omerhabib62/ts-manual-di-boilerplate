import { UserAlreadyExistsError } from "../domain/errors/UserErrors";
import { UserRepository } from "../domain/UserRepository";

export class SignUpUser {
  // MANUAL INJECTION: We ask for the Interface in the constructor.
  // We don't care if it's Postgres, Mongo, or a Map.
  constructor(private userRepo: UserRepository) {}

  async execute(email: string) {
    if (!email.includes("@")) {
      throw new Error("Invalid Email Format");
    }

    const alreadyExists = await this.userRepo.exists(email);
    if (alreadyExists) {
      throw new UserAlreadyExistsError(email);
    }

    await this.userRepo.save(email);
    console.log("User successfully signed up!");
  }
}