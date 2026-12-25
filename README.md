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

The infrastructure configuration is maintained separately from the application code in the [Platform Foundation repository](https://github.com/akilengineer/platform-foundation).

This separation allows infrastructure provisioning and deployment logic to be reused across multiple application repositories.

### CI/CD

GitHub Actions handles the application deployment workflow.

Every pull request is linted and tested before it can be merged. The tests play the game in a simulated browser.

The application repository consumes reusable workflows maintained in the Platform Foundation repository.

The deployment process uses:

1. GitHub Actions to initiate the deployment workflow.
2. GitHub OIDC to establish trusted authentication with AWS.
3. An IAM deployment role to grant the workflow the required AWS permissions.
4. Static website files uploaded to the S3 bucket.
5. CloudFront to distribute the updated application.

No long-lived AWS access keys are required in the deployment workflow.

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

## Project Preview

![Rock Paper Scissors Application](https://github.com/user-attachments/assets/01d8ef0d-41b2-4d60-b72c-5013e1f78abb)

## Related Project

[Platform Foundation – Terraform Infrastructure and Reusable CI/CD Workflows](https://github.com/akilengineer/platform-foundation)
