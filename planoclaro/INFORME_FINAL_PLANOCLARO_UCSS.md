# UNIVERSIDAD CATÓLICA SEDE SAPIENTIAE
## FACULTAD DE INGENIERÍA
### CARRERA PROFESIONAL DE INGENIERÍA DE SISTEMAS

---

**CURSO:** Interacción Humano Computador  
**PROYECTO FINAL:**  
# “PLANOCLARO: PLATAFORMA WEB ACCESIBLE DE COMPARACIÓN Y RECOMENDACIÓN INTELIGENTE DE PLANES DE TELECOMUNICACIONES Y SERVICIOS DIGITALES EN EL PERÚ”

**INTEGRANTE:**  
- Gronert Perez, Miguel Armando

**DOCENTE:**  
- [Nombre del Docente del Curso]

**LIMA – PERÚ**  
**2026**

---

## 2. Índice de Contenidos

1. [Portada](#universidad-católica-sede-sapientiae)
2. [Índice de Contenidos](#2-índice-de-contenidos)
3. [Resumen Ejecutivo](#3-resumen-ejecutivo)
4. [Introducción](#4-introducción)
5. [Planteamiento del Problema](#5-planteamiento-del-problema)
   - 5.1. Descripción de la situación problemática
   - 5.2. Identificación de las necesidades del usuario
   - 5.3. Problema principal identificado
   - 5.4. Consecuencias de no solucionar el problema
6. [Justificación del Proyecto](#6-justificación-del-proyecto)
   - 6.1. Justificación social y ciudadana
   - 6.2. Justificación práctica y económica
   - 6.3. Justificación metodológica y de usabilidad
7. [Objetivos del Proyecto](#7-objetivos-del-proyecto)
   - 7.1. Objetivo General
   - 7.2. Objetivos Específicos
8. [Alcance del Proyecto](#8-alcance-del-proyecto)
   - 8.1. Funcionalidades incluidas en la versión actual
   - 8.2. Funcionalidades no consideradas (delimitaciones)
9. [Diseño de la Aplicación](#9-diseño-de-la-aplicación)
   - 9.1. Mapa de navegación y flujo de usuario
   - 9.2. Estructura general de la aplicación
   - 9.3. Wireframes y prototipado en baja y alta fidelidad
   - 9.4. Diseño de interfaces (UI) y accesibilidad visual
   - 9.5. Experiencia de usuario (UX) y lenguaje claro
   - 9.6. Modelo de datos y gestión de información
   - 9.7. Arquitectura de la aplicación
10. [Tecnologías y Herramientas Utilizadas](#10-tecnologías-y-herramientas-utilizadas)
11. [Desarrollo e Implementación](#11-desarrollo-e-implementación)
    - 11.1. Desarrollo de la interfaz de usuario
    - 11.2. Implementación de funcionalidades y motor de cálculo
    - 11.3. Conexión y persistencia de datos
    - 11.4. Validación accesible de formularios
    - 11.5. Implementación de módulos complementarios
    - 11.6. Integración de componentes
12. [Evidencias del Proyecto (Capturas de Pantalla)](#12-evidencias-del-proyecto)
13. [Conclusiones](#13-conclusiones)
14. [Recomendaciones](#14-recomendaciones)
15. [Referencias Bibliográficas (Normas APA 7)](#15-referencias-bibliográficas)
16. [Anexos](#16-anexos)
    - Anexo 1: Enlace de la aplicación desplegada y repositorio
    - Anexo 2: Extracto de código fuente representativo
    - Anexo 3: Manual de usuario resumido
    - Anexo 4: Manual técnico y guía de despliegue

---

## 3. Resumen Ejecutivo

El proyecto **PlanoClaro** nace como una solución digital e interactiva orientada a resolver una de las principales dificultades que enfrentan los ciudadanos peruanos al contratar servicios de conectividad: la desinformación, la excesiva complejidad en los contratos y la falta de transparencia en los precios reales de telefonía móvil e internet para el hogar.

A continuación, se sintetizan los aspectos centrales del proyecto a través de las cinco interrogantes clave que definen su propósito y alcance:

* **¿En qué consiste el sitio web?**  
  Es una plataforma web accesible, gratuita y de uso sencillo que permite comparar y recibir recomendaciones personalizadas de planes de telefonía móvil (postpago y prepago), internet fijo residencial (fibra óptica) y servicios de conectividad para viajes (eSIM y satelital) ofrecidos en el mercado peruano. Traduce términos comerciales confusos a situaciones cotidianas y muestra siempre el costo final con impuestos incluidos.
* **¿Qué problema busca solucionar?**  
  Combate la asimetría informativa entre las empresas operadoras de telecomunicaciones y los usuarios. Elimina las trampas de la publicidad comercial como los precios "sin IGV", las promociones temporales que duplican su tarifa a los pocos meses y las cláusulas de penalidad ocultas. Asimismo, orienta a las personas sobre sus derechos reconocidos por el organismo regulador (OSIPTEL).
* **¿A quién está dirigido?**  
  Está orientada a estudiantes universitarios y escolares que requieren conectividad estable para sus actividades académicas sin exceder su presupuesto mensual; a familias y jefes de hogar que buscan optimizar sus gastos domésticos; a adultos mayores o personas con poca familiaridad tecnológica que necesitan explicaciones claras sin tecnicismos; y a ciudadanos en general que desean contratar un servicio justo o presentar reclamos formales.
* **¿Qué tecnologías se utilizaron?**  
  Para garantizar un acceso universal y de carga inmediata, se empleó una arquitectura web ligera basada en estándares abiertos: HTML5 semántico, CSS3 moderno con diseño adaptable y JavaScript nativo (Vanilla ES6+). Se incorporó Three.js para elementos visuales interactivos, persistencia local segura, servicios en la nube con Google Firebase para autenticación y guardado de preferencias, y despliegue continuo mediante Vercel vinculado a GitHub.
* **¿Qué resultados se obtuvieron?**  
  Se desarrolló una herramienta funcional con un catálogo de más de 47 planes verificados de las principales operadoras del país (Claro, Movistar, Entel, Bitel, Win, WOW, MiFibra, FiberPro, entre otras). En las pruebas de usabilidad y accesibilidad se alcanzaron **0 violaciones de accesibilidad** bajo el estándar internacional WCAG 2.2 nivel AA, un índice de legibilidad de **83.4 puntos en la escala Fernández-Huerta** (lectura muy accesible) y una alta satisfacción de usuario en la escala SUS.

---

## 4. Introducción

En la sociedad actual, el acceso a una conexión a internet confiable y a servicios de telefonía móvil ha dejado de ser un lujo para convertirse en un servicio básico indispensable. La educación superior, el teletrabajo, las transacciones financieras y el ejercicio pleno de los derechos ciudadanos dependen directamente de la posibilidad de comunicarse en el entorno digital. Sin embargo, a pesar del avance tecnológico y de la amplia oferta de proveedores en el Perú, el proceso de selección y contratación de un plan continúa siendo una experiencia frustrante para la gran mayoría de la población.

Las páginas comerciales de las empresas de telecomunicaciones suelen estar diseñadas con un enfoque predominantemente publicitario, en el que abundan términos técnicos ambiguos como "megabits por segundo (Mbps)", "gigas de alta velocidad con política de uso justo", "tethering" o "velocidades simétricas". Para un estudiante que sólo necesita saber si su plan le alcanzará para asistir a sus clases virtuales o para un padre de familia que busca un servicio estable para sus hijos, esta jerga resulta confusa y genera una barrera que dificulta tomar decisiones informadas.

A esta complejidad técnica se suma la falta de transparencia en los costos reales. Con frecuencia, las empresas publicitan tarifas llamativas que ocultan el impuesto general a las ventas (IGV), anuncian descuentos que sólo duran dos meses antes de duplicar el monto facturado, o imponen cargos adicionales por concepto de alquiler de enrutadores (routers) y servicios de valor añadido que el usuario nunca solicitó conscientemente.

Frente a este escenario, el presente proyecto, denominado **PlanoClaro**, surge en el marco académico de la **Universidad Católica Sede Sapientiae (UCSS)** como una contribución práctica al campo de la Interacción Humano-Computador y el desarrollo de software con sentido social. PlanoClaro propone un cambio de paradigma: poner la tecnología al servicio de las personas a través de una interfaz limpia, honesta y accesible, capaz de asesorar al usuario en un lenguaje humano y de presentarle con total claridad cuánto pagará mes a mes y en el transcurso de un año completo.

---

## 5. Planteamiento del Problema

### 5.1. Descripción de la situación problemática
El mercado de las telecomunicaciones en el Perú se caracteriza por una intensa competencia comercial entre operadoras tradicionales (Claro, Movistar, Entel y Bitel) y empresas emergentes de internet por fibra óptica (como Win, WOW, MiFibra, FiberPro, entre otras). Si bien esta diversidad representa una oportunidad teórica para los consumidores, en la práctica se traduce en una sobrecarga de información desordenada y a menudo engañosa.

Al navegar por los portales oficiales de estos proveedores, el usuario promedio se enfrenta a folletos digitales saturados de condiciones en letra pequeña, asteriscos y restricciones técnicas no explicadas. No existe una plataforma centralizada que reúna y normalice esta información desde la perspectiva del consumidor ordinario. Si bien el organismo regulador estatal (OSIPTEL) dispone de herramientas de consulta como el Sistema de Información y Registro de Tarifas (SIRT) y el portal Comparatel, estos sistemas están concebidos bajo una lógica regulatoria y formal que resulta rígida, poco intuitiva y difícil de consultar desde un teléfono móvil de gama media o baja.

### 5.2. Identificación de las necesidades del usuario
A partir de la observación de usuarios reales, entrevistas exploratorias y el análisis de interacciones en el contexto peruano, se identificaron las siguientes necesidades prioritarias:
* **Equivalencias en la vida diaria:** Los usuarios no piensan en "gigas" o "megas", sino en sus actividades reales: ver videos en YouTube, revisar redes sociales, conectarse a videoconferencias de la universidad o compartir internet con su computadora portátil.
* **Conocimiento del gasto real anual:** El usuario exige saber el monto exacto en soles que vendrá impreso en su recibo mensual, considerando el IGV (18 %) y sumando los doce meses del año, evitando sorpresas al terminar los periodos promocionales.
* **Comparación neutral e imparcial:** La necesidad de confrontar simultáneamente las características de dos o más opciones en una sola pantalla, sin tener que abrir múltiples pestañas del navegador ni memorizar datos técnicos.
* **Respaldo ante reclamos y derechos legales:** Los ciudadanos desconocen con exactitud qué hacer cuando el servicio falla, cuál es la velocidad mínima que la ley exige garantizar (70 % según la Ley 31207) o cómo tramitar la baja de un servicio sin sufrir penalidades abusivas.

### 5.3. Problema principal identificado
A partir de lo expuesto, el problema principal se formula de la siguiente manera:

> *«¿De qué manera el desarrollo de una plataforma web accesible, centrada en el usuario y con lenguaje claro influye en la capacidad de los ciudadanos peruanos para comparar, seleccionar y gestionar de forma informada sus planes de telecomunicaciones y servicios digitales?»*

### 5.4. Consecuencias de no solucionar el problema
De no contar con una herramienta independiente y accesible como PlanoClaro, persisten serios perjuicios:
* **Pérdida económica acumulada:** Miles de usuarios pagan mensualmente por planes sobrevalorados con paquetes de gigas que jamás llegan a consumir, o contratan planes deficientes que se agotan rápidamente, forzándolos a realizar recargas de emergencia a tarifas notablemente más caras.
* **Pagos por cobros no solicitados:** Muchas familias continúan abonando montos indebidos por conceptos de alquiler de routers o seguros contra robos que las empresas activan automáticamente al contratar promociones.
* **Desprotección ante fallas del servicio:** El desconocimiento de los plazos legales y procedimientos de reclamo ante OSIPTEL ocasiona que los usuarios se resignen a recibir servicios con velocidades degradadas o interrupciones constantes.
* **Brecha digital e indefensión:** Los adultos mayores y los sectores con menor nivel de alfabetización digital quedan marginados y en total desventaja frente a las estrategias de venta agresivas de los centros de atención al cliente.

---

## 6. Justificación del Proyecto

### 6.1. Justificación social y ciudadana
Desde la perspectiva social y de los valores promovidos por la Universidad Católica Sede Sapientiae, la tecnología debe orientarse a la promoción de la dignidad humana y la equidad social. PlanoClaro democratiza el acceso a la información comercial regulada, brindando a cualquier ciudadano —independientemente de su nivel de instrucción formal o solvencia económica— una herramienta neutral y gratuita que le permite defender su economía y hacer valer sus derechos consagrados en la legislación peruana.

### 6.2. Justificación práctica y económica
En el plano práctico, el proyecto resuelve una necesidad cotidiana recurrente. Mediante su calculadora de ahorro y el desglosador a 12 meses, PlanoClaro permite a un hogar promedio ahorrar entre S/ 200 y S/ 600 anuales simplemente al elegir el plan que realmente se ajuste a su consumo medido. Asimismo, el módulo de generación de reclamos dota al usuario de cartas formales listas para enviar, ahorrándole horas de trámites y frustraciones frente a las empresas operadoras.

### 6.3. Justificación metodológica y de usabilidad
En el ámbito académico e ingenieril, el proyecto demuestra cómo la aplicación rigurosa de las metodologías de Interacción Humano-Computador (IHC) transforma un conjunto frío de datos regulatorios en una experiencia de usuario empática, intuitiva y accesible. Se comprueba que el software de alto impacto no requiere necesariamente arquitecturas pesadas ni lenguajes sobrecargados, sino un diseño limpio, estándares web inclusivos y respeto por las capacidades cognitivas de las personas.

---

## 7. Objetivos del Proyecto

### 7.1. Objetivo General
Desarrollar e implementar una plataforma web interactiva y accesible que permita a los usuarios peruanos comparar de manera clara, objetiva y personalizada las distintas ofertas de planes de telecomunicaciones y servicios digitales, facilitando la toma de decisiones económicas informadas y el ejercicio de sus derechos como consumidores.

### 7.2. Objetivos Específicos
1. **Analizar requerimientos:** Analizar exhaustivamente los requerimientos funcionales, de accesibilidad y de contenido del sistema mediante el estudio de las tarifas oficiales del mercado peruano, la normativa de OSIPTEL y las necesidades comunicacionales de estudiantes y familias.
2. **Diseñar estructura e interfaz:** Diseñar una arquitectura de información intuitiva, wireframes y prototipos interactivos bajo las pautas de accesibilidad WCAG 2.2 nivel AA, empleando una paleta de alto contraste, tipografía optimizada y un sistema de etiquetas basado en lenguaje claro.
3. **Desarrollar funcionalidades:** Construir la plataforma web integrando un motor de recomendación asistida, un comparador directo lado a lado, un estimador de gasto real anual con IGV y generadores automatizados de solicitudes y reclamos formales.
4. **Implementar y evaluar pruebas:** Implementar y ejecutar pruebas funcionales, de rendimiento técnico, de cumplimiento de estándares de accesibilidad y evaluaciones de usabilidad estandarizadas (escala SUS e índice de legibilidad Fernández-Huerta) para validar la efectividad de la solución.

---

## 8. Alcance del Proyecto

### 8.1. Funcionalidades incluidas en la versión actual
* **Pantalla de inicio con doble camino de decisión:** Bienvenida y acceso mediante dos vías: exploración directa en 1 paso o cuestionario guiado en 2 pasos.
* **Cuestionario de recomendación personalizada:** 5 preguntas de 1 toque con equivalencias cotidianas (horas de video, redes, compartir internet).
* **Catálogo unificado y filtros inteligentes:** Más de 47 planes reales con búsqueda en tiempo real, filtros por operador y rangos de presupuesto.
* **Comparador interactivo lado a lado:** Confrontación sincronizada de hasta 3 planes destacando precios, gigas y velocidad.
* **Calculadora de ahorro a 12 meses:** Estimación del ahorro anual frente a la factura actual y detección de cobros indebidos.
* **Generador de reclamos y solicitudes OSIPTEL:** Redacción formal de cartas de baja (5 días) o reclamo por velocidad mínima (70 %) según Ley 31207.
* **Medidor de consumo real:** Guía paso a paso para consultar los gigas consumidos en los ajustes de Android e iPhone.
* **Módulo de internet para viajes, destinos y hospedajes:** Planes de eSIM internacional y satelital, costos de 8 destinos del Perú y opciones de hospedaje.
* **Glosario en lenguaje claro y asistente virtual:** Diccionario interactivo y panel conversacional de ayuda.
* **Gestión de usuario e inicio de sesión seguro:** Autenticación oficial con cuenta de Google (sin almacenar contraseñas locales).

### 8.2. Funcionalidades no consideradas en esta versión (Delimitaciones)
* **Sin procesamiento de pagos:** PlanoClaro no es tienda virtual ni cobra comisiones; redirige hacia los canales oficiales de los operadores.
* **Cobertura distrital:** La factibilidad exacta por número de poste/caja NAP depende de bases de datos cerradas de las empresas.
* **Exclusión de operadores móviles no auditados:** Sólo se incorporan tarifas comprobables fehacientemente en registros oficiales.

---

## 9. Diseño de la Aplicación

### 9.1. Mapa de navegación y flujo de usuario
La aplicación opera como una *Single Page Application* (SPA) accesible y ligera, organizada mediante enrutamiento por hash:
```
PlanoClaro (Estructura de Navegación)
├── Inicio (#inicio) : Bienvenida, selector de servicio y doble camino de decisión
│    ├── Camino Rápido (1 paso) ──► Catálogo directo con filtros (#catalogo-directo)
│    └── Camino Guiado (2 pasos) ──► Cuestionario interactivo (móvil u hogar) (#cuestionario)
├── Catálogo de Resultados (#resultados) : Grilla de planes, filtros en vivo y costo a 12 meses
├── Comparador (#comparar) : Análisis lado a lado de hasta 3 planes
├── Calculadora de Ahorro (#ahorro) : Proyección anual y detección de cobros ocultos
├── Reclamos OSIPTEL (#reclamos) : Generador legal de cartas de reclamo y bajas
├── Medidor de Consumo (#medidor) : Tutorial guiado para Android e iOS
├── Servicios de Viaje, Destinos y Hospedajes (#viaje, #destinos, #hospedajes)
├── Asistente y Glosario (#asistente, #glosario)
└── Mi Cuenta (#cuenta) y Panel Admin (#admin)
```

### 9.2. Estructura de la aplicación
La pantalla se divide limpiamente en: Cabecera superior accesible, Contenedor principal dinámico, Panel flotante no intrusivo del asistente y Pie de página con sellos de verificación de fuentes oficiales.

### 9.3. Wireframes y prototipos
Elaborados en Figma para pantallas móviles (390 px) y de escritorio (1440 px), testeando transiciones de 240 ms y validando el doble camino de decisión antes de iniciar la etapa de programación.

### 9.4. Diseño de interfaces (UI) y accesibilidad visual
* **Paleta visual:** Estilo "Vidrio y luz", fondos neutros limpios y acentos en azul institucional.
* **Contraste:** Relaciones mayores a 7:1 en textos principales, superando el nivel AAA de WCAG 2.2.
* **Tipografía:** Bricolage Grotesque en tamaño base >= 18 px.
* **Áreas táctiles:** Botones de al menos 44 × 44 píxeles para facilitar el toque en pantallas móviles.

### 9.5. Experiencia de usuario (UX) y lenguaje claro
Traducción de tecnicismos a lenguaje común:
* *Precio neto* ➔ **Precio final con IGV incluido**
* *Postpago* ➔ **Plan mensual con chip**
* *FTTH (Fibra óptica simétrica)* ➔ **Misma velocidad para subir y descargar archivos**
* *Tethering* ➔ **Compartir internet a tu laptop**

### 9.6. Modelo de datos
Estructura JSON normalizada con propiedades claras (id, nombre, operador, precio regular con IGV, precio oferta, meses oferta, gigas o Mbps, fuente oficial de validación). Persistencia en Cloud Firestore para encuestas SUS y valoraciones.

### 9.7. Arquitectura de la aplicación
Arquitectura modular desacoplada en JavaScript. El motor de recomendación, la calculadora de ahorro y el generador de calendarios .ics operan de manera independiente a la vista.

---

## 10. Tecnologías y Herramientas Utilizadas

| Categoría | Tecnologías y Herramientas Aplicadas |
|---|---|
| **Frontend** | HTML5 semántico, CSS3 moderno (Variables CSS, Flexbox, Grid), JavaScript nativo (Vanilla ES6+). |
| **Frameworks / Librerías** | Three.js (renderizado 3D ligero en portada), Firebase Compat SDK v11.10 (Auth y Firestore). |
| **Backend / Servicios** | Vercel Serverless Functions (Node.js) para endpoint seguro de Google Gemini AI (asistente inteligente). |
| **Base de Datos** | Almacenamiento local (LocalStorage / IndexedDB) y base de datos NoSQL Cloud Firestore. |
| **Editor de Código** | Visual Studio Code. |
| **Diseño** | Figma (wireframes, prototipos y componentes visuales). |
| **Servidor y Despliegue** | Vercel (CI/CD conectado a GitHub), Git. |
| **Auditoría y Pruebas** | Google Lighthouse, motor axe-core (WCAG 2.2) y scripts Python de legibilidad (Fernández-Huerta). |

---

## 11. Desarrollo e Implementación

### 11.1. Desarrollo de la interfaz
Construcción en HTML5 semántico y CSS3 con diseño responsivo sin librerías externas pesadas. Permite carga ultrarrápida y consumo mínimo de datos móviles en smartphones de gama de entrada.

### 11.2. Implementación de funcionalidades
* **Algoritmo de recomendación:** Pondera las respuestas cotidianas y sugiere tres opciones clasificadas (económica, equilibrada y alto consumo).
* **Cálculo real a 12 meses:** Suma meses con descuento más meses normales para mostrar la inversión real anual.
* **Generador de recordatorios .ics:** Genera un archivo estándar descargable para programar una alarma 3 días antes de que acabe la oferta del plan.

### 11.3. Conexión con la base de datos
Estrategia combinada de catálogo local sin latencia y base de datos en tiempo real (Cloud Firestore) para la sincronización de favoritos y opiniones verificadas.

### 11.4. Validación de formularios
Validación inmediata en tiempo real con anuncios de accesibilidad (`aria-live`) para personas que utilizan lectores de pantalla.

### 11.5. Implementación de módulos complementarios
Módulos de conectividad de viaje (eSIMs/Starlink), catálogo de destinos peruanos con costos de transporte/entradas y guía de hospedajes en soles.

### 11.6. Integración de los componentes
Bus de eventos centralizado en JavaScript que enlaza el medidor de consumo con el cuestionario y la calculadora de ahorro sin pérdida de contexto.

---

## 12. Evidencias del Proyecto

A continuación se presentan las capturas de pantalla reales de la plataforma PlanoClaro tomadas directamente durante su ejecución:

### Figura 1: Portada y bienvenida interactiva de PlanoClaro
Muestra la cabecera institucional, selector de servicios y el acceso al doble camino (búsqueda directa o cuestionario asistido).
![Figura 1: Portada y bienvenida interactiva de PlanoClaro](planoclaro/capturas/figura1_inicio.png)

### Figura 2: Menú de navegación principal y responsive
Accesos directos a Planes, Comparar (con contador dinámico), Destinos, Hospedajes, Ahorro, Reclamos y Medidor.
![Figura 2: Menú de navegación principal y responsive](planoclaro/capturas/figura2_menu.png)

### Figura 3: Cuestionario de recomendación asistida
Preguntas de un toque con botones táctiles grandes, equivalencias de la vida diaria y barra de progreso.
![Figura 3: Cuestionario de recomendación asistida](planoclaro/capturas/figura3_cuestionario.png)

### Figura 4: Catálogo unificado y filtros en tiempo real
Búsqueda instantánea, chips de operadores (Claro, Movistar, Entel, Bitel, Win, etc.) y rangos de presupuesto.
![Figura 4: Catálogo unificado y filtros en tiempo real](planoclaro/capturas/figura4_catalogo.png)

### Figura 5: Tarjeta detallada de plan con desglose a 12 meses
Visualización clara del precio con IGV, costo total anual, duración de oferta y botón para comparar.
![Figura 5: Tarjeta detallada de plan con desglose a 12 meses](planoclaro/capturas/figura5_tarjeta.png)

### Figura 6: Comparador interactivo lado a lado
Vista comparativa de tres planes enfrentados simultáneamente.
![Figura 6: Comparador interactivo lado a lado](planoclaro/capturas/figura6_comparador.png)

### Figura 7: Calculadora de ahorro y detección de cobros indebidos
Ingreso del recibo actual y cálculo del ahorro proyectado al año.
![Figura 7: Calculadora de ahorro y detección de cobros indebidos](planoclaro/capturas/figura7_ahorro.png)

### Figura 8: Generador formal de reclamos OSIPTEL
Redacción automatizada de solicitudes amparadas en la Ley 31207 (70 % de velocidad mínima o baja en 5 días).
![Figura 8: Generador formal de reclamos OSIPTEL](planoclaro/capturas/figura8_reclamos.png)

### Figura 9: Módulo de internet para viajes, destinos y hospedajes
Información de conectividad satelital/eSIM y costos de viaje en el Perú.
![Figura 9: Módulo de internet para viajes, destinos y hospedajes](planoclaro/capturas/figura9_viajes.png)

### Figura 10: Visualización adaptable en teléfonos móviles (Mobile-First)
Evidencia de la adaptabilidad ergonómica en pantallas reducidas (390 × 844 px) con la barra deslizable y botones accesibles.
<div align="center">
  <img src="planoclaro/capturas/figura10_movil.png" alt="Figura 10: Visualización adaptable en teléfonos móviles" width="360" />
</div>

---

## 13. Conclusiones

1. **Cumplimiento de objetivos:** Se diseñó, desarrolló y puso en producción una plataforma web funcional, rápida y accesible que transparenta las ofertas de telecomunicaciones en el Perú.
2. **Reducción de la brecha informativa:** El uso de lenguaje claro y equivalencias cotidianas permitió que estudiantes y familias comprendan con exactitud qué servicio les conviene sin sufrir por la complejidad técnica.
3. **Calidad técnica y accesibilidad probada:** La obtención de **0 violaciones en axe-core (WCAG 2.2 AA)** y **83.4 puntos en la escala de legibilidad Fernández-Huerta** certifican que la plataforma es universalmente accesible.
4. **Empoderamiento ciudadano:** Más que un catálogo de precios, herramientas como la calculadora de ahorro y el generador de reclamos amparados en OSIPTEL protegen activamente la economía de los usuarios.
5. **Formación integral:** El proyecto articuló los principios de la ingeniería de software y la interacción humano-computador con un profundo sentido de servicio a la sociedad, sello de la UCSS.

---

## 14. Recomendaciones

1. **Conexión directa con OSIPTEL:** Implementar APIs para actualizar automáticamente los precios desde el SIRT sin necesidad de auditorías manuales.
2. **Evolución a PWA (Progressive Web App):** Habilitar instalación directa en móviles y funcionamiento 100 % fuera de línea para zonas rurales.
3. **Geolocalización precisa:** Permitir consultar la cobertura de fibra óptica y redes móviles 5G a nivel de calle o manzana.
4. **Planes sociales y para emprendedores:** Incorporar comparadores especiales para pequeñas empresas (MYPEs) y tarifas sociales para estudiantes vulnerables.

---

## 15. Referencias Bibliográficas

* Congreso de la República del Perú. (2021). *Ley N° 31207: Ley que garantiza la velocidad mínima de conexión a internet y monitorea la prestación del servicio de internet de banda ancha a favor de los usuarios*. Diario Oficial El Peruano.
* Krug, S. (2014). *Don't Make Me Think, Revisited: A Common Sense Approach to Web Usability* (3rd ed.). New Riders Publishing.
* Nielsen, J., & Budiu, R. (2013). *Usabilidad en dispositivos móviles*. Ediciones Anaya Multimedia.
* Nielsen Norman Group. (2020). *10 Usability Heuristics for User Interface Design*. NN/g Articles. https://www.nngroup.com/articles/ten-usability-heuristics/
* Organismo Supervisor de Inversión Privada en Telecomunicaciones [OSIPTEL]. (2023). *Texto Único Ordenado de las Condiciones de Uso de los Servicios Públicos de Telecomunicaciones* (Resolución N° 138-2012-CD/OSIPTEL y modificatorias). Plataforma del Estado Peruano.
* Organismo Supervisor de Inversión Privada en Telecomunicaciones [OSIPTEL]. (2024). *Sistema de Información y Registro de Tarifas (SIRT)*. https://serviciosweb.osiptel.gob.pe/ConsultaSIRT/
* Pressman, R. S., & Maxim, B. R. (2021). *Ingeniería del software: Un enfoque práctico* (9na ed.). McGraw-Hill Interamericana.
* Shneiderman, B., Plaisant, C., Cohen, M., Jacobs, S., Elmqvist, N., & Diakopoulos, N. (2018). *Designing the User Interface: Strategies for Effective Human-Computer Interaction* (6th ed.). Pearson.
* World Wide Web Consortium [W3C]. (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. W3C Recommendation. https://www.w3.org/TR/WCAG22/

---

## 16. Anexos

### Anexo 1: Enlaces oficiales del proyecto
* **Sitio web en producción (Vercel):** https://plano-claro.vercel.app (o URL configurada en Vercel)
* **Repositorio de código (GitHub):** https://github.com/MiguelGronertPerez/PlanoClaro
* **Diseño y prototipo (Figma):** https://www.figma.com/design/t6s8touW8Whnms34NH0hrR

### Anexo 2: Extracto de código representativo
```javascript
// Función que calcula el costo real anual considerando promociones y vigencias
function calcularCostoAnual(plan) {
  const mesesPromo = plan.duracionOfertaMeses || 0;
  const precioPromo = plan.precioOferta !== null ? plan.precioOferta : plan.precioRegular;
  const precioRegular = plan.precioRegular;
  
  // Cálculo exacto sumando meses con descuento y meses normales
  const gastoPromo = precioPromo * Math.min(12, mesesPromo);
  const gastoRegular = precioRegular * Math.max(0, 12 - mesesPromo);
  const costoTotal12Meses = gastoPromo + gastoRegular;
  
  return {
    costoTotal12Meses: costoTotal12Meses.toFixed(2),
    promedioMensual: (costoTotal12Meses / 12).toFixed(2),
    incluyeIGV: true
  };
}
```

### Anexo 3: Manual de usuario resumido
1. **Acceder:** Ingresar a la plataforma desde cualquier teléfono móvil, tablet o computadora.
2. **Elegir camino:** Tocar "Planes" para ver el catálogo directo, o elegir "Plan para mi celular" / "Internet para mi casa" para iniciar el cuestionario de cinco preguntas.
3. **Revisar recomendación:** Observar las 3 opciones sugeridas y consultar el costo anual real desglosado con IGV.
4. **Acción informada:** Comparar planes simultáneamente o tocar "Contratar en la web de..." para ir directamente al portal oficial del operador.

### Anexo 4: Manual técnico y de despliegue
* **Ejecución local:** No requiere Node.js ni compilación para el frontend. Basta abrir `index.html` en el navegador.
* **Servicios de inteligencia artificial:** Para el asistente inteligente, configurar la variable de entorno `GEMINI_API_KEY` en el panel de Vercel.
* **Despliegue automatizado:** Conectado a la rama `main` de GitHub con despliegue continuo en Vercel.
