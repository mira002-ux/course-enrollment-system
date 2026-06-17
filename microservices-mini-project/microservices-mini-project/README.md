# Microservices Mini Project

Structure initiale pour le projet d’inscription aux cours.

## Services

- eureka-server: registre des microservices
- api-gateway: porte d’entrée unique
- student-service: gestion des étudiants
- course-service: gestion des cours
- enrollment-service: gestion des inscriptions

## Ordre de lancement

1. eureka-server
2. student-service
3. course-service
4. enrollment-service
5. api-gateway

## Ports

- Eureka: 8761
- Gateway: 8080
- Student: 8081
- Course: 8082
- Enrollment: 8083
