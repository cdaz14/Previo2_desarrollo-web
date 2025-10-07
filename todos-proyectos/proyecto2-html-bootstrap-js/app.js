
/*
  App de ejemplo para consumir TODOS los endpoints de https://todoapitest.juansegaliz.com/todos
  - Listar todos (GET /todos)
  - Consultar por id (GET /todos/{id})
  - Crear (POST /todos)
  - Actualizar (PUT /todos/{id})
  - Eliminar (DELETE /todos/{id})

  Nota: La estructura exacta del JSON depende de la API. Para hacer el proyecto robusto,
  el formulario de creación/actualización permite enviar un cuerpo JSON libre.
*/
(function() {
  const baseUrlInput = document.getElementById('baseUrl');
  const endpointPath = '/todos'; // puedes cambiarlo si tu API usa otro path principal

  function getBase() {
    let url = (baseUrlInput && baseUrlInput.value.trim()) || 'https://todoapitest.juansegaliz.com';
    // quitar slash final si existe
    return url.replace(/\/$/, '');
  }

  async function apiFetch(path, options = {}, targetEl) {
    const url = getBase() + endpointPath + path;
    if (targetEl) targetEl.textContent = 'Cargando...';
    try {
      const res = await fetch(url, {
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        ...options,
      });
      const isJson = (res.headers.get('content-type') || '').includes('application/json');
      const data = isJson ? await res.json() : await res.text();
      const out = { ok: res.ok, status: res.status, data };
      if (targetEl) targetEl.textContent = JSON.stringify(out, null, 2);
      return out;
    } catch (err) {
      if (targetEl) targetEl.textContent = 'Error: ' + err.message;
      return { ok: false, status: 0, data: String(err) };
    }
  }

  // UI bindings
  const listBtn = document.getElementById('btnList');
  const listOut = document.getElementById('outList');

  const getBtn = document.getElementById('btnGet');
  const getId = document.getElementById('getId');
  const getOut = document.getElementById('outGet');

  const createBtn = document.getElementById('btnCreate');
  const createBody = document.getElementById('createBody');
  const createOut = document.getElementById('outCreate');

  const updateBtn = document.getElementById('btnUpdate');
  const updateId = document.getElementById('updateId');
  const updateBody = document.getElementById('updateBody');
  const updateOut = document.getElementById('outUpdate');

  const deleteBtn = document.getElementById('btnDelete');
  const deleteId = document.getElementById('deleteId');
  const deleteOut = document.getElementById('outDelete');

  if (listBtn) listBtn.addEventListener('click', () => apiFetch('', { method: 'GET' }, listOut));

  if (getBtn) getBtn.addEventListener('click', () => {
    const id = (getId.value || '').trim();
    if (!id) { getOut.textContent = 'Proporcione un ID'; return; }
    apiFetch('/' + encodeURIComponent(id), { method: 'GET' }, getOut);
  });

  if (createBtn) createBtn.addEventListener('click', () => {
    let body = createBody.value.trim();
    if (!body) { createOut.textContent = 'Proporcione un cuerpo JSON'; return; }
    try { JSON.parse(body); } catch (e) { createOut.textContent = 'JSON inválido'; return; }
    apiFetch('', { method: 'POST', body }, createOut);
  });

  if (updateBtn) updateBtn.addEventListener('click', () => {
    const id = (updateId.value || '').trim();
    if (!id) { updateOut.textContent = 'Proporcione un ID'; return; }
    let body = updateBody.value.trim();
    if (!body) { updateOut.textContent = 'Proporcione un cuerpo JSON'; return; }
    try { JSON.parse(body); } catch (e) { updateOut.textContent = 'JSON inválido'; return; }
    apiFetch('/' + encodeURIComponent(id), { method: 'PUT', body }, updateOut);
  });

  if (deleteBtn) deleteBtn.addEventListener('click', () => {
    const id = (deleteId.value || '').trim();
    if (!id) { deleteOut.textContent = 'Proporcione un ID'; return; }
    apiFetch('/' + encodeURIComponent(id), { method: 'DELETE' }, deleteOut);
  });
})();
