import { SignUpUser } from "../use-cases/SignUpUser";

export class UserController {
  // Dependency Injection
  constructor(private signUpUser: SignUpUser) {}

  async handleSignUp(requestBody: any) {
    try {
      // 1. Validate Input (Basic check)
      if (!requestBody.email) {
        return { status: 400, body: { error: "Email is required" } };
      }

      // 2. Call the Use Case
      await this.signUpUser.execute(requestBody.email);

      // 3. Return Success
      return { status: 201, body: { message: "User created" } };
    } catch (error) {
      // 4. Handle Business Errors
      return { status: 400, body: { error: (error as Error).message } };
    }
  }
}