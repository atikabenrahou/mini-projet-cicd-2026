# Mini-Projet CI/CD

## Objectif

Mettre en place une chaine CI/CD automatisee avec GitHub Actions,
Docker, GitHub Container Registry (GHCR) et AWS EC2.

## Technologies

- Node.js et Express
- Node Test Runner et Supertest
- Git et GitHub
- GitHub Actions
- Docker
- GHCR
- AWS EC2

## Architecture

Code source -> GitHub -> Tests -> Docker -> GHCR -> AWS EC2

## Execution locale

npm ci
npm start

## Tests automatises

npm test

## Endpoints

- / : Page principale
- /api/health : Verification de la disponibilite HTTP
- /api/version : Identification de la version et du commit

## Integration continue (CI)

Les tests sont executes a chaque push.
La publication Docker est autorisee uniquement sur main
apres la reussite des tests.
Chaque image est identifiee par le SHA du commit Git.

## Deploiement continu (CD)

Le deploiement manuel sur AWS EC2 avec selection du tag
sera configure dans un workflow separe.

## Scenarios de validation prevus

- Echec des tests et blocage de la publication
- Publication et deploiement de V1
- Publication de V2 sans deploiement automatique
- Deploiement manuel de V2
- Rollback vers V1

## Auteur

Atika Ben Rhou
