# Reporte – Proyecto 3 – HTML + Tailwind CSS + JavaScript

    > **Importante:** Todas las capturas deben ser del proyecto propio en ejecución (no se aceptan imágenes de Internet).
    > Coloque las imágenes dentro de `report/images/` y mantenga los nombres usados abajo.

    ---

    ## 1. Consumo de APIs

    **Diferencia entre endpoint y recurso**
    - **Recurso**: entidad o colección expuesta por la API (por ejemplo, `todos`).
    - **Endpoint**: URL específica que opera sobre un recurso (por ejemplo, `GET /todos/{id}`).

    **Pantallazos**
    - ![Pantallazo – Swagger mostrando endpoints](./images/swagger-endpoints.png)
    - ![Pantallazo – solicitud GET en la app](./images/app-get.png)

    **Manejo de JSON en el frontend**
    - Los formularios de *Crear* y *Actualizar* aceptan JSON libre que se envía con `fetch` y `Content-Type: application/json`.
    - **Pantallazo**: ![Pantallazo – JSON en formulario](./images/json-formulario.png)

    **Importancia de las APIs para la integración de sistemas**
    - Permiten interoperabilidad, separación de responsabilidades y escalabilidad. Facilitan integrar frontends, móviles y terceros.

    ---

    ## 2. Estilos y diseño web

### Tailwind CSS
- Filosofía basada en **utilidades**: clases atómicas directamente en el HTML.
- Beneficios: velocidad, diseño consistente, fácil *theming*. Comparación: vs Bootstrap es más flexible pero con más clases en el markup.
- **Pantallazos obligatorios**:
  - ![Pantallazo – utilidades Tailwind](./images/tailwind-utilidades.png)
  - ![Pantallazo – comparación](./images/tailwind-comparacion.png)


    **Reflexión (comparativa)**
    - **CSS puro** otorga control total y bajo peso, ideal para proyectos pequeños o estilos muy personalizados.
    - **Bootstrap** acelera prototipos y garantiza consistencia, pero puede sentirse rígido sin personalización.
    - **Tailwind** ofrece velocidad y diseño preciso sin escribir CSS adicional, a costa de clases más verbosas.

    ---

    ## 3. Programación en JavaScript

    **Manipulación del DOM**
    - Se capturan inputs, botones y áreas `<pre>` para mostrar los resultados con `document.getElementById`.
    - **Pantallazo**: ![Pantallazo – DOM en acción](./images/dom-manipulacion.png)

    **Uso de la Fetch API para consumir servicios REST**
    - Ejemplo:
      ```js
      fetch(base + '/todos', { headers: {'Accept':'application/json'}, method: 'GET' })
      ```
    - **Pantallazo**: ![Pantallazo – Network fetch](./images/fetch-network.png)

    **Manejo de promesas y async/await**
    - Todas las llamadas usan `async/await`, con manejo básico de errores y `content-type` de respuesta.

    **Validaciones en el cliente**
    - Se valida que el ID esté presente y que el cuerpo JSON sea válido antes de enviar.

    ---

    ## 4. Contenedores y despliegue

    **¿Qué es la dockerización y por qué es útil?**
    - Empaquetar la app con sus dependencias para ejecutarla de forma consistente en cualquier entorno.

    **Diferencia entre imagen y contenedor**
    - **Imagen**: plantilla inmutable. **Contenedor**: instancia en ejecución a partir de una imagen.
    - **Pantallazo**: ![Pantallazo – imágenes y contenedores](./images/docker-imagenes-contenedores.png)

    **Explicación básica de un Dockerfile**
    ```dockerfile
    FROM nginx:alpine
    COPY . /usr/share/nginx/html
    ```
    - Copiamos los archivos estáticos y servimos con Nginx.
    - **Pantallazo**: ![Pantallazo – Dockerfile](./images/dockerfile.png)

    **Función de DockerHub como repositorio público de imágenes**
    - Permite almacenar y distribuir imágenes para despliegues y `docker-compose` en modo "run".

    **Uso de docker-compose para orquestar aplicaciones**
    - Modo *build*: construye y corre la imagen localmente.
    - Modo *run*: usa una imagen ya publicada en DockerHub.
    - **Pantallazo**: ![Pantallazo – docker-compose up](./images/docker-compose-up.png)

    **Beneficios de publicar una aplicación en DockerHub**
    - Reutilización, despliegues rápidos, CI/CD y colaboración.

    ---

    ## Sección de evidencias (lista sugerida)

    - `swagger-endpoints.png`: Swagger con la lista de endpoints usados.
    - `app-get.png`: Consulta por ID funcionando.
    - `json-formulario.png`: Formulario con JSON para crear/actualizar.
    - `dom-manipulacion.png`: Elementos DOM seleccionados en DevTools.
    - `fetch-network.png`: Pestaña Network mostrando la solicitud fetch.
    - `docker-imagenes-contenedores.png`: Panel de Docker Desktop (o CLI) con imágenes/contenedores.
    - `dockerfile.png`: Vista del Dockerfile del proyecto.
    - `docker-compose-up.png`: Ejecución de docker-compose.
