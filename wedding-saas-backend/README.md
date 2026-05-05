# wedding-saas-backend (Spring Boot)

Backend MVP para el SaaS de bodas.

> Nota: en este repo se deja todo listo para usar **MariaDB + phpMyAdmin** vía **Docker Compose**, pero en este PC no hay acceso a Docker/phpMyAdmin. Al clonar en un PC con permisos/admin, podrás levantar la BD y ejecutar el backend sin cambios.

## Stack
- Java 21
- Spring Boot 3.3.3
- Spring Web + Validation
- Spring Security (pendiente de implementar JWT)
- Spring Data JPA
- Flyway (migraciones)
- MariaDB driver
- OpenAPI/Swagger (springdoc)

## Estructura
- `pom.xml` dependencias
- `src/main/java/com/weddingsaas/WeddingSaasBackendApplication.java` entrypoint
- `src/main/resources/application.yml` config base (profile `dev`)
- `src/main/resources/application-dev.yml` datasource local (MariaDB)
- `src/main/resources/db/migration/V1__init.sql` schema inicial
- `docker-compose.yml` MariaDB + phpMyAdmin

## Cómo correr (PC con Docker)
Desde `wedding-saas-backend/`:

### 1) Levantar BD + phpMyAdmin
```bash
docker compose up -d
```

- MariaDB: `localhost:3306`
- phpMyAdmin: `http://localhost:8081`
  - server: `db`
  - user: `wedding`
  - pass: `wedding`

### 2) Correr backend
En Windows:
```bat
mvnw.cmd spring-boot:run
```

En Linux/Mac:
```bash
./mvnw spring-boot:run
```

Backend: `http://localhost:8080`

Swagger UI:
- `http://localhost:8080/api/swagger`
OpenAPI JSON:
- `http://localhost:8080/api/docs`

## Configuración de BD (dev)
En `application-dev.yml`:
- DB: `wedding_saas`
- User: `wedding`
- Pass: `wedding`

Flyway corre automáticamente y aplica `V1__init.sql`.

## Próximos pasos (pendientes)
- Implementar Auth (JWT + refresh token) y CORS para Next.js + Angular.
- Implementar endpoints:
  - API pública: wedding por slug, módulos, RSVP.
  - API privada: wedding, módulos, guests.
- Seeds: planes y módulos por defecto.
