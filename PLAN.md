# Plan de desarrollo — Wedding SaaS

## Estado actual (checkpoint MVP-001)

| Capa | Estado |
|------|--------|
| Next.js (público) | Funcional con datos mock |
| Angular (dashboard) | UI lista, auth conectada al backend |
| Spring Boot (backend) | Auth completa, schema de DB listo |
| Base de datos | Schema en Flyway (V1 + V2), sin datos reales |
| Pagos | Sin implementar |
| Storage de imágenes | Sin implementar |

---

## Fase 1 — Arrancar el entorno local (PC personal)

**Requisito previo: Docker Desktop instalado**

```bash
# 1. Levantar DB y phpMyAdmin
cd wedding-saas-backend
docker compose up -d

# 2. Insertar un usuario de prueba en phpMyAdmin (localhost:8081)
#    o via SQL:
INSERT INTO accounts (id, name) VALUES (UUID(), 'Test Account');
INSERT INTO users (id, account_id, email, password_hash, role)
VALUES (UUID(), '<account_id_anterior>', 'admin@wedding.test',
        '$2a$10$...bcrypt...', 'ADMIN');

# 3. Levantar el backend
./mvnw spring-boot:run

# 4. En otra terminal, levantar todo el frontend
bash dev.sh
```

> Nota: generar el hash BCrypt con: `htpasswd -bnBC 10 "" tuPassword | tr -d ':\n'`
> o desde la consola de Spring: `new BCryptPasswordEncoder().encode("tuPassword")`

---

## Fase 2 — API de bodas (próximo paso inmediato)

**Backend — crear estos archivos:**

```
com.weddingsaas.domain.entity/
  WeddingSite.java           ← entidad JPA de wedding_sites
  WeddingModuleConfig.java   ← entidad JPA de wedding_module_configs

com.weddingsaas.domain.repository/
  WeddingSiteRepository.java
  WeddingModuleConfigRepository.java

com.weddingsaas.wedding/
  dto/WeddingSitePublicResponse.java   ← lo que consume Next.js
  dto/WeddingSitePrivateResponse.java  ← lo que consume Angular
  WeddingService.java
  WeddingPublicController.java   ← GET /api/public/wedding-sites/{slug}
  WeddingPrivateController.java  ← GET/PUT /api/weddings/me
```

**Next.js — conectar src/lib/api.ts:**

```typescript
// Reemplazar el cuerpo de getWeddingSite() por:
const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/public/wedding-sites/${slug}`, {
  next: { revalidate: 60 }
});
if (!res.ok) return null;
return res.json();
```

**Agregar a .env.local:**
```
NEXT_PUBLIC_API_URL=http://localhost:8080
```

---

## Fase 3 — Dashboard Angular funcional

**Pantallas a conectar (en este orden):**

1. **Overview** (`GET /api/weddings/me/stats`)
   - Total invitados, confirmados, rechazados, pendientes

2. **Site** (`GET/PUT /api/weddings/me`)
   - Editar: nombres, fecha, ciudad, venue, mensaje, dress code

3. **Modules** (`GET/PUT /api/weddings/me/modules`)
   - Activar/desactivar módulos, cambiar orden

4. **Guests** (`GET/POST/DELETE /api/weddings/me/guests`)
   - Listar invitados, agregar, eliminar
   - Ver estado RSVP de cada uno

5. **Plan** (`GET /api/weddings/me/plan`)
   - Mostrar plan activo y fecha de compra

**Para cada pantalla el patrón es:**
```typescript
// 1. Crear interface del response en el service
// 2. Inyectar HttpClient, hacer el GET al inicializar
// 3. Reemplazar datos hardcodeados por los del API
// 4. En el save/submit: hacer PUT/POST y manejar error
```

---

## Fase 4 — RSVP real

**Backend:**
```
com.weddingsaas.rsvp/
  dto/RsvpRequest.java       ← { name, status, message? }
  dto/RsvpResponse.java      ← { id, createdAt }
  RsvpService.java           ← crea guest + rsvp_event
  RsvpController.java        ← POST /api/public/wedding-sites/{slug}/rsvps
```

**Flujo:**
1. El invitado envía el form de Next.js
2. Backend busca o crea el `guest` por nombre+slug
3. Crea un `rsvp_event` con el response
4. Los novios ven el RSVP en el dashboard Angular (Fase 3 - Guests)

---

## Fase 5 — Pagos (Stripe o MercadoPago)

**Backend:**
```
com.weddingsaas.payment/
  PaymentController.java     ← POST /api/payments/checkout
  WebhookController.java     ← POST /api/payments/webhook
  PaymentService.java        ← crea Purchase, activa account
```

**Flujo:**
1. Usuario elige plan en Next.js `/pricing`
2. `/checkout` llama al backend → backend crea sesión de pago
3. Redirige a Stripe/MercadoPago
4. Webhook confirma pago → backend activa la cuenta
5. Usuario recibe email con credenciales

**Pendiente definir:** Stripe (más fácil internacionalmente) vs MercadoPago (mejor para CL/LATAM)

---

## Fase 6 — Storage de imágenes

**Opciones (elegir una):**
- **Cloudflare R2** — compatible con S3, sin egress cost
- **AWS S3** — más documentación
- **Supabase Storage** — más simple de arrancar

**Backend:**
```
com.weddingsaas.storage/
  StorageService.java        ← genera presigned URL para subida directa
  StorageController.java     ← GET /api/storage/upload-url
```

**Flujo:**
1. Angular pide una presigned URL al backend
2. Sube la imagen directo al CDN (sin pasar por el backend)
3. Guarda la URL resultante en `wedding_sites.hero_image_url` o en `wedding_module_configs.config_json`

---

## Deuda técnica conocida

| Item | Prioridad | Nota |
|------|-----------|------|
| Refresh token JWT | Media | Actualmente el token expira en 24h sin renovarse |
| Manejo global de errores (Spring) | Alta | Agregar `@RestControllerAdvice` |
| Seed de planes en DB | Alta | Insertar los 3 planes (Básico, Plus, Premium) en una migración |
| Variables de entorno Angular producción | Media | Separar `environment.ts` y `environment.production.ts` |
| Tests unitarios backend | Media | Al menos AuthService y JwtService |
| `photos` table | Baja | Necesaria cuando se implemente galería real (Fase 6) |
| Tabla `message` como módulo vs columna | Baja | Decisión de arquitectura pendiente de validar con uso real |

---

## Estructura de carpetas objetivo (backend completo)

```
com.weddingsaas/
├── auth/
│   ├── dto/              ← LoginRequest, AuthResponse
│   ├── AuthController.java
│   └── AuthService.java
├── config/
│   └── SecurityConfig.java
├── domain/
│   ├── entity/           ← User, WeddingSite, WeddingModuleConfig, Guest, ...
│   └── repository/       ← JpaRepository por entidad
├── payment/
│   ├── PaymentController.java
│   ├── PaymentService.java
│   └── WebhookController.java
├── rsvp/
│   ├── dto/
│   ├── RsvpController.java
│   └── RsvpService.java
├── security/
│   ├── JwtService.java
│   └── JwtAuthenticationFilter.java
├── storage/
│   ├── StorageController.java
│   └── StorageService.java
└── wedding/
    ├── dto/
    ├── WeddingPublicController.java
    ├── WeddingPrivateController.java
    └── WeddingService.java
```
