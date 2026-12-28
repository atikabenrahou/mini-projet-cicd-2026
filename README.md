# Mini-Projet CI/CD - GitHub Actions, Docker et AWS EC2

![CI](https://github.com/atikabenrahou/mini-projet-cicd-2026/actions/workflows/ci.yml/badge.svg)

## 1. Presentation du projet

Ce mini-projet consiste a concevoir et mettre en oeuvre une chaine
CI/CD permettant de tester, construire, publier et deployer une
application web conteneurisee sur Amazon EC2.

La solution repose sur deux workflows independants :

- CI : integration continue automatique.
- CD : deploiement manuel d'une version selectionnee.

## 2. Technologies utilisees

| Technologie | Role |
|---|---|
| Node.js 24 | Environnement d'execution |
| Express | Application web et API REST |
| Node Test Runner | Tests automatises |
| Supertest | Tests des endpoints HTTP |
| Git et GitHub | Gestion du code source |
| GitHub Actions | Automatisation CI/CD |
| Docker | Conteneurisation |
| GHCR | Stockage des images versionnees |
| AWS EC2 | Serveur de deploiement Ubuntu |

## 3. Architecture

```mermaid
flowchart TD
    A[Developpeur] --> B[GitHub Repository]
    B --> C[Pipeline CI]
    C --> D[Tests automatises]
    D -->|Echec| E[Publication bloquee]
    D -->|Succes sur main| F[Construction Docker]
    D -->|Succes hors main| G[Pas de publication]
    F --> H[GitHub Container Registry]
    I[Declenchement manuel avec SHA] --> J[Pipeline CD]
    H --> J
    J --> K[AWS EC2 via SSH]
    K --> L[Conteneur Docker]
    L --> M[Health Check et verification SHA]
```

## 4. Structure du projet

```text
mini-projet-cicd/
|-- .github/
|   |-- workflows/
|       |-- ci.yml
|       |-- cd.yml
|-- src/
|   |-- app.js
|   |-- server.js
|-- tests/
|   |-- api.test.js
|-- Dockerfile
|-- .dockerignore
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- README.md
```

## 5. Execution locale

Installer les dependances :

```bash
npm ci
```

Demarrer l'application :

```bash
npm start
```

Acceder a l'application :

http://localhost:3000

## 6. Tests automatises

```bash
npm test
```

Les cinq tests couvrent :

- La disponibilite de la page principale.
- Le Health Check HTTP 200.
- La validite de la version.
- L'identification du commit Git.
- La gestion des routes inexistantes avec HTTP 404.

## 7. Endpoints de l'application

| Endpoint | Description |
|---|---|
| / | Interface principale |
| /api/health | Verification de la disponibilite |
| /api/version | Version et SHA du commit deploye |

Exemple de Health Check :

```json
{"status":"ok"}
```

## 8. Integration continue - CI

Le workflow ci.yml est declenche automatiquement a chaque push.

Il realise les operations suivantes :

1. Recuperation du code source.
2. Configuration de Node.js.
3. Installation des dependances.
4. Execution des tests automatises.
5. Construction de l'image Docker si les tests passent sur main.
6. Publication de l'image sur GHCR.

La publication est bloquee si les tests echouent.
Sur develop, les tests sont executes sans publication Docker.

## 9. Versionnement des images Docker

Chaque image est identifiee par le SHA complet du commit Git.

Registre :

ghcr.io/atikabenrahou/mini-projet-cicd-2026

Version V1 :

bcd9e38e9047f7b48004f947f0094535cc6cc2b8

Version V2 :

a06a47115afc47ec059044bc683039ba564d9d3c

Cette strategie assure la tracabilite entre le code source,
l'image Docker et la version effectivement deployee.

## 10. Deploiement continu - CD

Le workflow cd.yml est declenche manuellement avec workflow_dispatch.

Procedure :

1. Ouvrir GitHub Actions.
2. Selectionner CD - Manual Deployment to EC2.
3. Cliquer sur Run workflow.
4. Renseigner le SHA de l'image a deployer.
5. Lancer le deploiement.

Le pipeline se connecte au serveur EC2 via SSH, telecharge
l'image selectionnee et remplace le conteneur applicatif.

Le conteneur cicd-app expose le port 3000 sur le port 80 du serveur.

La disponibilite HTTP et le SHA deploye sont verifies.

## 11. Securite

Les informations sensibles sont stockees dans GitHub Secrets :

- EC2_HOST
- EC2_USER
- EC2_SSH_KEY
- EC2_HOST_KEY

L'authentification SSH repose sur une cle privee.
L'authentification par mot de passe et la connexion root sont desactivees.

La verification de la cle publique du serveur protege la connexion SSH.

La configuration concurrency empeche les deploiements simultanes
sur la meme cible.

Aucune cle privee ne doit etre ajoutee au depot Git.

## 12. Scenarios de validation

| Scenario | Resultat |
|---|---|
| Tests sur main | Valide |
| Publication Docker sur GHCR | Valide |
| Deploiement initial V1 | Valide |
| HTTP 200 et SHA V1 | Valide |
| Echec volontaire des tests | Valide |
| Blocage de la publication | Valide |
| Publication V2 sans deploiement automatique | Valide |
| Maintien de V1 en production | Valide |
| Deploiement manuel V2 | Valide |
| HTTP 200 et SHA V2 | Valide |
| Rollback de V2 vers V1 | Valide |
| HTTP 200 apres rollback | Valide |
| Tests sur develop sans publication | Valide |

## 13. Historique des executions

| Execution | Resultat |
|---|---|
| CI #1 | Publication initiale V1 |
| CI #2 | Ajout du workflow CD |
| CI #3 | Echec volontaire et publication bloquee |
| CI #4 | Publication V2 |
| CI #5 | Tests sur develop sans publication |
| CD #1 | Deploiement V1 - 20 secondes |
| CD #2 | Deploiement V2 - 19 secondes |
| CD #3 | Rollback vers V1 - 17 secondes |

Historique GitHub Actions :

https://github.com/atikabenrahou/mini-projet-cicd-2026/actions

## 14. Rollback

Le rollback consiste a redeployer une ancienne image Docker
en renseignant son SHA dans le workflow CD.

Aucune modification du code source ni reconstruction
de l'image n'est necessaire.

Le scenario V1 vers V2 puis retour vers V1 a ete valide.

## 15. Limites et ameliorations

- Ajouter HTTPS avec un certificat TLS.
- Restreindre davantage les acces SSH.
- Mettre en place une supervision centralisee.
- Reduire l'interruption pendant le remplacement du conteneur.

## 16. Conclusion

Ce projet demontre la mise en oeuvre d'une chaine CI/CD
avec separation de l'integration et du deploiement.

Les tests automatises garantissent un controle avant publication.
Le versionnement par SHA assure la tracabilite des images.
Le deploiement manuel permet de controler les mises en production
et de revenir a une version precedente en cas de besoin.

## Auteur

Atika Ben Rhou

Projet academique - 2026
