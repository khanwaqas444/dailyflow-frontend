# Contributing to DailyFlow

First of all, thank you for considering contributing to DailyFlow!

DailyFlow is a task management and productivity application designed to help users organize their daily activities, manage tasks, track progress, and improve productivity.

We welcome contributions from developers, students, beginners, and open-source enthusiasts who want to improve the project, fix bugs, suggest new features, enhance the user interface, or improve documentation.

Every contribution, whether big or small, is valuable to the project.

---

## Table of Contents

- About the Project
- Ways to Contribute
- Getting Started
- Development Environment Setup
- Project Structure
- Development Guidelines
- Coding Standards
- Git Workflow
- Commit Message Guidelines
- Reporting Bugs
- Suggesting Features
- Pull Request Guidelines
- Code Review Process
- Security Guidelines
- Community Expectations
- Thank You

---

## 1. About the Project

DailyFlow is a full-stack task management application built using modern web technologies and a microservices-based backend architecture.

The project aims to provide a simple and organized platform for managing everyday work and improving personal productivity.

### Main Features

- User Registration and Login
- Secure User Authentication
- Dashboard
- Task Creation and Management
- Calendar Management
- Team Management
- Reports and Progress Tracking
- User Profile and Settings
- Notification Management

### Technology Stack

**Frontend**
- Angular
- TypeScript
- HTML5
- SCSS
- Bootstrap
- CoreUI Components

**Backend**
- Java
- Spring Boot
- Spring Boot Microservices
- Spring Cloud Gateway
- Netflix Eureka Discovery Server
- Spring Security
- JWT Authentication

**Database**
- MySQL

**Additional Technologies and Tools**
- Redis
- Docker
- Jenkins
- AWS
- Git and GitHub
- Maven
- Node.js and npm

---

## 2. Ways to Contribute

There are several ways to contribute to DailyFlow:

- Report bugs and unexpected application behavior.
- Suggest useful features and improvements.
- Improve the user interface and user experience.
- Develop new Angular components and pages.
- Improve backend APIs and microservices.
- Optimize database queries and application performance.
- Improve authentication and application security.
- Write or improve project documentation.
- Review existing code and suggest improvements.
- Help test new features and identify issues.

You do not need to contribute code to help improve this project. Feedback, documentation, testing, and suggestions are also valuable contributions.

---

## 3. Getting Started

Before contributing, make sure you have the following tools installed:

- Git
- GitHub Account
- Node.js and npm
- Angular CLI
- Java Development Kit (JDK)
- Apache Maven
- MySQL
- Visual Studio Code or another preferred IDE

Check your installed versions:

```bash
git --version
node -v
npm -v
java -version
mvn -version
ng version
```

---

## 4. Development Environment Setup

### Step 1: Fork the Repository

Visit the DailyFlow GitHub repository and click the Fork button.

Repository:

https://github.com/khanwaqas444/dailyflow-frontend

### Step 2: Clone Your Fork

Replace YOUR_USERNAME with your GitHub username.

```bash
git clone https://github.com/YOUR_USERNAME/dailyflow-frontend.git
```

Navigate to the project directory:

```bash
cd dailyflow-frontend
```

### Step 3: Install Dependencies

Install the frontend dependencies:

```bash
npm install
```

### Step 4: Run the Frontend

Start the Angular development server:

```bash
npm start
```

Open your browser:

```text
http://localhost:4200
```

### Step 5: Build the Application

To create a production build:

```bash
npm run build
```

### Backend Setup

The backend is maintained separately in the DailyFlow backend repository.

Backend development requires Java, Maven, MySQL, and the required service configurations.

Before running backend services, configure the appropriate database connections and application properties.

Never commit local database credentials, JWT secrets, API keys, or other sensitive configuration values.

---

## 5. Project Structure

The frontend follows an organized Angular application structure.

```text
dailyflow-frontend/
│
├── src/
│   ├── app/
│   │   ├── components/
│   │   ├── layout/
│   │   ├── services/
│   │   ├── guards/
│   │   ├── models/
│   │   └── views/
│   │
│   ├── assets/
│   ├── scss/
│   ├── environments/
│   └── index.html
│
├── angular.json
├── package.json
├── tsconfig.json
├── README.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── LICENSE
```

The structure may evolve as the application grows.

---

## 6. Development Guidelines

Please follow these guidelines when making changes:

- Keep code simple, readable, and maintainable.
- Follow the existing project architecture.
- Use meaningful names for components, variables, methods, and services.
- Avoid unnecessary duplication of code.
- Keep frontend components focused on specific responsibilities.
- Use Angular services for reusable business logic and API communication.
- Follow proper error-handling practices.
- Ensure responsive behavior across desktop, tablet, and mobile devices.
- Test your changes before submitting them.
- Update documentation whenever necessary.

---

## 7. Coding Standards

### Angular and TypeScript

- Follow Angular recommended coding practices.
- Use standalone components where appropriate.
- Use TypeScript interfaces and models for structured data.
- Keep components and services organized.
- Use dependency injection appropriately.
- Avoid unnecessary subscriptions and memory leaks.
- Use Angular routing and route guards appropriately.
- Follow consistent naming conventions.

### HTML and SCSS

- Use semantic HTML elements.
- Maintain accessible markup.
- Use consistent indentation and formatting.
- Keep styles organized and reusable.
- Avoid unnecessary inline styles.
- Maintain consistent responsive layouts.
- Follow the existing application design system.

### Java and Spring Boot

- Follow Java naming conventions.
- Use meaningful class and method names.
- Separate controller, service, repository, and DTO responsibilities.
- Validate incoming request data.
- Handle exceptions appropriately.
- Follow REST API design principles.
- Keep sensitive information outside source code.
- Write maintainable and testable business logic.

### Database

- Use meaningful table and column names.
- Avoid unnecessary duplicate data.
- Follow appropriate relational database design.
- Use parameterized queries and safe data access practices.
- Avoid committing database passwords or production credentials.

---

## 8. Git Workflow

We recommend creating a separate branch for each feature or bug fix.

### Step 1: Create a Branch

```bash
git checkout -b feature/feature-name
```

For bug fixes:

```bash
git checkout -b fix/bug-description
```

### Step 2: Make Your Changes

Implement your changes and test them locally.

### Step 3: Check Changed Files

```bash
git status
```

### Step 4: Stage Your Changes

```bash
git add .
```

### Step 5: Commit Your Changes

```bash
git commit -m "feat: add new feature"
```

### Step 6: Push Your Branch

```bash
git push origin feature/feature-name
```

### Step 7: Create a Pull Request

Open your fork on GitHub and create a Pull Request against the original DailyFlow repository.

---

## 9. Commit Message Guidelines

Please use clear and meaningful commit messages.

We recommend the following conventional commit prefixes:

| Prefix | Description |
|---|---|
| feat | Adding a new feature |
| fix | Fixing a bug |
| docs | Documentation changes |
| style | Formatting and styling changes |
| refactor | Code restructuring |
| test | Adding or updating tests |
| chore | Maintenance and configuration changes |
| perf | Performance improvements |

Examples:

```bash
git commit -m "feat: add task calendar page"
git commit -m "fix: resolve task update issue"
git commit -m "docs: update project documentation"
git commit -m "style: improve dashboard layout"
git commit -m "refactor: organize task service"
git commit -m "test: add authentication tests"
```

---

## 10. Reporting Bugs

Bug reports help us identify and resolve problems.

Before submitting a bug report:

1. Check whether the issue has already been reported.
2. Make sure you are using the latest available project code.
3. Try to reproduce the issue.
4. Collect relevant error messages and screenshots.
5. Provide clear steps to reproduce the problem.

A useful bug report should include:

- A descriptive title.
- A clear explanation of the issue.
- Steps to reproduce the problem.
- Expected behavior.
- Actual behavior.
- Browser, operating system, and relevant software versions.
- Screenshots or error logs, if available.

Please create an issue in the DailyFlow GitHub repository.

---

## 11. Suggesting New Features

Feature suggestions are welcome.

Before submitting a feature request, consider:

- What problem does the feature solve?
- Why would it be useful to DailyFlow users?
- How should the feature work?
- Does it fit the project's overall goals?
- Are there any possible technical limitations?

Please provide enough information to explain the proposed feature and its expected benefits.

---

## 12. Pull Request Guidelines

Before submitting a Pull Request, make sure:

- Your changes follow the project's coding standards.
- Your code has been tested locally.
- There are no unnecessary files or generated build artifacts.
- No sensitive credentials or configuration secrets are included.
- Documentation has been updated where required.
- Your commits have meaningful messages.
- Your Pull Request describes the changes clearly.

### Pull Request Description

A good Pull Request should explain:

- What has been changed?
- Why was the change required?
- Which issues does it address?
- How can reviewers test the changes?
- Are there any screenshots or additional details?

Keep Pull Requests focused on a specific feature or fix.

---

## 13. Code Review Process

All submitted Pull Requests may be reviewed before merging.

During code review, maintainers may:

- Check code quality and readability.
- Verify application behavior.
- Review security considerations.
- Request changes or additional tests.
- Suggest improvements.
- Approve and merge the contribution.

Please respond professionally to review comments and make requested changes where appropriate.

---

## 14. Security Guidelines

Security is an important part of DailyFlow.

Please follow these practices:

- Never commit passwords, tokens, API keys, or database credentials.
- Do not expose JWT secrets or private configuration values.
- Validate user input on the backend.
- Follow secure authentication and authorization practices.
- Avoid introducing vulnerable dependencies.
- Report security vulnerabilities responsibly rather than publishing sensitive exploit details in public discussions.

---

## 15. Community Expectations

We expect all contributors to follow the DailyFlow Code of Conduct.

Contributors should:

- Treat everyone with respect.
- Communicate professionally.
- Respect different technical opinions.
- Provide constructive feedback.
- Help create a welcoming development environment.
- Respect the work and contributions of other developers.

Please read the [Code of Conduct](CODE_OF_CONDUCT.md) before contributing.

---

## 16. License and Third-Party Software

By contributing original work to DailyFlow, you agree that your contributions may be distributed under the project's applicable license, subject to any separate agreements.

DailyFlow uses third-party libraries and frameworks, including Angular and CoreUI.

All third-party software remains subject to its own license terms and copyright notices. Contributors must preserve applicable third-party license notices.

---

## 17. Thank You

Thank you for taking the time to contribute to DailyFlow.

Your feedback, ideas, code improvements, documentation, and testing help make the project better.

We appreciate every contribution and look forward to building DailyFlow together!

---

**Project Name:** DailyFlow
**Maintainer:** Waqas Khan
**GitHub Repository:** https://github.com/khanwaqas444/dailyflow-frontend

**Happy Coding!**
