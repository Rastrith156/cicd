# Full CI/CD Pipeline — Setup Guide

## Overview
This is a complete end-to-end Jenkins pipeline covering:
- Lint → Build → Test → SonarQube → Docker → Deploy → Notify

## Prerequisites
- Jenkins with plugins: Pipeline, Docker Pipeline, SonarQube Scanner, Slack Notification
- SonarQube server running at `http://localhost:9000`
- Docker installed on Jenkins agent
- Slack workspace with Jenkins app configured

## Setup Steps

### 1. Configure Jenkins Credentials
| ID | Type | Description |
|----|------|-------------|
| `docker-hub-credentials` | Username/Password | Docker Hub login |
| `slack-token` | Secret text | Slack bot token |

### 2. Configure SonarQube
- Go to *Manage Jenkins → Configure System → SonarQube servers*
- Name: `SonarQube`, URL: `http://localhost:9000`

### 3. Create Pipeline Job
- New Item → Pipeline → use "Pipeline script from SCM"
- Point to your repo's `Jenkinsfile`

### 4. Environment Variables to Update
```
APP_NAME     → your application name
DOCKER_IMAGE → yourusername/yourimage
SONAR_PROJECT→ your sonar project key
SLACK_CHANNEL→ #your-channel
```

## Pipeline Stages
1. **Checkout** — Pull source code
2. **Lint** — Checkstyle static analysis
3. **Build** — Maven compile & package
4. **Unit Tests** — JUnit + JaCoCo coverage
5. **SonarQube** — Static analysis + quality gate
6. **Docker Build & Push** — Container image
7. **Deploy Staging** — Auto deploy to staging
8. **Integration Tests** — Run against staging
9. **Deploy Production** — Manual approval required
