import { SignUpUser } from "./SignUpUser";
import { UserRepository } from "../domain/UserRepository";
import { UserAlreadyExistsError } from "../domain/errors/UserErrors";

describe("SignUpUser Use Case", () => {
  it("should create a user when email is valid", async () => {
    // 1. MOCK: Create a fake repository that always says "User doesn't exist"
    const mockRepo: UserRepository = {
      save: jest.fn(), // A spy function to check if it was called
      exists: jest.fn().mockResolvedValue(false), // Always returns false
    };

    // 2. INJECT: Pass the fake repo
    const useCase = new SignUpUser(mockRepo);

    // 3. ACT: Run the logic
    await useCase.execute("test@speechify.com");

    // 4. ASSERT: Did it try to save?
    expect(mockRepo.save).toHaveBeenCalledWith("test@speechify.com");
  });

  it("should throw error if user already exists", async () => {
    // 1. MOCK: Create a fake repo that says "User DOES exist"
    const mockRepo: UserRepository = {
      save: jest.fn(),
      exists: jest.fn().mockResolvedValue(true), // <--- Force TRUE
    };

    const useCase = new SignUpUser(mockRepo);

    // 2. ACT & ASSERT: Expect it to crash
    await expect(useCase.execute("test@speechify.com"))
      .rejects
      .toThrow(UserAlreadyExistsError);
  });
});