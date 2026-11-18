# Servicios Integrales Horizonte (SIH)

Sitio web para **Servicios Integrales Horizonte**, una empresa dedicada a brindar soluciones para el hogar a domicilio en las áreas de limpieza residencial, jardinería y pequeñas reparaciones.

El proyecto combina páginas informativas con módulos interactivos en el navegador para la solicitud de servicios, seguimiento de pedidos y programación de visitas técnicas.

> Para consultar los detalles específicos de la entrega académica y casos de prueba paso a paso, revisa el archivo [README.txt](README.txt).

---

## Tecnologías utilizadas

- **HTML5 Semántico:** Estructura de 6 páginas interconectadas, tablas de datos accesibles (`caption`, `thead`, `tbody`, `tfoot`) y formularios con validaciones nativas.
- **CSS3 (`estilos.css`):** Paleta de colores personalizada con variables CSS, maquetación con **Flexbox** y **CSS Grid**, estados interactivos (`:hover`, `:focus-visible`) y diseño responsivo adaptable a pantallas móviles.
- **JavaScript (`script.js`):** Manipulación dinámica del DOM sin dependencias externas para gestionar registros, filtros, ordenamientos, contadores y reglas de negocio en tiempo real.

---

## Funciones principales

### 1. Gestión y seguimiento de solicitudes (`contacto.html`)
- **Alta de solicitudes:** Formulario con validación de campos que agrega nuevas filas a la tabla de seguimiento con código correlativo automático (`SIH-00X`).
- **Regla de capacidad por fecha:** Limita el registro a un máximo de **3 solicitudes pendientes** para un mismo día, mostrando una alerta en pantalla si se supera el cupo.
- **Búsqueda y filtrado en tiempo real:** Permite buscar solicitudes por texto libre (cliente, servicio o dirección) y filtrar por estado (`Pendiente`, `Confirmada`, `Realizada`).
- **Ordenamiento dinámico:** Ordena las filas de la tabla por fecha (más próxima o más lejana) o alfabéticamente por cliente (`A-Z` o `Z-A`).
- **Actualización de estados y resumen:** Botón de acción en cada fila para alternar su estado (`Pendiente` → `Confirmada` → `Realizada`) con recálculo automático de los contadores de resumen (*Total*, *Pendientes* y *Realizadas*).

### 2. Agenda de visitas técnicas y cobertura (`gestion.html`)
- **Programación de visitas:** Formulario para agendar visitas técnicas (`VIS-00X`) indicando cliente, teléfono, fecha, horario (08:00 a 18:00), zona y tipo de servicio.
- **Control de disponibilidad por turno:** Verifica que no exista otra visita registrada en la misma **fecha, hora y zona** antes de confirmar el turno.
- **Consulta de cobertura:** Tabla informativa con las localidades atendidas y sus condiciones de coordinación.

### 3. Catálogo y tarifario (`index.html`, `nosotros.html`, `servicios.html`, `tarifas.html`)
- Presentación institucional, valores de atención, detalle del alcance de cada tarea y cuadro de tarifas referenciales con tiempos estimados y disponibilidad.

---

## Estructura del proyecto

```text
├── index.html       # Página de inicio y servicios destacados
├── nosotros.html    # Propósito de la empresa y tabla de valores en la atención
├── servicios.html   # Detalle de servicios y catálogo de tareas
├── tarifas.html     # Cuadro de tarifas referenciales y disponibilidad
├── gestion.html     # Formulario de agenda de visitas y tabla de zonas de cobertura
├── contacto.html    # Formulario de solicitud y tabla interactiva de seguimiento
├── estilos.css      # Hoja de estilos general y diseño responsivo
├── script.js        # Lógica de formularios, tablas, filtros y validaciones
├── README.txt       # Documento guía para la revisión académica
└── imagenes/        # Recursos gráficos del sitio
```

## Cómo ejecutar el proyecto

1. Clona este repositorio o descarga la carpeta completa.
2. Abre el archivo `index.html` directamente en cualquier navegador moderno, o utiliza la extensión **Live Server** en Visual Studio Code.
3. No requiere servidor backend ni instalación de dependencias (los datos agregados durante la prueba son demostrativos y permanecen en memoria mientras la pestaña esté abierta).

---

<details>
<summary><strong>Guía de trabajo en equipo con Git (Referencia interna)</strong></summary>

### 1. Configuración inicial (solo una vez)

1. Instala [Git](https://git-scm.com/downloads) y verifica: `git --version`
2. Configura tu identidad (usa el mismo correo de tu cuenta GitHub):
   ```bash
   git config --global user.name "Tu Nombre"
   git config --global user.email "tu-correo@ejemplo.com"
   ```
3. Acepta la invitación al repositorio (llega a tu correo o en <https://github.com/notifications>).
4. Clona el proyecto **fuera de OneDrive** (ej. `C:\dev`), porque OneDrive puede corromper `.git`:
   ```bash
   cd C:\dev
   git clone https://github.com/benjaDevPY/ProyectoGrupal_AppsWeb.git
   cd ProyectoGrupal_AppsWeb
   ```
   Al clonar, Git pedirá iniciar sesión en GitHub (se abre el navegador). Si te pide contraseña, usa un [Personal Access Token](https://github.com/settings/tokens).

### 2. Flujo de trabajo (cada vez que trabajes)

Cada integrante trabaja en **su propia rama**; `main` solo la actualiza el encargado del repositorio.

```bash
# 1. Actualiza tu copia local de main
git switch main
git pull

# 2. Crea tu rama (solo la primera vez) o vuelve a ella
git switch -c nombre-rama        # crear. Ej: ana-contacto
git switch nombre-rama           # volver a una existente

# 3. Trae lo último de main a tu rama (si main cambió)
git merge main

# 4. Edita archivos y revisa qué cambió
git status
git diff

# 5. Guarda los cambios
git add .
git commit -m "Describe brevemente el cambio"

# 6. Súbelos a GitHub
git push -u origin nombre-rama   # primera vez
git push                         # las siguientes
```

Cuando termines una parte, **avisa al encargado** para que la integre en `main` (o abre un _Pull Request_ en GitHub: botón **Compare & pull request**).

### 3. Comandos útiles

| Acción                                     | Comando                             |
| ------------------------------------------ | ----------------------------------- |
| Ver estado                                 | `git status`                        |
| Ver historial                              | `git log --oneline`                 |
| Ver ramas                                  | `git branch -a`                     |
| Descartar cambios de un archivo sin commit | `git restore archivo.html`          |
| Quitar un archivo del `add`                | `git restore --staged archivo.html` |
| Bajar ramas nuevas de otros                | `git fetch`                         |

### 4. Problemas frecuentes

- **`rejected ... fetch first` al hacer push:** alguien subió antes. Ejecuta `git pull` y luego `git push`.
- **Conflicto al hacer merge/pull:** Git marca los archivos con `<<<<<<<`, `=======`, `>>>>>>>`. Abre el archivo, deja la versión correcta, borra los marcadores y ejecuta:
  ```bash
  git add archivo.html
  git commit
  ```
- **Hice commit en `main` por error:** avisa al grupo antes de hacer push; se corrige con `git switch -c mi-rama` y luego se restablece `main`.

### 5. Reglas del equipo

- Haz `git pull` antes de empezar a trabajar.
- Commits pequeños y con mensajes claros.
- No trabajes directamente en `main`.
- No subas archivos comprimidos ni archivos pesados innecesarios.

</details>
