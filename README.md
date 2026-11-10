# Proyecto Web – Guía de trabajo en equipo con Git

Sitio web de Servicios Integrales Horizonte (HTML, CSS, JavaScript e imágenes).
Para los requisitos de la entrega final y cómo probar las funciones, consulta
[README.txt](README.txt).

## Estructura

```
├── index.html
├── nosotros.html
├── servicios.html
├── tarifas.html
├── contacto.html
├── gestion.html
├── estilos.css
├── script.js
└── imagenes/
```

Para verlo: abre `index.html` en el navegador (o usa la extensión _Live Server_ de VS Code).
Las operaciones JavaScript son demostrativas; no se envían datos a un servidor.

## 1. Configuración inicial (solo una vez)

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

## 2. Flujo de trabajo (cada vez que trabajes)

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

## 3. Comandos útiles

| Acción                                     | Comando                             |
| ------------------------------------------ | ----------------------------------- |
| Ver estado                                 | `git status`                        |
| Ver historial                              | `git log --oneline`                 |
| Ver ramas                                  | `git branch -a`                     |
| Descartar cambios de un archivo sin commit | `git restore archivo.html`          |
| Quitar un archivo del `add`                | `git restore --staged archivo.html` |
| Bajar ramas nuevas de otros                | `git fetch`                         |

## 4. Problemas frecuentes

- **`rejected ... fetch first` al hacer push:** alguien subió antes. Ejecuta `git pull` y luego `git push`.
- **Conflicto al hacer merge/pull:** Git marca los archivos con `<<<<<<<`, `=======`, `>>>>>>>`. Abre el archivo, deja la versión correcta, borra los marcadores y ejecuta:
  ```bash
  git add archivo.html
  git commit
  ```
- **Hice commit en `main` por error:** avisa al grupo antes de hacer push; se corrige con `git switch -c mi-rama` y luego se restablece `main`.

## 5. Reglas del equipo

- Haz `git pull` antes de empezar a trabajar.
- Commits pequeños y con mensajes claros.
- No trabajes directamente en `main`.
- No subas archivos comprimidos ni archivos pesados innecesarios.
