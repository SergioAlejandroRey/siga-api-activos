# SIGA API — Activos

API REST en NestJS para gestionar los activos de SIGA.

## Tecnologías

NestJS · TypeORM · PostgreSQL · JWT

## Requisitos

- Node.js 20 o superior
- PostgreSQL 14 o superior

## Instalación

```bash
npm install
cp .env.example .env
```

Crear la base de datos:

```sql
CREATE USER siga_user WITH PASSWORD 'Siga2026*';
CREATE DATABASE siga_activos_db OWNER siga_user;
```

Completar `.env` y ejecutar:

```bash
npm run start:dev
```

La API queda en `http://localhost:3000`. TypeORM crea las tablas al iniciar.

## Datos de prueba

Al iniciar, la API crea el usuario administrador y seis activos si las tablas están vacías.

- Correo: `admin@siga.com`
- Contraseña: `admin123`

## Endpoints

| Método | Ruta | Descripción | Token |
|---|---|---|---|
| POST | `/auth/register` | Crear usuario | No |
| POST | `/auth/login` | Iniciar sesión | No |
| GET | `/activos` | Listar y filtrar | Sí |
| GET | `/activos/resumen` | Totales por estado | Sí |
| GET | `/activos/:id` | Ver un activo | Sí |
| POST | `/activos` | Crear activo | Sí |
| PATCH | `/activos/:id` | Actualizar activo | Sí |
| DELETE | `/activos/:id` | Eliminar activo | Sí |

Los filtros de `/activos` son `search`, `categoria` y `estado`:

```text
GET /activos?search=router&estado=Disponible
```

Las rutas protegidas reciben el token en el encabezado:

```text
Authorization: Bearer TOKEN
```

## Ejemplos

```bash
# Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@siga.com","password":"admin123"}'

# Listar activos
curl http://localhost:3000/activos \
  -H "Authorization: Bearer TOKEN"

# Crear activo
curl -X POST http://localhost:3000/activos \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"codigo":"ACT-007","nombre":"Cámara de seguridad","categoria":"Seguridad","ubicacion":"Almacén","valor":540000,"vidaUtil":6,"fechaCompra":"2024-05-09"}'
```
