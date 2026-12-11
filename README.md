# TP Microservices - Architecture Spring Cloud Netflix + Angular

## Structure du projet

```
tp-microservices/
├── discovery-service/   (Eureka Server - port 8761)
├── gateway-service/     (API Gateway - port 8080)
├── add-service/         (Addition - port 8081)
├── sub-service/         (Soustraction - port 8082)
├── mult-service/        (Multiplication - port 8083)
├── div-service/         (Division - port 8084)
├── composite-service/   (Composite - port 8085)
└── frontend-angular/    (Angular App - port 4200)
```

## Ordre de démarrage

1. `discovery-service` → http://localhost:8761
2. `gateway-service`
3. `add-service`, `sub-service`, `mult-service`, `div-service`, `composite-service`
4. `frontend-angular` → `npm install` puis `npm start`

## Compiler un service Spring Boot

```bash
cd add-service
mvn spring-boot:run
```

## Lancer le frontend Angular

```bash
cd frontend-angular
npm install
npm start
```

## Test

Ouvrir http://localhost:4200 — entrer deux nombres et cliquer Calculer.
