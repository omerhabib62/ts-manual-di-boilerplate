import { InMemoryUserRepo } from "./infrastructure/InMemoryUserRepo";
import { UserController } from "./presentation/UserController";
import { SignUpUser } from "./use-cases/SignUpUser";

async function bootstrap() {
  // 1. Infrustructure/Foundation (Instantiate the Dependencies)
  const userRepo = new InMemoryUserRepo();

  // 2.  Logic(Instantiate the Use Case and INJECT the dependency)
  const signUpUseCase = new SignUpUser(userRepo);

  // 3. Interface - Presentation Layer( Instantiate the Controller and INJECT the Use Case)
  const userController = new UserController(signUpUseCase);

  // 4. Execute (The Action)
  try {
    console.log("\n--- Request 1: Valid Email ---");
    const response1 = await userController.handleSignUp({ email: "omer@speechify.com" });
    console.log("Response 1:", response1);

    console.log("\n--- Request 2: Empty Email ---");
    const response2 = await userController.handleSignUp({});
    console.log("Response 2:", response2);
  } catch (error) {
    console.error(`Error: ${(error as Error).message}`);
  }
}

bootstrap();