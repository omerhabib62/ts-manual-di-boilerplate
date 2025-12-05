# TypeScript Manual Dependency Injection (Clean Architecture)

## ⚡ Mission
A stripped-down, framework-less implementation of **Clean Architecture** using **Manual Dependency Injection**. 
Designed to demonstrate core software engineering principles without the "magic" of frameworks like NestJS.

## 🏗 Architecture Overview
The system relies on the **Composition Root** pattern. We do not use `@Injectable` or IOC containers.
We manually wire the dependencies in `main.ts`.

### The Dependency Rule (Inward Pointing)
`Infrastructure (DB)` -> `Presentation (Controller)` -> `Use Cases (Logic)` -> `Domain (Entities)`

1.  **Domain:** Pure interfaces (Contracts). Zero dependencies.
2.  **Use Cases:** Business logic. Depends ONLY on Domain interfaces.
3.  **Infrastructure:** "Dirty" details (Databases/APIs). Implements Domain interfaces.
4.  **Composition Root (`main.ts`):** The only place where `new Class()` is called to link them.

## 📂 Project Structure
```text
src/
 ├── domain/           # Interfaces & Errors (The Contract)
 ├── use-cases/        # Application Logic (The "Verbs")
 ├── infrastructure/   # Database Implementations (The Adapters)
 ├── presentation/     # Controllers (The Entry Points)
 └── main.ts           # Composition Root (The Wiring)
 ```

## 🚀 Quick Start

**1. Installation**

```bash
npm install
```

**2. Run the App (Composition Root)**
This runs the manual wiring script to simulate the app lifecycle.

```bash
npx ts-node src/main.ts
```

**3. Run Unit Tests**

Tests mock the repository interface, proving the Use Case is decoupled from the DB.

```bash
npx jest
```

## 🧠 Key Patterns Used

**- Dependency Inversion Principle (DIP):** High-level modules (Use Cases) do not depend on low-level modules (Repo). Both depend on abstractions (Interfaces).

**- Manual DI:** Dependencies are passed via constructor().

**- Repository Pattern:** Decouples business logic from data storage.

**- Custom Errors:** Typed error handling (e.g., UserAlreadyExistsError).