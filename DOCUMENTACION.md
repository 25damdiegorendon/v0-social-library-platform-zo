# Letras Vivas - Documentacion del Proyecto

## Biblioteca Social Literaria - Guia paso a paso

---

## INDICE

1. [Vision general del proyecto](#1-vision-general-del-proyecto)
2. [Tecnologias utilizadas](#2-tecnologias-utilizadas)
3. [Estructura del proyecto](#3-estructura-del-proyecto)
4. [Fase 1 - Configuracion inicial y sistema de diseno](#fase-1---configuracion-inicial-y-sistema-de-diseno)
5. [Fase 2 - Pagina de inicio y descubrimiento](#fase-2---pagina-de-inicio-y-descubrimiento)
6. [Fase 3 - Detalle de extracto con interpretacion y foro](#fase-3---detalle-de-extracto-con-interpretacion-y-foro)
7. [Fase 4 - Subida de extractos y dashboard del usuario](#fase-4---subida-de-extractos-y-dashboard-del-usuario)
8. [Fase 5 - Panel de administracion](#fase-5---panel-de-administracion)
9. [Fase 6 - Autenticacion (registro e inicio de sesion)](#fase-6---autenticacion-registro-e-inicio-de-sesion)
10. [Fase 7 - Sistema de temas y accesibilidad](#fase-7---sistema-de-temas-y-accesibilidad)
11. [Fase 8 - Curiosidades, footer y amigos](#fase-8---curiosidades-footer-y-amigos)
12. [Fase 9 - Filtros avanzados y etiquetas ramificadas](#fase-9---filtros-avanzados-y-etiquetas-ramificadas)
13. [Fase 10 - Subida por PDF y ramificacion del editor](#fase-10---subida-por-pdf-y-ramificacion-del-editor)
14. [Fase 11 - Sistema de recompensas](#fase-11---sistema-de-recompensas)
15. [Fase 12 - Chat de IA](#fase-12---chat-de-ia)
16. [Fase 13 - Backend Java (Spring Boot)](#fase-13---backend-java-spring-boot)
17. [Como ejecutar el proyecto](#como-ejecutar-el-proyecto)

---

## 1. Vision general del proyecto

**Letras Vivas** es una plataforma social literaria donde los usuarios pueden:

- **Subir** extractos de libros o poesia
- **Recibir** interpretaciones generadas por IA que analizan contexto historico, tematica, autor y estilo
- **Debatir** en foros ligados a cada extracto
- **Puntuar** interpretaciones con un sistema dual (comunidad + gestores de contenido)
- **Gestionar** contenidos a traves de un panel de administracion

El proyecto contempla dos zonas:
- **Zona publica**: cualquiera puede leer extractos e interpretaciones
- **Zona privada**: usuarios registrados pueden guardar, puntuar, subir y participar

---

## 2. Tecnologias utilizadas

### Frontend (Web)
| Tecnologia | Version | Proposito |
|---|---|---|
| Next.js | 16.1.6 | Framework React con App Router |
| React | 19.2.3 | Libreria de interfaz de usuario |
| TypeScript | 5.7.3 | Tipado estatico |
| Tailwind CSS | 3.4.17 | Estilos utilitarios |
| shadcn/ui | Ultima | Componentes de interfaz (Button, Dialog, Tabs, etc.) |
| Lucide React | 0.544.0 | Iconografia |
| AI SDK | 6.0.0 | Integracion con modelos de IA |
| @ai-sdk/react | 3.0.0 | Hook useChat para el chat de IA |

### Backend (Java)
| Tecnologia | Version | Proposito |
|---|---|---|
| Spring Boot | 3.2.5 | Framework backend REST |
| Java | 17+ | Lenguaje del servidor |
| Maven | - | Gestion de dependencias |

### Fuentes tipograficas
- **Lora** (Google Fonts): Fuente serif para titulos y cuerpo, evocando un ambiente literario
- **JetBrains Mono** (Google Fonts): Fuente monoespaciada para elementos tecnicos

---

## 3. Estructura del proyecto

```
letras-vivas/
|
|-- app/                          # Rutas de Next.js (App Router)
|   |-- page.tsx                  # Pagina de inicio (landing + descubrimiento)
|   |-- layout.tsx                # Layout raiz (fuentes, metadata, tema)
|   |-- globals.css               # Estilos globales y temas de color
|   |-- extracto/[id]/page.tsx    # Detalle de un extracto
|   |-- subir/page.tsx            # Formulario de subida de extractos
|   |-- dashboard/page.tsx        # Panel del usuario
|   |-- admin/page.tsx            # Panel de administracion/gestor
|   |-- amigos/page.tsx           # Lista de amigos
|   |-- recompensas/page.tsx      # Sistema de recompensas y logros
|   |-- chat-ia/page.tsx          # Chat con IA literaria
|   |-- api/chat/route.ts         # API route para el chat de IA
|
|-- components/                   # Componentes reutilizables
|   |-- site-header.tsx           # Navegacion principal del sitio
|   |-- hero-section.tsx          # Seccion hero de la pagina de inicio
|   |-- discovery-section.tsx     # Seccion de descubrimiento con filtros
|   |-- excerpt-card.tsx          # Tarjeta de extracto para listados
|   |-- interpretation-panel.tsx  # Panel de interpretacion IA desplegable
|   |-- forum-thread.tsx          # Hilo de foro/comentarios
|   |-- score-display.tsx         # Visualizacion de puntuaciones
|   |-- auth-modal.tsx            # Modal de registro/inicio de sesion
|   |-- settings-panel.tsx        # Panel flotante de apariencia (color + fuente)
|   |-- theme-provider.tsx        # Proveedor de contexto para temas
|   |-- ui/                       # Componentes base de shadcn/ui
|
|-- lib/                          # Logica y datos
|   |-- mock-data.ts              # Datos de ejemplo (extractos, usuarios, etc.)
|   |-- rewards-data.ts           # Datos del sistema de recompensas
|   |-- utils.ts                  # Utilidades (funcion cn para clases)
|
|-- backend-java/                 # Backend Java (Spring Boot)
|   |-- pom.xml                   # Dependencias Maven
|   |-- src/main/java/com/letrasvivas/
|   |   |-- LetrasVivasApplication.java   # Clase principal
|   |   |-- config/CorsConfig.java        # Configuracion CORS
|   |   |-- model/                        # Modelos de datos
|   |   |   |-- Excerpt.java
|   |   |   |-- Interpretation.java
|   |   |   |-- Comment.java
|   |   |   |-- User.java
|   |   |-- store/DataStore.java          # Almacen de datos en memoria
|   |   |-- controller/                   # Controladores REST
|   |       |-- ExcerptController.java
|   |       |-- UserController.java
|   |       |-- CommentController.java
|   |       |-- AdminController.java
|   |-- src/main/resources/
|       |-- application.yml               # Configuracion del servidor
```

---

## Fase 1 - Configuracion inicial y sistema de diseno

### Que se hizo
Se configuro el proyecto base de Next.js y se definio el sistema de diseno visual.

### Archivos creados/modificados
- `app/layout.tsx` - Configuracion de fuentes (Lora + JetBrains Mono), metadata SEO, y proveedor de tema
- `app/globals.css` - Tokens de diseno con variables CSS HSL
- `tailwind.config.ts` - Familias tipograficas personalizadas

### Decisiones de diseno
- **Paleta de color "Calido"** como tema por defecto: tonos ambar/crema (primary: `24 70% 35%`) que evocan un ambiente de biblioteca clasica
- **Tipografia Lora** (serif): elegante para lectura literaria
- **Sistema de tokens CSS**: todos los colores se definen como variables HSL en `:root` para poder cambiar temas facilmente
- **Clase utilitaria `literary-highlight`**: gradiente sutil dorado para resaltar textos literarios

### Como se implemento

1. Se reemplazo las fuentes por defecto (Geist) por Lora y JetBrains Mono usando `next/font/google`
2. Se definieron las variables CSS con la convencion HSL de shadcn/ui (background, foreground, primary, secondary, muted, accent, etc.)
3. Se configuraron las familias en `tailwind.config.ts` para que `font-sans` y `font-serif` usen Lora
4. Se actualizo el `lang="es"` en el HTML y los metadatos en espanol

---

## Fase 2 - Pagina de inicio y descubrimiento

### Que se hizo
Se construyo la pagina principal con hero, seccion de descubrimiento de extractos, y seccion explicativa de "Como funciona".

### Archivos creados
- `lib/mock-data.ts` - Datos de ejemplo con 6 extractos literarios reales, 5 usuarios y comentarios
- `components/hero-section.tsx` - Seccion hero con estadisticas y CTA
- `components/discovery-section.tsx` - Listado de extractos con filtros y busqueda
- `components/excerpt-card.tsx` - Tarjeta individual de extracto
- `components/site-header.tsx` - Navegacion principal responsive
- `app/page.tsx` - Pagina principal que une todo

### Datos de ejemplo (mock-data.ts)
Se seleccionaron textos **reales** de autores clasicos:
1. Gabriel Garcia Marquez - "Cien anos de soledad" (narrativa)
2. Pablo Neruda - "Poema 20" (poesia)
3. Jorge Luis Borges - "El Aleph" (narrativa)
4. Sor Juana Ines de la Cruz - "Redondillas" (poesia)
5. Julio Cortazar - "Rayuela" (narrativa)
6. Federico Garcia Lorca - "Romance Sonambulo" (poesia)

Cada extracto incluye: id, titulo, autor, texto, genero, etiquetas, fecha, estado, puntuaciones, conteo de comentarios/vistas, si esta destacado, e interpretacion IA completa.

### Como se implemento

1. Se definieron los tipos TypeScript: `Excerpt`, `Interpretation`, `Comment`, `User`
2. El **hero** muestra estadisticas (extractos, interpretaciones, debates, miembros) y un CTA de registro
3. La **seccion de descubrimiento** permite filtrar por genero (poesia, narrativa, ensayo, teatro), ordenar (tendencia, recientes, mejor puntuados), y buscar por texto libre
4. Las **tarjetas de extracto** muestran un preview del texto, autor, genero, puntuaciones y un link al detalle
5. La **seccion "Como funciona"** explica los 4 pasos: subir, interpretar, debatir, puntuar

---

## Fase 3 - Detalle de extracto con interpretacion y foro

### Que se hizo
Se construyo la pagina de detalle completa con el texto del extracto, la interpretacion IA desplegable, el foro de debate, y la barra lateral.

### Archivos creados
- `app/extracto/[id]/page.tsx` - Pagina dinamica de detalle
- `components/interpretation-panel.tsx` - Panel de interpretacion IA con 4 secciones
- `components/forum-thread.tsx` - Hilo de comentarios con respuestas anidadas
- `components/score-display.tsx` - Visualizacion de puntuacion dual

### Como se implemento

1. La ruta **dinamica** `[id]` recibe el ID del extracto y busca en los datos mock
2. La **interpretacion IA** se muestra en un panel con 4 secciones desplegables:
   - Contexto historico (icono Reloj)
   - Analisis tematico (icono Libro)
   - Perfil del autor (icono Pluma)
   - Analisis de estilo (icono Paleta)
3. El **foro** permite escribir comentarios y ver respuestas anidadas (con avatar, nombre, fecha, likes)
4. La **puntuacion dual** muestra dos barras: comunidad y gestores, con media combinada
5. La **barra lateral** muestra etiquetas y extractos relacionados del mismo genero

---

## Fase 4 - Subida de extractos y dashboard del usuario

### Que se hizo
Se creo el flujo de subida en 3 pasos y el panel personal del usuario.

### Archivos creados
- `app/subir/page.tsx` - Formulario de subida con pasos (metadatos -> texto -> vista previa)
- `app/dashboard/page.tsx` - Dashboard con pestanas, estadisticas y actividad

### Flujo de subida (3 pasos)
1. **Paso 1 - Metadatos**: titulo, autor, ano, genero literario, etiquetas (max 6)
2. **Paso 2 - Texto**: area de texto con contador de palabras/caracteres (minimo 20 caracteres)
3. **Paso 3 - Vista previa**: muestra como se vera el extracto publicado, con indicador de que la IA generara la interpretacion

### Dashboard del usuario
- Perfil con avatar, nombre, rol y estadisticas
- 3 pestanas: "Mis Extractos", "Guardados", "Puntuados"
- Actividad reciente y resumen de lectura
- Propuestas semanales

---

## Fase 5 - Panel de administracion

### Que se hizo
Se construyo el panel de gestion para gestores y administradores de contenido.

### Archivo creado
- `app/admin/page.tsx` - Panel completo con 4 pestanas

### Pestanas del panel
1. **Revision**: cola de extractos pendientes de aprobacion, con alertas de contenido sospechoso
2. **Contenido**: tabla completa con filtros y acciones (destacar, regenerar IA, retirar)
3. **Reportes**: lista de reportes de la comunidad con opciones de moderacion
4. **Usuarios**: gestion de roles (lector, gestor, admin) y estadisticas por usuario

---

## Fase 6 - Autenticacion (registro e inicio de sesion)

### Que se hizo
Se creo un modal de autenticacion con pestanas de login y registro, integrado en el header y el hero.

### Archivo creado
- `components/auth-modal.tsx` - Modal con formularios de login/registro

### Archivos modificados
- `components/site-header.tsx` - Botones "Entrar" y "Registrarse" en desktop y movil
- `components/hero-section.tsx` - CTA "Registrate gratis" que abre el modal
- `app/page.tsx` - Estado del modal y conexion con hero

### Caracteristicas del modal
- **Dos pestanas**: "Iniciar sesion" y "Registrarse"
- **Campos del registro**: nombre, email, contrasena (con toggle de visibilidad)
- **Opciones sociales**: botones de Google y GitHub
- **Sincronizacion**: al abrir desde "Entrar" muestra login, desde "Registrarse" muestra registro
- **Confirmacion**: mensaje de bienvenida tras enviar el formulario

### Como se implemento
1. Se uso `Dialog` de shadcn/ui como base del modal
2. Se uso `Tabs` para alternar entre login y registro
3. El estado `authTab` se sincroniza con `useEffect` al abrir el modal
4. El `SiteHeader` reemplazo el avatar estatico por botones de autenticacion

---

## Fase 7 - Sistema de temas y accesibilidad

### Que se hizo
Se implemento un sistema completo de cambio de color y tamano de fuente con 5 temas y 3 niveles de tipografia.

### Archivos creados/modificados
- `components/theme-provider.tsx` - Contexto React para gestionar tema y fuente
- `components/settings-panel.tsx` - Boton flotante con panel de configuracion
- `app/globals.css` - 5 variantes de color (CSS custom properties por data attribute)

### Temas de color disponibles
| Tema | Primary | Background | Ambiente |
|---|---|---|---|
| Calido | Ambar/marron | Crema | Biblioteca clasica |
| Oceano | Azul | Azul claro | Mar y cielo |
| Bosque | Verde | Verde claro | Naturaleza |
| Noche | Dorado | Oscuro/azul | Lectura nocturna |
| Lavanda | Violeta | Lila claro | Suave y moderno |

### Tamanos de fuente
- **Normal**: 16px base
- **Grande**: 18px base
- **Muy grande**: 20px base

### Como se implemento
1. Se creo `AppThemeProvider` con `createContext` que expone `colorTheme`, `fontSize`, `setColorTheme`, `setFontSize`
2. Se usan `data-color-theme` en el `<html>` para aplicar los colores via CSS
3. Se usan clases CSS `font-size-normal/grande/muy-grande` en el `<html>` para escalar la fuente
4. El `SettingsPanel` es un boton flotante (esquina inferior derecha) con un popup de configuracion
5. Los temas se muestran como circulos de color seleccionables y la fuente como botones de radio

---

## Fase 8 - Curiosidades, footer y amigos

### Que se hizo
Se anadio una seccion de curiosidades literarias, un pie de pagina completo, y una pagina de amigos.

### Archivos creados/modificados
- `app/page.tsx` - Seccion de curiosidades y footer mejorado
- `app/amigos/page.tsx` - Pagina de gestion de amigos
- `components/site-header.tsx` - Link a Amigos en la navegacion

### Curiosidades literarias
- 10 datos curiosos sobre autores (Garcia Marquez, Borges, Sor Juana, Cortazar, Neruda, etc.)
- Carrusel automatico cada 12 segundos con transicion de opacidad
- Indicadores de navegacion (dots) y boton de siguiente
- Animacion suave de fade in/out al cambiar

### Footer completo
- 4 columnas: Marca, Plataforma, Recursos, Legal
- Iconos de redes sociales (Twitter, GitHub, Email)
- Texto "Hecho con corazon por la comunidad literaria"
- Boton "volver arriba" con scroll suave

### Pagina de amigos
- 3 pestanas: Amigos, Solicitudes pendientes, Sugeridos
- Busqueda y filtros por rol (todos, lectores, gestores)
- Acciones: aceptar/rechazar solicitudes, agregar amigos, enviar mensaje
- Estadisticas por usuario (extractos, comentarios, fecha de union)

---

## Fase 9 - Filtros avanzados y etiquetas ramificadas

### Que se hizo
Se mejoro la seccion de descubrimiento con filtros avanzados desplegables y un sistema de etiquetas jerarquicas.

### Archivo modificado
- `components/discovery-section.tsx` - Panel de filtros avanzados completo

### Filtros avanzados
- **Panel desplegable**: se abre/cierra con boton de filtros (muestra contador de filtros activos)
- **Filtro por autor**: dropdown con todos los autores disponibles
- **Puntuacion minima**: slider de 0 a 5 con indicador visual
- **Solo destacados**: checkbox para ver solo contenido destacado
- **Boton "Limpiar filtros"**: resetea todo de una vez
- **Contador de resultados**: muestra cuantos extractos coinciden

### Etiquetas ramificadas (tag tree)
Sistema jerarquico con 4 categorias expandibles:
1. **Movimientos literarios**: realismo magico, romanticismo, boom latinoamericano, generacion del 27, renacimiento, surrealismo
2. **Temas**: amor, soledad, identidad mexicana, opresion, memoria, muerte
3. **Siglos**: XVI, XVII, XIX, XX
4. **Formas**: soneto, experimental, poesia lirica, apertura memorable, ensayo filosofico, tragedia

Cada categoria se expande con un clic y muestra las etiquetas hijas como chips seleccionables. Las etiquetas activas se muestran debajo como badges removibles.

---

## Fase 10 - Subida por PDF y ramificacion del editor

### Que se hizo
Se anadio la capacidad de subir textos desde archivos PDF y un sistema de ramificacion del editor.

### Archivo modificado
- `app/subir/page.tsx` - PDF upload zone + editor branching tools

### Subida por PDF
- **Zona de arrastrar y soltar** (drag & drop) para archivos PDF
- Limite de 10MB por archivo
- Extraccion basica de texto del PDF usando FileReader y decodificacion
- Estados visuales: vacio, cargando (spinner), completado (check verde), error
- Boton para quitar el PDF y empezar de nuevo

### Ramificacion del editor
Herramientas para crear versiones alternativas del texto:
- **"Nueva ramificacion"**: crea una copia completa del texto actual
- **"Ramificar seleccion"**: toma el texto seleccionado y lo separa como rama
- Cada rama tiene: nombre editable, texto editable, nota personal opcional
- Acciones por rama: editar, copiar texto al editor principal, eliminar
- Las ramas se incluyen en la vista previa antes de publicar

---

## Fase 11 - Sistema de recompensas

### Que se hizo
Se creo un sistema completo de gamificacion con niveles, insignias, XP y logros.

### Archivos creados
- `lib/rewards-data.ts` - Datos del sistema (niveles, insignias, historial, leaderboard)
- `app/recompensas/page.tsx` - Pagina completa de recompensas

### Sistema de niveles (10 niveles)
| Nivel | Nombre | XP minima | XP maxima |
|---|---|---|---|
| 1 | Lector Curioso | 0 | 99 |
| 2 | Explorador Literario | 100 | 299 |
| 3 | Analista en Formacion | 300 | 599 |
| 4 | Interprete Activo | 600 | 999 |
| 5 | Critico Emergente | 1000 | 1499 |
| 6 | Maestro Literario | 1500 | 2499 |
| 7 | Curador de Letras | 2500 | 3999 |
| 8 | Sabio de Textos | 4000 | 5999 |
| 9 | Voz de la Comunidad | 6000 | 9999 |
| 10 | Inmortal de las Letras | 10000 | Infinito |

### Insignias (12 insignias, 4 tiers cada una)
- **Primer Paso**: subir el primer extracto (bronce -> plata -> oro -> diamante)
- **Comentarista**: participar en debates
- **Puntuador Preciso**: calificar interpretaciones
- **Racha Literaria**: mantener actividad diaria consecutiva
- **Curador Estrella**: que tus extractos sean destacados
- Y mas...

### Tabla de acciones y XP
| Accion | XP |
|---|---|
| Subir extracto | +50 |
| Recibir comentario | +10 |
| Comentar en foro | +15 |
| Puntuar interpretacion | +5 |
| Extracto destacado | +100 |
| Racha diaria (3+ dias) | +25 |
| Subir extracto via PDF | +75 |

### Componentes de la pagina
- Tarjeta de nivel con barra de progreso XP
- Racha diaria con icono de llama
- Grid de insignias con tiers visuales (bronce/plata/oro/diamante)
- Leaderboard con top 5 usuarios
- Historial de XP ganada

---

## Fase 12 - Chat de IA

### Que se hizo
Se integro un chat con IA usando AI SDK 6 para que los usuarios puedan conversar sobre literatura.

### Archivos creados
- `app/api/chat/route.ts` - API route del servidor con streamText
- `app/chat-ia/page.tsx` - Interfaz del chat

### Configuracion del asistente IA
El modelo se configura con un prompt de sistema especializado:
- Rol: experto en literatura hispanica y universal
- Capacidades: analisis literario, contexto historico, comparacion de autores, recomendaciones
- Idioma: siempre responde en espanol
- Estilo: academico pero accesible, con citas y referencias

### Implementacion tecnica (AI SDK 6)

**Servidor** (`app/api/chat/route.ts`):
```typescript
import { streamText, convertToModelMessages } from "ai"

export async function POST(req: Request) {
  const { messages } = await req.json()
  const result = streamText({
    model: "openai/gpt-4o-mini",
    system: "Eres un asistente experto en literatura...",
    messages: await convertToModelMessages(messages),
  })
  return result.toUIMessageStreamResponse()
}
```

**Cliente** (`app/chat-ia/page.tsx`):
```typescript
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"

const { messages, sendMessage, status } = useChat({
  transport: new DefaultChatTransport({ api: "/api/chat" }),
})
```

### Puntos clave del AI SDK 6
- `convertToModelMessages()` es **async** y debe usar `await`
- `DefaultChatTransport` se importa desde `"ai"`, NO desde `"@ai-sdk/react"`
- Se usa `sendMessage()` en lugar de `append()`
- El estado es `status` ("ready" | "streaming" | "submitted" | "error"), no `isLoading`
- Los mensajes usan `parts` (array) en lugar de `content` (string)

### Caracteristicas de la interfaz
- Sugerencias rapidas pre-configuradas (analizar textos, comparar movimientos, etc.)
- Burbuja de chat con estilos diferenciados para usuario y asistente
- Indicador "Pensando..." mientras la IA responde
- Boton de nueva conversacion
- Boton para cancelar generacion en curso

---

## Fase 13 - Backend Java (Spring Boot)

### Que se hizo
Se creo un backend completo en Java con Spring Boot que replica la misma funcionalidad y datos del frontend.

### Estructura del backend

**Modelos** (POJO con getters/setters):
- `User.java`: id, name, email, avatar, role, excerptCount, commentCount, joinedAt
- `Excerpt.java`: id, title, author, text, genre, tags, scores, interpretation, etc.
- `Interpretation.java`: historicalContext, thematicAnalysis, authorProfile, styleAnalysis
- `Comment.java`: id, excerptId, userId, content, likes, replies (anidados)

**DataStore** (almacen en memoria):
- Usa `ConcurrentHashMap` para thread safety
- Se inicializa con `@PostConstruct` con los mismos 6 extractos y 5 usuarios del frontend
- Usa `AtomicInteger` para generar IDs auto-incrementales

**Controladores REST**:

| Endpoint | Metodo | Descripcion |
|---|---|---|
| `GET /api/excerpts` | GET | Listar extractos (params: genre, search, sort) |
| `GET /api/excerpts/{id}` | GET | Detalle de un extracto (incrementa vistas) |
| `POST /api/excerpts` | POST | Crear nuevo extracto |
| `GET /api/excerpts/featured` | GET | Solo extractos destacados |
| `POST /api/excerpts/{id}/rate/community` | POST | Puntuar (comunidad) |
| `POST /api/excerpts/{id}/rate/curator` | POST | Puntuar (gestor) |
| `GET /api/excerpts/{id}/comments` | GET | Comentarios de un extracto |
| `POST /api/excerpts/{id}/comments` | POST | Anadir comentario |
| `GET /api/users` | GET | Listar usuarios |
| `GET /api/users/{id}` | GET | Detalle de usuario |
| `POST /api/users` | POST | Registrar usuario |
| `PATCH /api/users/{id}/role` | PATCH | Cambiar rol |
| `GET /api/admin/excerpts` | GET | Todos los extractos (admin) |
| `GET /api/admin/excerpts/pending` | GET | Extractos pendientes |
| `PATCH /api/admin/excerpts/{id}/status` | PATCH | Cambiar estado |
| `PATCH /api/admin/excerpts/{id}/featured` | PATCH | Toggle destacado |
| `DELETE /api/admin/excerpts/{id}` | DELETE | Eliminar extracto |

**Configuracion CORS**: permite peticiones desde `http://localhost:3000`

---

## Como ejecutar el proyecto

### Frontend (Next.js)

**Requisitos**: Node.js 18+ y pnpm

```bash
# Instalar dependencias
pnpm install

# Ejecutar en modo desarrollo
pnpm dev

# La web estara en http://localhost:3000
```

**Para publicar online**: usa el boton "Publish" en v0 para desplegar en Vercel.

### Backend (Java)

**Requisitos**: JDK 17+ y Maven

```bash
# Ir a la carpeta del backend
cd backend-java

# Compilar y ejecutar
mvn spring-boot:run

# La API estara en http://localhost:8080/api/
```

### Probar la API con curl

```bash
# Listar todos los extractos
curl http://localhost:8080/api/excerpts

# Buscar por genero
curl http://localhost:8080/api/excerpts?genre=poesia

# Detalle de un extracto
curl http://localhost:8080/api/excerpts/1

# Registrar usuario
curl -X POST http://localhost:8080/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Nuevo Usuario","email":"nuevo@correo.com"}'

# Anadir comentario
curl -X POST http://localhost:8080/api/excerpts/1/comments \
  -H "Content-Type: application/json" \
  -d '{"userId":"u1","userName":"Ana Martinez","userAvatar":"AM","content":"Gran extracto!"}'
```

---

## Resumen cronologico

| Fase | Que se hizo | Archivos principales |
|---|---|---|
| 1 | Sistema de diseno (colores, fuentes, tokens) | layout.tsx, globals.css, tailwind.config.ts |
| 2 | Landing + descubrimiento de extractos | page.tsx, hero-section, discovery-section, excerpt-card, mock-data |
| 3 | Detalle de extracto + interpretacion IA + foro | extracto/[id]/page.tsx, interpretation-panel, forum-thread |
| 4 | Subida de extractos + dashboard usuario | subir/page.tsx, dashboard/page.tsx |
| 5 | Panel de administracion | admin/page.tsx |
| 6 | Autenticacion (modal login/registro) | auth-modal.tsx |
| 7 | Temas de color + tamano de fuente | theme-provider, settings-panel, globals.css (5 temas) |
| 8 | Curiosidades + footer + amigos | page.tsx (curiosidades+footer), amigos/page.tsx |
| 9 | Filtros avanzados + etiquetas jerarquicas | discovery-section.tsx |
| 10 | Subida PDF + ramificacion del editor | subir/page.tsx |
| 11 | Sistema de recompensas (XP, niveles, insignias) | rewards-data.ts, recompensas/page.tsx |
| 12 | Chat de IA (AI SDK 6) | api/chat/route.ts, chat-ia/page.tsx |
| 13 | Backend Java (Spring Boot) | backend-java/ (completo) |

---

Documento generado para el proyecto **Letras Vivas** - Biblioteca Social Literaria.
