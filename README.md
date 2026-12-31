# Rock Paper Scissors

A browser-based Rock Paper Scissors game built with HTML, CSS, and JavaScript as part of [The Odin Project](https://www.theodinproject.com/).

## 🎮 Play the Game

**[Play Rock Paper Scissors – Live Application](https://akilblanchard.com)**

No installation required. Open the application in your browser and start playing!

## Overview

The application allows a user to play Rock Paper Scissors against a computer opponent. The first to 3 points wins. The computer randomly generates its selection, and the game compares both choices to determine the outcome of each round.

The game ends as soon as either side reaches 3 points. The player can then start a new game.

## How to Play

1. Open the live application using the link above.
2. Select Rock, Paper, or Scissors to make your move.
3. The computer randomly selects its move.
4. The application compares both selections and displays the round result.
5. Scores are updated based on the outcome.
6. The first to reach 3 points wins, and the winner is announced.
7. Select Play Again to start a new game.

### Game Rules

- Rock beats Scissors.
- Scissors beats Paper.
- Paper beats Rock.
- Identical selections result in a tie, and neither side scores.

## Technologies

- HTML5
- CSS3
- JavaScript
- AWS S3
- Amazon CloudFront
- Amazon Route 53
- AWS Certificate Manager (ACM)
- Terraform
- GitHub Actions
- Claude

## Infrastructure & Deployment

Backstage is integrated into the developer workflow to initiate infrastructure changes through a self-service process, including creating Pull Requests (PRs) in GitHub. This allows infrastructure changes to follow the standard review and approval process before being merged and deployed.

### Architecture

The deployment uses the following AWS services:

**Amazon S3**
- Stores the static website files, including HTML, CSS, JavaScript, and assets.
- Configured as a private bucket rather than a publicly accessible website endpoint.
- Versioning and encryption enabled.

**Amazon CloudFront**
- Distributes the website content to users through a CDN.
- Uses Origin Access Control (OAC) to securely access the private S3 bucket.
- Supports HTTPS delivery.
- Uses the S3 bucket as its origin.

**Amazon Route 53**
- Manages DNS for the custom domain.
- Routes application traffic to the CloudFront distribution through an alias record.

**AWS Certificate Manager**
- Provides the SSL/TLS certificate for HTTPS.
- DNS validation is used for certificate issuance.

### Infrastructure as Code

Terraform manages the AWS infrastructure, allowing resources to be provisioned consistently and changes to be reviewed through version control.

This application's infrastructure is defined in the `terraform/` folder, using shared modules from the [Terraform Modules repository](https://github.com/akilengineer/terraform-modules).

The Terraform state storage, IAM roles and reusable workflows are maintained in the [Platform Foundation repository](https://github.com/akilengineer/platform-foundation), so other applications can use them too.

### CI/CD

GitHub Actions runs these workflows. The three pipelines call reusable workflows from the Platform Foundation repository.

| Workflow | Covers | What it does |
|---|---|---|
| `app-pipeline.yml` | The game in `site/` | Lints, tests and publishes the website |
| `terraform-pipeline.yml` | The infrastructure in `terraform/` | Validates, scans, plans and applies Terraform |
| `agent-pipeline.yml` | Issues with the `agent` label | Asks an AI agent to make the change and open a pull request |
| `gate-tests.yml` | The agent's limits | Checks that the agent can't merge, approve, push to `main`, edit workflows or use the AWS deployment role. Started by hand |

How a change to the game reaches the live site:

1. A pull request runs ESLint, html-validate and the tests, which play the game in a simulated browser. They must pass before it can be merged.
2. After the merge, the same checks run again.
3. The deployment waits for approval on the `production` environment.
4. GitHub Actions signs in to AWS through OIDC, using an IAM deployment role.
5. The files in `site/` are uploaded to S3, and the CloudFront cache is cleared.
6. A smoke test confirms that the live page matches the one just published.

No long-lived AWS access keys are required in the deployment workflow.

To run the same checks locally:

```bash
npm ci
npm run lint
npm test
```

### AI Agent

Small changes to the game can be made by an AI agent:

1. Someone with access to the repository adds the `agent` label to an issue.
2. Claude edits the files in `site/`. Changes anywhere else are rejected.
3. The agent opens a pull request from its own account, and the usual checks run.
4. A person reviews and merges it, then approves the deployment.

The agent can propose a change, but it can't approve, merge or deploy one.

## What I Learned

- JavaScript fundamentals, including functions, conditionals, and event handling.
- DOM manipulation and updating the UI dynamically.
- Implementing game logic and score tracking.
- Working with Git and GitHub.
- Hosting static applications using AWS.
- Provisioning cloud infrastructure using Terraform.
- Implementing CI/CD using GitHub Actions.
- Using OIDC for secure authentication between GitHub Actions and AWS.
- Separating application code from reusable infrastructure and deployment workflows.
- Giving an AI agent limited access, and testing that the limits hold.

## Project Preview

<img width="1508" height="836" alt="Screenshot 2026-12-25 at 2 19 57 PM" src="https://github.com/user-attachments/assets/7ccf78d3-3f4b-448f-baa0-f343bbc822ee" />

## Related Project

[Platform Foundation – Terraform Infrastructure and Reusable CI/CD Workflows](https://github.com/akilengineer/platform-foundation)
