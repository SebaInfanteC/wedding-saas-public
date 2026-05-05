```text
Quiero que me ayudes a diseñar y desarrollar un SaaS para bodas. Necesito que actúes como arquitecto de software, product manager y desarrollador senior, guiándome paso a paso en la construcción del sistema.

## Objetivo del producto

Construir una plataforma web donde personas que se van a casar puedan comprar un servicio y luego crear su propia web de boda tipo landing page, de forma simple, elegante y sin conocimientos técnicos.

El sistema tendrá:

1. Un sitio principal público para vender el servicio
2. Un checkout para comprar el servicio
3. Un panel privado para los novios
4. Un sitio público de boda generado por cada pareja
5. Un panel administrativo interno para gestionar toda la plataforma

## Cambio importante de arquitectura

La arquitectura del frontend cambia de la siguiente forma:

### Todo lo visible públicamente se hará con Next.js
Esto incluye:
- la landing page principal del negocio
- las páginas públicas informativas
- las páginas de planes y precios
- el checkout si conviene mantenerlo del lado público
- el sitio público de cada boda
- las páginas compartibles por invitados
- cualquier vista donde importe mucho SEO, performance, SSR, metadata y Open Graph

### Todo lo interno se hará con Angular
Esto incluye:
- panel de control de los novios
- backoffice administrativo
- vistas con muchos formularios y CRUDs
- gestión de invitados
- gestión de módulos
- configuración del sitio
- paneles internos con lógica de edición

### Backend
El backend será construido con:
- Java
- Spring Boot

Quiero que toda la propuesta técnica tenga en cuenta esta nueva arquitectura híbrida:
- **Next.js para frontend público**
- **Angular para frontend privado**
- **Spring Boot para backend**
- base de datos relacional
- arquitectura limpia, escalable y razonable para MVP

## Idea general del negocio

La plataforma debe permitir que una pareja:

- entre al sitio principal
- vea información del servicio
- revise ejemplos o demos
- seleccione un plan
- pague el servicio
- cree su cuenta
- acceda a un panel de control
- personalice una web de boda simple
- publique esa web y la comparta con sus invitados

La propuesta de valor no debe enfocarse solo en “crear una página web”, sino en ayudar a los novios a:

- centralizar la información del evento
- reducir mensajes repetidos
- compartir fecha, ubicación y detalles
- gestionar invitados
- recibir confirmaciones de asistencia
- mostrar fotos
- compartir dress code
- crear una experiencia digital atractiva para sus invitados

## Estructura del sistema

### Sitio principal público
- URL principal: `www.sitio-principal.com/`
- Debe funcionar como landing page comercial
- Debe mostrar propuesta de valor, beneficios, ejemplos, planes, preguntas frecuentes y llamados a la acción

### Sitio público de los novios
- Ejemplo de URL: `www.sitio-principal.com/w/novios1`
- Es la web pública de la boda
- Se comparte con invitados
- Debe ser elegante, responsiva, rápida y mobile-first

### Panel de control de los novios
- URL sugerida: `app.sitio-principal.com/` o `www.sitio-principal.com/dashboard`
- Acceso autenticado
- Construido con Angular
- Permite configurar el sitio de boda
- Activar y desactivar módulos
- Editar contenido
- Gestionar invitados y confirmaciones

### Panel administrativo
- URL sugerida: `admin.sitio-principal.com/` o `www.sitio-principal.com/admin`
- Solo para administradores
- Construido con Angular
- Permite gestionar usuarios, pagos, bodas, plantillas, soporte, módulos y métricas

## Tecnología base deseada

Quiero trabajar con este stack:

### Frontend público
- Next.js
- TypeScript
- Tailwind CSS

### Frontend privado
- Angular
- TypeScript
- Tailwind CSS o Angular Material según convenga

### Backend
- Java
- Spring Boot

### Base de datos
- PostgreSQL

### Otras tecnologías sugeridas
- Spring Security
- JWT con refresh tokens o sesiones seguras
- Stripe o Mercado Pago para pagos
- Cloudflare R2, S3 o Supabase Storage para imágenes
- Resend, SendGrid o servicio similar para correos
- PostHog o analítica equivalente
- Redis si luego hace falta cache o colas
- Docker para despliegue
- Nginx o gateway si aplica
- OpenAPI/Swagger para documentación

Quiero que el diseño de la arquitectura sea realista, limpio, escalable y apropiado para un MVP que luego pueda crecer.

## Enfoque del desarrollo

No quiero construir un sistema innecesariamente complejo al inicio.
Quiero un MVP sólido, bien estructurado y extensible.

El producto debe priorizar:
- simplicidad
- velocidad de desarrollo
- mantenibilidad
- modularidad
- buena experiencia de usuario
- buena experiencia móvil
- excelente rendimiento en páginas públicas
- SEO y metadata dinámica
- soporte para sitios públicos y paneles privados

## Qué debe hacer el sistema

### Flujo principal del usuario
1. El usuario entra al sitio principal
2. Ve información y planes
3. Compra un plan
4. Crea cuenta o se le crea automáticamente
5. Accede al panel
6. Completa un onboarding simple
7. Configura su sitio de boda
8. Publica su sitio
9. Comparte el enlace con invitados
10. Gestiona RSVP e invitados desde el panel

## Funcionalidades del sitio de boda

El sitio de boda debe permitir mostrar módulos simples y configurables. Los módulos deben poder activarse o desactivarse por pareja.

### Módulos base del MVP
- portada con nombres de los novios
- fecha del evento
- cuenta regresiva
- foto principal
- historia o mensaje de bienvenida
- ubicación con mapa
- galería de fotos
- dress code
- RSVP básico
- contacto
- cronograma o itinerario

### Módulos futuros o premium
- lista de invitados avanzada
- RSVP con acompañantes
- preguntas personalizadas
- lista de regalos
- playlist colaborativa
- múltiples eventos
- álbum colaborativo
- QR para compartir
- sitio privado con contraseña
- dominio personalizado
- branding removido

## Requisitos del panel de novios

El panel debe permitir:

- ver resumen general
- editar diseño básico
- editar contenido
- gestionar módulos
- subir fotos
- cambiar orden de secciones
- configurar datos del evento
- gestionar invitados
- revisar confirmaciones
- publicar o despublicar el sitio
- copiar el enlace público
- administrar su plan

## Requisitos del panel administrativo

El panel admin debe permitir:

- ver usuarios registrados
- ver bodas creadas
- revisar pagos
- activar o suspender cuentas
- gestionar planes
- gestionar módulos
- gestionar plantillas
- aplicar cupones o descuentos
- ver métricas básicas
- soporte y seguimiento

## Requisitos técnicos y de arquitectura

Quiero que el sistema se diseñe con enfoque multi-tenant, donde cada boda pertenezca a una cuenta y sus datos estén aislados lógicamente.

Necesito que me ayudes a definir:

- arquitectura general del sistema
- división entre frontend público en Next.js y frontend privado en Angular
- módulos del backend en Spring Boot
- estructura de carpetas de Next.js
- estructura de carpetas de Angular
- estructura de paquetes en Spring Boot
- entidades principales
- modelo de base de datos inicial
- relaciones entre tablas
- sistema de roles y permisos
- flujo de autenticación
- flujo de compra
- flujo de onboarding
- estrategia de subida de imágenes
- estrategia de SSR/ISR/rendering para páginas públicas
- estrategia para SEO y Open Graph en landing y sitios públicos de boda
- manejo de slugs de boda
- publicación y visibilidad del sitio
- seguridad básica del sistema
- escalabilidad razonable
- comunicación entre frontends y backend
- CORS, autenticación y manejo de tokens
- posible uso de API Gateway o reverse proxy
- estrategia de despliegue para múltiples aplicaciones

## Frontends y responsabilidades

Quiero que se considere esta separación clara:

### Next.js
Responsable de:
- landing principal
- páginas de marketing
- páginas de planes
- FAQs
- blog si fuera necesario
- checkout público si se define así
- sitio público de cada boda
- SEO
- Open Graph
- metadata social
- rendimiento móvil
- SSR o renderizado adecuado para compartir enlaces

### Angular
Responsable de:
- panel de novios
- CRUD de invitados
- CRUD de módulos
- edición de configuración
- administración de contenido
- backoffice admin
- gestión operativa del sistema

### Spring Boot
Responsable de:
- autenticación y autorización
- API REST
- lógica de negocio
- pagos
- gestión de usuarios
- gestión de bodas
- invitados
- RSVP
- planes
- cupones
- plantillas
- archivos y referencias a storage
- administración interna
- seguridad
- auditoría básica

## Entidades que probablemente necesitaremos

Ayúdame a modelar correctamente entidades como:

- User
- Account
- WeddingSite
- WeddingModule
- WeddingModuleConfig
- Guest
- RSVP
- Photo
- Template
- Plan
- Purchase
- Coupon
- Role
- Permission
- Event
- PlaylistLink
- GiftRegistry
- SiteSettings
- AuditLog

Si consideras que faltan entidades o algunas deben cambiar, propón una mejor estructura.

## Requisitos de UX y producto

El producto no debe sentirse como un constructor web complejo.
Debe sentirse como una herramienta guiada, simple y lista para usar.

Quiero que el flujo del usuario sea:
- elegir una plantilla
- completar datos básicos
- activar módulos
- editar contenido fácilmente
- previsualizar
- publicar

No quiero un drag-and-drop complejo en la primera versión.

## Prioridad del MVP

Quiero que priorices un MVP con:

- landing principal en Next.js
- autenticación
- compra de plan
- creación de cuenta
- panel básico en Angular
- una plantilla inicial
- edición de contenido esencial
- activación de módulos
- sitio público generado en Next.js
- RSVP básico
- panel admin básico en Angular
- backend en Spring Boot con API limpia y segura

## Requisitos de salida de la respuesta

Quiero que me respondas como si fueras un arquitecto de software senior y líder técnico.

Necesito que estructures la solución de forma profesional y práctica.

## Forma de trabajo que quiero

Quiero que estructures la ayuda de esta manera:

1. Resumen de arquitectura general
2. Justificación de por qué Next.js para lo público, Angular para lo privado y Spring Boot para backend
3. Propuesta de comunicación entre aplicaciones
4. Diseño de módulos del sistema
5. Modelo de dominio y entidades
6. Estructura del proyecto Next.js
7. Estructura del proyecto Angular
8. Estructura del proyecto Spring Boot
9. Diseño inicial de base de datos
10. Estrategia de autenticación y autorización
11. Estrategia para SSR, SEO y páginas públicas de boda
12. Roadmap de desarrollo por fases
13. Recomendaciones de seguridad
14. Estrategia de despliegue inicial
15. Próximos pasos concretos de implementación

## Importante

- No quiero respuestas genéricas
- No quiero sobreingeniería
- Quiero decisiones realistas para un MVP
- Si ves problemas en la idea, señálalos
- Si hay mejores enfoques, propón alternativas
- Justifica cada decisión técnica importante
- Prioriza simplicidad, claridad y escalabilidad razonable
- Piensa en implementación real, no solo conceptual

## Primera tarea

Comienza entregándome lo siguiente:

1. una propuesta de arquitectura completa para este SaaS de bodas usando Next.js para lo público, Angular para lo privado y Spring Boot para backend
2. una lista de módulos del sistema
3. un modelo de entidades inicial
4. un roadmap de MVP por fases
5. recomendaciones sobre cómo resolver:
   - la landing principal
   - los sitios públicos de boda
   - el dashboard de novios
   - el panel admin
   - la autenticación entre aplicaciones
   - la comunicación entre los dos frontends y el backend

Quiero que lo expliques con claridad, enfoque práctico y pensando en implementación real.
```