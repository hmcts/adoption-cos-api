# Adoption Case Orchestration Service API [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
This API handles callbacks from CCD for the ADOPTION case type.

## Contents

- [Overview](#overview)
- [Prerequisites](#prerequisites)
  - [System Requirements](#system-requirements)
- [Setup and Installation](#setup-and-installation)
  - [Building the Application](#building-the-application)
  - [Running the Application Locally with CCD and XUI](#running-the-application-locally-with-ccd-and-xui)
  - [Running the Application Using Docker](#running-the-application-using-docker)
- [Development](#development)
  - [Code Quality](#code-quality)
  - [Generate CCD Excel Spreadsheet](#generate-ccd-excel-spreadsheet)
  - [Generate CCD JSON Files](#generate-ccd-json-files)
  - [Generate TypeScript Definitions for CCD Definition](#generate-typescript-definitions-for-ccd-definition)
- [Databases](#databases)
  - [Connect to Preview Database](#connect-to-preview-database)
  - [Local Database](#local-database)
- [Additional Information](#additional-information)
  - [Gradle Plugins](#gradle-plugins)
- [License](#license)

## Overview


                        ┌─────────────────┐
                        │                 │
                        │ADOPTION-COS-API │
                        │                 │
                        └───────▲─────────┘
                                │
                                │
                        ┌───────▼────────┐
                        │                │
                  ┌─────►      CCD       ◄─────┐
                  │     │                │     │
                  │     └────────────────┘     │
                  │                            │
          ┌───────┴─────────┐        ┌─────────┴───────┐
          │                 │        │                 │
          │ ADOPTION-WEB    │        │       XUI       │
          │                 │        │                 │
          └─────────────────┘        └─────────────────┘

## Prerequisites

### System Requirements

Running the application requires the following tools to be installed in your environment:

- [JDK](https://openjdk.org/projects/jdk/21/) v21 *specifically*
- [Docker](https://www.docker.com)
- [Azure CLI](https://learn.microsoft.com/en-us/cli/azure/)

## Setup and Installation

### Building the application

The project uses [Gradle](https://gradle.org) as a build tool. It already contains
`./gradlew` wrapper script, so there's no need to install gradle.

To build the project execute the following command:

    ./gradlew build

### Running the application locally with CCD and XUI

#### Quick Start
1. Connect to F5 VPN
2. Start Docker Desktop
3. Login to Azure
4. Run ./gradlew bootWithCcd
5. Access XUI on localhost:3000

#### Detailed Setup

1. Connect to F5 VPN:<br>
  Go to the webpage https://portal.platform.hmcts.net/ and follow the instructions to connect to F5 VPN.  Once the F5 scan has taken place and you are taken to the F5 landing page, **make sure you click the VPN button** to actually start the VPN.<br>
  (This is needed because we connect to APIs deployed in the AAT environment while running the application locally.)

2. Ensure Docker Desktop and containers running by checking in Docker Desktop or

    `docker ps`

3. Then log in to the Azure Container Registry.
You will need to get the subscription ID from another dev or the Azure portal (DCD-CNP-DEV):

    `az acr login --name hmctsprod --subscription [SUBSCRIPTION ID]`

    You won't need to do this every time


4. You can now run the full CCD and XUI stack locally using:

    ./gradlew bootWithCcd

5.  Then you can access XUI on `http://localhost:3000`. This will redirect to the IDAM log-in page in AAT.  Use the test account with e-mail address `test-case-worker-dc6@mailinator.com` and password `Password23` to log in as a case-worker.<br>
If you see any errors then you need to recreate the test account using `curl` as follows:

```bash
   curl --location 'https://idam-api.aat.platform.hmcts.net/testing-support/accounts' \
   --header 'Content-Type: application/json' \
   --data-raw '{
     "email": "test-case-worker-dc6@mailinator.com",
     "forename": "Test",
     "surname": "Case-worker",
     "password": "Password23",
     "roles":
      [
        { "code": "idam-mfa-disabled" },
        { "code": "caseworker" },
        { "code": "caseworker-adoption" },
        { "code": "caseworker-adoption-caseworker" }
      ]
     }'
```

### Running the service in Docker

Create the image of the application by executing the following command:

    ./gradlew assemble

Build the docker image:

    docker-compose build

Run the distribution (created in `build/install/adoption-cos-api` directory)
by executing the following command

    docker-compose up

This will start the API container exposing the application's port (set to `4550` in this template app).

The application exposes health endpoint (http://localhost:4550/health):

    curl http://localhost:4550/health

You should get a response similar to this:

    {"status":"UP","diskSpace":{"status":"UP","total":249644974080,"free":137188298752,"threshold":10485760}}

## Development

### Code Quality

- Run Checkstyle:
  `./gradlew check`

- Generate coverage report:
  `./gradlew jacocoTestReport`

- Check for vulnerable dependencies:
  `./gradlew dependencyCheck`

- Check for dependency updates:
  `./gradlew dependencyUpdates -Drevision=release`

### Generate CCD Excel Spreadsheet

To generate the CCD Excel files run the following from the root of the project:

    ./gradlew buildCCDXlsx

### Generate CCD JSON files

To generate the CCD JSON files from the Java Model run the following from the root of the project:

    ./gradlew generateCCDConfig

### Generate TypeScript definitions for CCD definition

    ./gradlew generateTypeScript

## Databases

### Connect to Preview Database

Hostname = adoption-preview.postgres.database.azure.com
Port = 5432
Database Name = pr-<number>-data-store
Username = hmcts
SSL (Parameters) =  require

Password can be found in Kubernetes Services -> preview environment -> workloads
-> select deployment name adoption-cos-api-pr-<number>-ccd-data-store-api
-> select pod -> select container (overview) -> environment variables tab
-> click postgres link for DATA_STORE_DB_PASSWORD -> click eye to decrypt

To view the databases:
`kubectl get flexibleserversdatabases -n adoption`

### Local Database

Prerequisites: cftLib is running

Database: postgres
User: postgres
Password: postgres
Hostname: localhost
Port: probably 6432 but check Docker Desktop → cftlib → shared-database

## Additional Information

### Gradle Plugins

The project contains the following plugins:

* checkstyle

  https://docs.gradle.org/current/userguide/checkstyle_plugin.html

  Performs code style checks on Java source files using Checkstyle and generates reports from these checks.
  The checks are included in gradle's *check* task (you can run them by executing `./gradlew check` command).

* jacoco

  https://docs.gradle.org/current/userguide/jacoco_plugin.html

  Provides code coverage metrics for Java code via integration with JaCoCo.
  You can create the report by running the following command:

  ```bash
    ./gradlew jacocoTestReport
  ```
  The report will be created in build/reports subdirectory in your project directory.

* io.spring.dependency-management

  https://github.com/spring-gradle-plugins/dependency-management-plugin

  Provides Maven-like dependency management. Allows you to declare dependency management
  using `dependency 'groupId:artifactId:version'`
  or `dependency group:'group', name:'name', version:version'`.

* org.springframework.boot

  http://projects.spring.io/spring-boot/

  Reduces the amount of work needed to create a Spring application

* org.owasp.dependencycheck

  https://jeremylong.github.io/DependencyCheck/dependency-check-gradle/index.html

  Provides monitoring of the project's dependent libraries and creating a report
  of known vulnerable components that are included in the build. To run it
  execute `gradle dependencyCheck` command.

* com.github.ben-manes.versions

  https://github.com/ben-manes/gradle-versions-plugin

  Provides a task to determine which dependencies have updates. Usage:

  ```bash
    ./gradlew dependencyUpdates -Drevision=release
  ```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details