# Plan de Comercialización — erty

> Plataforma de recolección de feedback para sitios web y aplicaciones.

---

## 1. Resumen Ejecutivo

**erty** es una plataforma ligera y self-hosted que permite a cualquier empresa, startup o desarrollador recoger feedback de sus usuarios mediante un widget embebible que se instala con una sola línea de código.

**Mercado objetivo**: Hay más de 200 millones de sitios web activos. Toda empresa digital necesita escuchar a sus usuarios. Las alternativas actuales (Canny, UserVoice, Hotjar) cuestan entre $400 y $1,500/mes, dejando fuera a millones de negocios pequeños y medianos.

**Propuesta de valor**: "Recoge feedback de tus usuarios en 2 minutos. Sin complicaciones. Sin suscripciones caras."

---

## 2. Análisis del Mercado

### 2.1 Tamaño del Mercado

| Segmento | Tamaño estimado |
|---|---|
| Mercado global de Customer Feedback Management | $16.8B (2026) |
| Tasa de crecimiento anual (CAGR) | ~14.5% |
| Empresas SaaS globales (clientes potenciales directos) | 30,000+ |
| Sitios web con más de 1,000 visitas/mes | 12+ millones |
| Startups creadas por año (globalmente) | 300+ millones (según GEM) |

### 2.2 Competidores Directos

| Competidor | Precio mínimo | Debilidad principal |
|---|---|---|
| **Canny** | $400/mes | Caro para startups y PYMEs |
| **UserVoice** | $699/mes | Complejo, enfocado en enterprise |
| **Nolt** | $25/mes | Solo feature requests, sin bugs |
| **Fider** | Gratis (open source) | Sin widget embebible, solo portal |
| **Hotjar** | $32/mes | Feedback es solo una feature secundaria |

### 2.3 Ventaja Competitiva de erty

1. **Precio imbatible**: Gratis self-hosted / desde $9/mes en cloud
2. **Simplicidad radical**: 1 script tag vs SDKs complejos
3. **Propiedad de datos**: Self-hosted = GDPR nativo, sin depender de terceros
4. **Ligero**: SQLite, sin infraestructura pesada
5. **Open core**: Código abierto genera confianza y comunidad

---

## 3. Modelo de Negocio

### 3.1 Estrategia: Open Core + SaaS

El código base es open source (MIT). Se monetiza mediante:

```
┌──────────────────────────────────────────────────────────┐
│                    INGRESOS erty                         │
│                                                          │
│   ┌─────────┐   ┌──────────┐   ┌─────────────────────┐  │
│   │  SaaS   │   │ Licencia │   │  Servicios Pro      │  │
│   │ Cloud   │   │ Enterprise│   │  (soporte/custom)   │  │
│   │  70%    │   │   20%    │   │       10%           │  │
│   └─────────┘   └──────────┘   └─────────────────────┘  │
└──────────────────────────────────────────────────────────┘
```

### 3.2 Planes de Precio (SaaS Cloud)

| Plan | Precio | Incluye |
|---|---|---|
| **Starter** (Gratis) | $0/mes | 1 proyecto, 100 feedback/mes, 1 usuario admin |
| **Pro** | $19/mes | 5 proyectos, feedback ilimitado, 5 usuarios, integraciones (Slack, email), widget personalizable, exportación CSV |
| **Business** | $49/mes | Proyectos ilimitados, feedback ilimitado, usuarios ilimitados, webhooks, API completa, soporte prioritario, dominio personalizado |
| **Enterprise** | $149/mes | Todo Business + SSO/SAML, SLA 99.9%, soporte dedicado, on-premise opcional, facturación personalizada |

### 3.3 Proyección de Ingresos (Año 1-3)

**Escenario conservador:**

| Métrica | Mes 6 | Mes 12 | Mes 24 | Mes 36 |
|---|---|---|---|---|
| Usuarios Starter (gratis) | 500 | 2,000 | 8,000 | 20,000 |
| Clientes Pro ($19) | 25 | 100 | 400 | 1,000 |
| Clientes Business ($49) | 5 | 30 | 120 | 350 |
| Clientes Enterprise ($149) | 0 | 5 | 20 | 50 |
| **MRR (Monthly Recurring Revenue)** | **$720** | **$4,120** | **$16,480** | **$44,600** |
| **ARR (Annual Recurring Revenue)** | **$8,640** | **$49,440** | **$197,760** | **$535,200** |

**Tasa de conversión estimada**: Free → Paid = 5-7% (estándar SaaS freemium)

---

## 4. Estrategia de Go-To-Market

### 4.1 Fase 1: Lanzamiento y Tracción Inicial (Meses 1-3)

**Objetivo**: 500 usuarios gratuitos, 25 clientes de pago.

#### Acciones:

**A) Lanzamiento en plataformas de descubrimiento**
- [ ] Product Hunt (preparar assets: video demo 1min, screenshots, tagline)
- [ ] Hacker News (Show HN: erty - Open source feedback widget)
- [ ] Reddit: r/SaaS, r/startups, r/webdev, r/selfhosted, r/opensource
- [ ] Indie Hackers (post detallado sobre el proceso de construcción)
- [ ] BetaList
- [ ] AlternativeTo (como alternativa a Canny, UserVoice)
- [ ] Dev.to / Hashnode (artículo técnico)

**B) SEO desde el día 1**
- [ ] Landing page optimizada para: "feedback widget", "user feedback tool", "canny alternative", "open source feedback"
- [ ] Blog con artículos:
  - "Por qué necesitas recoger feedback de tus usuarios"
  - "Canny vs erty: Comparativa completa"
  - "Cómo instalar un widget de feedback en 2 minutos"
  - "Las mejores herramientas de feedback en 2026"

**C) GitHub como canal de distribución**
- [ ] README pulido con badges, GIFs del widget funcionando
- [ ] Etiquetar con topics relevantes: feedback, widget, self-hosted
- [ ] Solicitar estrellas en comunidades de open source
- [ ] Crear issues etiquetados "good first issue" para atraer contributors

### 4.2 Fase 2: Crecimiento Orgánico (Meses 4-9)

**Objetivo**: 2,000 usuarios, 130 clientes de pago, $4K MRR.

#### Acciones:

**A) Content Marketing (SEO a largo plazo)**
- [ ] Publicar 2-3 artículos/semana en blog propio
- [ ] Crear comparativas: "erty vs Canny", "erty vs UserVoice", "erty vs Hotjar Feedback"
- [ ] Guías prácticas: "Cómo mejorar tu producto con feedback", "User Feedback Best Practices"
- [ ] Templates y recursos gratuitos (plantillas de encuestas, frameworks de priorización)

**B) Integraciones como canal de crecimiento**
- [ ] Integración con Slack (notificaciones de nuevo feedback)
- [ ] Integración con email (notificaciones + respuestas)
- [ ] Webhook genérico (conectar con Zapier, Make, n8n)
- [ ] Plugin WordPress
- [ ] Paquete npm para React/Vue/Angular
- [ ] Publicar en marketplaces: Slack App Directory, WordPress Plugin Directory

**C) Partnerships estratégicos**
- [ ] Contactar agencias de desarrollo web (ofrecerles plan de reseller: 30% comisión)
- [ ] Contactar incubadoras/aceleradoras para ser "herramienta recomendada"
- [ ] Programa de afiliados: 20% recurrente por referido

**D) Comunidad**
- [ ] Servidor de Discord para usuarios y contributors
- [ ] Newsletter mensual con tips de product management + novedades de erty
- [ ] Showcase: destacar empresas que usan erty

### 4.3 Fase 3: Escalado (Meses 10-18)

**Objetivo**: 8,000 usuarios, 540 clientes de pago, $16K+ MRR.

#### Acciones:

**A) Publicidad pagada (una vez validado el CAC)**
- [ ] Google Ads: keywords "feedback tool", "canny alternative", "user feedback widget"
- [ ] Retargeting en redes sociales a visitantes de la web
- [ ] Sponsoring de newsletters tech (TLDR, Bytes, Console.dev)
- [ ] Sponsoring de podcasts de startups/SaaS

**B) Ventas outbound (para Enterprise)**
- [ ] Identificar empresas SaaS medianas (50-500 empleados) que usan competidores caros
- [ ] Cold email personalizado mostrando ahorro vs Canny/UserVoice
- [ ] LinkedIn outreach a Product Managers y CTOs
- [ ] Ofrecer migración gratuita desde Canny/UserVoice

**C) Producto como motor de crecimiento (Product-Led Growth)**
- [ ] "Powered by erty" en el widget del plan gratuito (enlace a la web)
- [ ] Programa de referidos: "Invita a un amigo y recibe 1 mes gratis"
- [ ] Onboarding interactivo que guíe al primer feedback en <5 minutos
- [ ] Templates pre-configurados por industria (ecommerce, SaaS, educación)

---

## 5. Estrategia de Ventas

### 5.1 Embudo de Conversión

```
Visitante web/GitHub → Registro gratuito → Instala widget → Recibe primer feedback
                                                                      │
                                                          ┌───────────┴───────────┐
                                                          │  MOMENTO "AJÁ"       │
                                                          │  (ve feedback real    │
                                                          │   de sus usuarios)    │
                                                          └───────────┬───────────┘
                                                                      │
                                             Alcanza límite del plan gratuito
                                                                      │
                                                              Upgrade a Pro
                                                                      │
                                                    Crece el equipo / necesita más
                                                                      │
                                                          Upgrade a Business
```

### 5.2 Métricas Clave a Seguir

| Métrica | Objetivo Mes 12 |
|---|---|
| **CAC** (Coste de Adquisición de Cliente) | < $50 |
| **LTV** (Lifetime Value) | > $500 |
| **LTV/CAC ratio** | > 3x |
| **Churn mensual** | < 5% |
| **Time to Value** (registro → primer feedback) | < 10 minutos |
| **Tasa de conversión Free → Paid** | 5-7% |
| **NPS de erty** | > 50 |

### 5.3 Triggers de Upgrade (automatizados)

Enviar emails automáticos cuando:
1. El usuario alcanza el 80% de su límite de feedback mensual
2. El usuario intenta crear un segundo proyecto (plan Starter solo permite 1)
3. El usuario intenta invitar a un compañero de equipo
4. El usuario lleva 14 días activo y ha recibido +20 feedbacks
5. El usuario busca exportar datos o usar la API

---

## 6. Estrategia de Marketing

### 6.1 Posicionamiento

**Tagline principal**: "El feedback de tus usuarios, en 2 minutos."

**Mensajes secundarios**:
- "La alternativa open source a Canny y UserVoice"
- "Instala con una línea. Recoge feedback para siempre."
- "Tus datos, tu servidor, tu precio."

**Tono de marca**: Directo, sin bullshit, técnico pero accesible, cercano.

### 6.2 Canales de Marketing (por prioridad)

| Canal | Inversión | ROI esperado | Prioridad |
|---|---|---|---|
| SEO / Blog | Bajo (tiempo) | Alto (largo plazo) | Alta |
| Product Hunt / HN | Gratis | Alto (spike inicial) | Alta |
| GitHub / Open Source | Gratis | Alto (confianza) | Alta |
| Integraciones / Marketplaces | Medio (tiempo) | Alto | Alta |
| Twitter/X tech community | Bajo | Medio | Media |
| Newsletter sponsoring | $500-2K/mes | Medio | Media |
| Google Ads | $1-3K/mes | Medio (una vez validado) | Media |
| YouTube tutorials | Bajo (tiempo) | Medio-Alto | Media |
| Cold email outbound | Bajo | Medio (para Enterprise) | Baja (fase 3) |
| Conferencias tech | Alto | Bajo-Medio | Baja |

### 6.3 Content Calendar (Primeras 4 Semanas)

| Semana | Contenido | Canal |
|---|---|---|
| **S1** | Lanzamiento en Product Hunt + Show HN | PH, HN |
| **S1** | "Construimos erty: alternativa open source a Canny" | Indie Hackers, Dev.to |
| **S1** | Thread de lanzamiento | Twitter/X |
| **S2** | "Cómo recoger feedback de usuarios en tu web (guía)" | Blog + SEO |
| **S2** | Video demo de 2 minutos: setup completo | YouTube, Twitter |
| **S2** | Post en r/selfhosted y r/webdev | Reddit |
| **S3** | "Canny vs erty: Comparativa honesta" | Blog + SEO |
| **S3** | "5 errores al recoger feedback de usuarios" | Blog + newsletter |
| **S4** | Case study del primer cliente | Blog + Twitter |
| **S4** | Tutorial: "Integrar erty con Slack en 5 minutos" | Blog + YouTube |

---

## 7. Roadmap de Producto (orientado a ventas)

### 7.1 Features por Fase

**v1.0 — MVP (ya construido)**
- [x] Widget embebible personalizable
- [x] Panel de administración con filtros y stats
- [x] Gestión de proyectos y API keys
- [x] Exportación CSV
- [x] Multi-idioma (EN/ES)
- [x] Docker deployment

**v1.1 — Quick Wins (Mes 1-2)**
- [ ] Notificaciones por email al recibir feedback
- [ ] Screenshot automático adjunto al feedback
- [ ] Temas del widget (light/dark/auto)
- [ ] Más idiomas (FR, PT, DE)

**v1.2 — Integraciones (Mes 2-4)**
- [ ] Slack integration (notificaciones en canal)
- [ ] Webhook genérico (conectar con Zapier/Make)
- [ ] Plugin WordPress
- [ ] Paquete npm (@erty/react, @erty/vue)

**v2.0 — Features Pro (Mes 4-8)**
- [ ] Encuestas NPS/CSAT embebidas
- [ ] Votación pública de feature requests (roadmap público)
- [ ] Etiquetas personalizadas
- [ ] Notas internas del equipo en cada feedback
- [ ] Auto-respuestas configurables
- [ ] Métricas avanzadas y dashboards personalizables

**v3.0 — Enterprise (Mes 8-12)**
- [ ] SSO / SAML
- [ ] Roles y permisos granulares
- [ ] API pública completa con rate limiting
- [ ] White-label (sin branding erty)
- [ ] On-premise con soporte dedicado
- [ ] Audit log
- [ ] SLA 99.9%

### 7.2 Priorización por Impacto en Ventas

```
Alto impacto + Bajo esfuerzo (HACER PRIMERO):
├── Notificaciones email
├── Slack integration
├── Screenshot automático
└── "Powered by erty" link viral

Alto impacto + Alto esfuerzo (PLANIFICAR):
├── Roadmap público / votación
├── NPS/CSAT
├── Plugin WordPress
└── SSO/SAML

Bajo impacto + Bajo esfuerzo (RELLENAR):
├── Más idiomas
├── Temas dark/light
└── Etiquetas personalizadas

Bajo impacto + Alto esfuerzo (EVITAR POR AHORA):
├── App móvil nativa
├── AI-powered categorización
└── Video feedback
```

---

## 8. Estrategia de Precios Detallada

### 8.1 Psicología del Pricing

- **Plan gratuito generoso** → reducir fricción de entrada → maximizar adopción
- **$19/mes Pro** → "precio de una pizza" → decisión fácil para un solo founder/developer
- **$49/mes Business** → justificable para cualquier empresa con equipo de producto
- **$149/mes Enterprise** → fracción del costo de Canny ($400+)
- **Descuento anual**: 20% (pagar anual = 2 meses gratis)

### 8.2 Pricing Page Structure

```
┌─────────────┬──────────────┬──────────────┬────────────────┐
│   STARTER   │     PRO      │   BUSINESS   │   ENTERPRISE   │
│    Gratis   │   $19/mes    │   $49/mes    │   $149/mes     │
│             │              │  ★ Popular   │                │
├─────────────┼──────────────┼──────────────┼────────────────┤
│ 1 proyecto  │ 5 proyectos  │ Ilimitados   │ Ilimitados     │
│ 100 fb/mes  │ Ilimitado    │ Ilimitado    │ Ilimitado      │
│ 1 usuario   │ 5 usuarios   │ Ilimitados   │ Ilimitados     │
│ Widget      │ Widget custom│ Widget white │ White-label    │
│ Dashboard   │ Email notif  │ Webhooks     │ SSO/SAML       │
│             │ Slack        │ API completa │ SLA 99.9%      │
│             │ Export CSV   │ Prioridad    │ Soporte ded.   │
│             │              │              │ On-premise opt │
└─────────────┴──────────────┴──────────────┴────────────────┘
```

---

## 9. Landing Page — Estructura de Ventas

### 9.1 Secciones (en orden)

1. **Hero**: Headline + subheadline + CTA + demo visual del widget
   - H1: "Recoge feedback de tus usuarios en 2 minutos"
   - Sub: "Un widget embebible + panel de administración. Self-hosted o cloud. Open source."
   - CTA: "Empieza gratis" / "Ver demo"

2. **Problema**: "¿Sabes qué piensan tus usuarios? Probablemente no."
   - Estadística: "El 96% de los clientes insatisfechos nunca se queja. Solo se van."

3. **Solución**: Demo visual del widget en acción (GIF/video)
   - Mostrar: instalación 1 línea → usuario envía feedback → admin lo ve en dashboard

4. **Cómo funciona**: 3 pasos
   - Paso 1: Crea un proyecto (screenshot)
   - Paso 2: Copia una línea de código (snippet)
   - Paso 3: Recibe feedback (screenshot del dashboard)

5. **Features**: Grid visual de funcionalidades

6. **Comparativa**: Tabla erty vs Canny vs UserVoice vs Hotjar

7. **Testimonios / Social proof**: Logos de empresas, quotes de usuarios

8. **Pricing**: Tabla de precios con CTA en cada plan

9. **FAQ**: Preguntas frecuentes

10. **CTA final**: "Empieza a escuchar a tus usuarios hoy"

---

## 10. Canales de Distribución

### 10.1 Directo (web propia)
- Landing page con signup → plan gratuito → upgrade
- Blog con SEO
- Documentación interactiva

### 10.2 Marketplaces
- **GitHub**: Repositorio open source como puerta de entrada
- **WordPress Plugin Directory**: Plugin oficial de erty
- **Slack App Directory**: Integración oficial
- **Zapier / Make**: Integración en catálogos de automatización
- **npm**: Paquetes @erty/widget, @erty/react, @erty/vue

### 10.3 Partnerships
- **Agencias web**: Programa de reseller (30% comisión recurrente)
- **Incubadoras/Aceleradoras**: Descuento del 50% para portfolios
- **Plataformas de hosting**: Partnership con Railway, Render, DigitalOcean para deploy 1-click

### 10.4 Afiliados
- 20% comisión recurrente durante 12 meses
- Dashboard de afiliado propio
- Materiales de marketing (banners, copy, comparativas)

---

## 11. Métricas y KPIs por Fase

### Mes 1-3 (Validación)
| KPI | Objetivo |
|---|---|
| Estrellas en GitHub | 500+ |
| Registros totales | 500 |
| Clientes de pago | 25 |
| MRR | $700+ |
| Product Hunt upvotes | 300+ |

### Mes 4-9 (Crecimiento)
| KPI | Objetivo |
|---|---|
| Registros totales | 3,000 |
| Clientes de pago | 150 |
| MRR | $5,000+ |
| Churn mensual | <5% |
| NPS del producto | >40 |

### Mes 10-18 (Escalado)
| KPI | Objetivo |
|---|---|
| Registros totales | 10,000 |
| Clientes de pago | 600+ |
| MRR | $20,000+ |
| ARR | $240,000+ |
| Churn mensual | <3% |
| LTV/CAC | >4x |

---

## 12. Presupuesto Inicial

### 12.1 Costos Mínimos para Lanzar (Mes 1)

| Concepto | Costo |
|---|---|
| Dominio (erty.io o similar) | $30/año |
| Servidor cloud (VPS básico) | $10/mes |
| Email transaccional (Resend/Postmark) | $0 (free tier) |
| Diseño logo (Fiverr o similar) | $50-100 |
| **Total mes 1** | **~$90** |

### 12.2 Costos Mensuales en Crecimiento (Mes 6+)

| Concepto | Costo estimado |
|---|---|
| Infraestructura (servidores, CDN, backups) | $50-200/mes |
| Email transaccional | $20-50/mes |
| Newsletter sponsoring (opcional) | $500-1,000/mes |
| Google Ads (opcional, tras validar) | $500-2,000/mes |
| Herramientas (analytics, monitoring) | $50-100/mes |
| **Total mensual (sin ads)** | **$120-350/mes** |
| **Total mensual (con ads)** | **$1,120-3,350/mes** |

### 12.3 Break-even Estimado

Con costos mínimos (~$350/mes), se alcanza break-even con:
- **19 clientes Pro** ($19 × 19 = $361), o
- **8 clientes Business** ($49 × 8 = $392)

Estimación: **Mes 3-5** con ejecución consistente.

---

## 13. Riesgos y Mitigación

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Competidor grande lanza feature similar | Media | Alto | Moverse rápido, nichos específicos, comunidad open source |
| Baja conversión free → paid | Media | Alto | A/B testing de pricing, mejorar triggers de upgrade, ajustar límites |
| Crecimiento lento | Media | Medio | Diversificar canales, invertir en SEO temprano, partnerships |
| Problemas de escalabilidad técnica | Baja | Alto | Migrar de SQLite a PostgreSQL cuando sea necesario |
| Churn alto | Media | Alto | Onboarding mejorado, soporte proactivo, feature stickiness |
| Copia por parte de open source | Baja | Medio | Velocidad de ejecución, marca, comunidad, features premium |

---

## 14. Hoja de Ruta — Primeros 90 Días

### Semana 1-2: Pre-Lanzamiento
- [ ] Comprar dominio
- [ ] Crear landing page con lista de espera
- [ ] Preparar assets de Product Hunt (logo, screenshots, video)
- [ ] Crear cuentas en Twitter, GitHub, Discord
- [ ] Escribir 3 artículos de blog para SEO
- [ ] Preparar demo interactiva

### Semana 3: Lanzamiento
- [ ] Lanzar en Product Hunt (martes o miércoles)
- [ ] Post en Hacker News (Show HN)
- [ ] Publicar en Reddit (r/SaaS, r/selfhosted, r/webdev)
- [ ] Publicar en Indie Hackers
- [ ] Enviar a BetaList y AlternativeTo
- [ ] Thread de lanzamiento en Twitter/X

### Semana 4-6: Iteración Rápida
- [ ] Recoger feedback de los primeros usuarios (comer tu propia comida)
- [ ] Implementar las 3 features más pedidas
- [ ] Añadir notificaciones por email
- [ ] Publicar 2 artículos de blog por semana
- [ ] Responder en todas las comunidades activamente

### Semana 7-9: Integraciones
- [ ] Lanzar integración con Slack
- [ ] Lanzar webhooks genéricos
- [ ] Publicar en npm como paquete
- [ ] Primer case study con un cliente real
- [ ] Programa de afiliados básico

### Semana 10-12: Optimización
- [ ] Analizar métricas: conversión, churn, feature usage
- [ ] A/B test de pricing page
- [ ] Optimizar onboarding (reducir time-to-value)
- [ ] Primeros contactos de venta enterprise
- [ ] Evaluar inversión en Google Ads

---

## 15. Pitch de Elevador (30 segundos)

> "¿Sabías que el 96% de los usuarios insatisfechos nunca te lo dicen? Simplemente se van. **erty** es un widget de feedback que cualquier sitio web puede instalar con una línea de código. Es como Canny, pero open source, self-hosted, y 20 veces más barato. Ya tenemos [X] empresas usándolo y recogiendo miles de comentarios de sus usuarios cada mes."

---

## 16. Resumen de Acción Inmediata

**Las 5 cosas más importantes para hacer AHORA:**

1. **Comprar dominio** (erty.io, geterty.com, o similar)
2. **Crear landing page** con CTA "Empieza gratis"
3. **Preparar lanzamiento en Product Hunt** (assets, community)
4. **Escribir 3 artículos de blog** orientados a SEO
5. **Implementar notificaciones email** (feature más crítica para retención)

---

*Este plan fue diseñado para ejecutarse con recursos mínimos (1-2 personas, <$500 de inversión inicial) y escalar orgánicamente hasta alcanzar $20K+ MRR en 18 meses.*
