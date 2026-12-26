import {
  collection,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { db } from "./firebase-config.js";

const formPerfume = document.getElementById("form-perfume");
const tituloForm = document.getElementById("titulo-form-perfume");
const editIdInput = document.getElementById("perfume-edit-id");
const btnCancelarEdicion = document.getElementById("btn-cancelar-edicion");
const listaStockEl = document.getElementById("lista-stock");
const contadorStockEl = document.getElementById("contador-stock");
const buscarStockInput = document.getElementById("buscar-stock");
const limpiarBuscarStockBtn = document.getElementById("limpiar-buscar-stock");
const listaPedidosEl = document.getElementById("lista-pedidos");
const borrarTodosPedidosBtn = document.getElementById("borrar-todos-pedidos");
const listaPapeleraEl = document.getElementById("lista-papelera");
const vaciarPapeleraBtn = document.getElementById("vaciar-papelera");
const tabsPapelera = document.querySelectorAll(".tab-btn");

let tabActual = "perfume";
let docsStockCache = [];
let docsPapeleraCache = [];
let filtroStockTexto = "";

function slugify(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function normalizarBusqueda(texto) {
  return String(texto || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function limpiarFormulario() {
  formPerfume.reset();
  editIdInput.value = "";
  tituloForm.textContent = "Agregar perfume";
  btnCancelarEdicion.hidden = true;
}

btnCancelarEdicion?.addEventListener("click", limpiarFormulario);

function renderStock() {
  if (!listaStockEl) return;

  const q = normalizarBusqueda(filtroStockTexto);
  const filtrados = q
    ? docsStockCache.filter((d) => {
        const p = d.data();
        const estado = p.disponible ? "disponible" : "agotado";
        const cats = Array.isArray(p.categorias) ? p.categorias.join(" ") : "";
        const texto = normalizarBusqueda(`${p.nombre ?? d.id} ${estado} ${cats} ${p.estilo ?? ""}`);
        return texto.includes(q);
      })
    : docsStockCache;

  if (contadorStockEl) {
    contadorStockEl.textContent = q
      ? `${filtrados.length} / ${docsStockCache.length}`
      : `${docsStockCache.length}`;
  }

  if (!filtrados.length) {
    listaStockEl.innerHTML = q
      ? `<p>No hay perfumes que coincidan con "${filtroStockTexto}".</p>`
      : "<p>No hay perfumes en el catálogo.</p>";
    return;
  }

  listaStockEl.innerHTML = filtrados
    .map((d) => {
      const p = d.data();
      return `
        <div class="fila-stock" data-id="${d.id}">
          <div>
            <strong>${p.nombre ?? d.id}</strong>
            <div style="font-size:0.84rem;color:var(--muted);">
              ${p.disponible ? "Disponible" : "Agotado"} • ${p.precio ? `$${p.precio} MXN` : "Consultar precio"}
            </div>
          </div>
          <div class="acciones-admin">
            <button type="button" class="btn btn-info btn-agotar" data-id="${d.id}" data-disp="${Boolean(p.disponible)}">
              ${p.disponible ? "Marcar Agotado" : "Marcar Disponible"}
            </button>
            <button type="button" class="btn btn-comprar btn-editar" data-id="${d.id}">Editar</button>
            <button type="button" class="btn btn-danger btn-quitar" data-id="${d.id}">Quitar</button>
          </div>
        </div>
      `;
    })
    .join("");
}

buscarStockInput?.addEventListener("input", (e) => {
  filtroStockTexto = e.target.value;
  if (limpiarBuscarStockBtn) limpiarBuscarStockBtn.hidden = !filtroStockTexto.trim();
  renderStock();
});

limpiarBuscarStockBtn?.addEventListener("click", () => {
  filtroStockTexto = "";
  if (buscarStockInput) buscarStockInput.value = "";
  limpiarBuscarStockBtn.hidden = true;
  renderStock();
  buscarStockInput?.focus();
});

function renderPedidos(docs) {
  if (!listaPedidosEl) return;
  if (!docs.length) {
    listaPedidosEl.innerHTML = "<p>No hay pedidos pendientes.</p>";
    return;
  }

  listaPedidosEl.innerHTML = docs
    .map((d) => {
      const data = d.data();
      return `
        <div class="fila-pedido" data-id="${d.id}">
          <div>
            <div><strong>Cliente:</strong> ${data.nombre ?? data.cliente ?? ""}</div>
            <div><strong>Teléfono:</strong> ${data.telefono ?? ""}</div>
            <div><strong>Perfume:</strong> ${data.perfume ?? ""}</div>
          </div>
          <button type="button" class="btn-trash-one btn-borrar-pedido" data-id="${d.id}" title="Mover a papelera">🗑️</button>
        </div>
      `;
    })
    .join("");
}

function renderPapelera() {
  if (!listaPapeleraEl) return;
  const filtrados = docsPapeleraCache.filter((d) => d.data().tipo === tabActual);

  if (!filtrados.length) {
    listaPapeleraEl.innerHTML =
      tabActual === "perfume"
        ? "<p>No hay perfumes borrados.</p>"
        : "<p>No hay personas/pedidos borrados.</p>";
    return;
  }

  listaPapeleraEl.innerHTML = filtrados
    .map((d) => {
      const item = d.data();
      const datos = item.datos || {};
      const detalle =
        item.tipo === "perfume"
          ? `<strong>${datos.nombre ?? item.originalId}</strong><div style="font-size:0.82rem;color:var(--muted);">${datos.precio ? `$${datos.precio} MXN` : "Consultar precio"}</div>`
          : `<strong>${datos.nombre ?? datos.cliente ?? "Cliente"}</strong><div style="font-size:0.82rem;color:var(--muted);">Tel: ${datos.telefono ?? ""} • ${datos.perfume ?? ""}</div>`;

      return `
        <div class="fila-pedido" data-id="${d.id}">
          <div>${detalle}</div>
          <div class="acciones-admin">
            <button type="button" class="btn-restore" data-id="${d.id}">Restaurar</button>
            <button type="button" class="btn-trash-one btn-borrar-definitivo" data-id="${d.id}" title="Eliminar definitivamente">🗑️</button>
          </div>
        </div>
      `;
    })
    .join("");
}

// Guardar o editar perfume
formPerfume?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nombre = document.getElementById("perfume-nombre").value.trim();
  const id = editIdInput.value.trim() || slugify(nombre);
  const categorias = [...document.querySelectorAll('#cats-check input[type="checkbox"]:checked')].map(
    (el) => el.value
  );

  const payload = {
    id,
    nombre,
    precio: Number(document.getElementById("perfume-precio").value || 0),
    img: document.getElementById("perfume-img").value.trim(),
    aroma: document.getElementById("perfume-aroma").value.trim(),
    temporada: document.getElementById("perfume-temporada").value.trim(),
    ocasion: document.getElementById("perfume-ocasion").value.trim(),
    estilo: document.getElementById("perfume-estilo").value.trim(),
    categorias,
    disponible: document.getElementById("perfume-disponible").checked
  };

  await setDoc(doc(db, "perfumes", id), payload, { merge: true });
  limpiarFormulario();
});

// Acciones del catálogo (agotar, editar, mover a papelera)
listaStockEl?.addEventListener("click", async (e) => {
  const id = e.target.dataset.id;
  if (!id) return;

  if (e.target.classList.contains("btn-agotar")) {
    const dispActual = e.target.dataset.disp === "true";
    await updateDoc(doc(db, "perfumes", id), { disponible: !dispActual });
  } else if (e.target.classList.contains("btn-editar")) {
    const snap = await getDoc(doc(db, "perfumes", id));
    if (!snap.exists()) return;
    const p = snap.data();

    editIdInput.value = id;
    tituloForm.textContent = `Editando: ${p.nombre ?? id}`;
    btnCancelarEdicion.hidden = false;

    document.getElementById("perfume-nombre").value = p.nombre ?? "";
    document.getElementById("perfume-precio").value = p.precio ?? 0;
    document.getElementById("perfume-img").value = p.img ?? "";
    document.getElementById("perfume-aroma").value = p.aroma ?? "";
    document.getElementById("perfume-temporada").value = p.temporada ?? "";
    document.getElementById("perfume-ocasion").value = p.ocasion ?? "";
    document.getElementById("perfume-estilo").value = p.estilo ?? "";
    document.getElementById("perfume-disponible").checked = Boolean(p.disponible);

    const cats = Array.isArray(p.categorias) ? p.categorias : [];
    document.querySelectorAll('#cats-check input[type="checkbox"]').forEach((chk) => {
      chk.checked = cats.includes(chk.value);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (e.target.classList.contains("btn-quitar")) {
    if (!confirm("¿Mover este perfume a la papelera?")) return;
    const snap = await getDoc(doc(db, "perfumes", id));
    if (snap.exists()) {
      await setDoc(doc(db, "papelera", `perfume_${id}`), {
        tipo: "perfume",
        originalId: id,
        borradoEn: Date.now(),
        datos: snap.data()
      });
    }
    await deleteDoc(doc(db, "perfumes", id));
  }
});

// Mover 1 pedido a papelera
listaPedidosEl?.addEventListener("click", async (e) => {
  const btn = e.target.closest(".btn-borrar-pedido");
  if (!btn) return;
  const id = btn.dataset.id;
  if (!id) return;

  btn.disabled = true;
  try {
    const snap = await getDoc(doc(db, "pedidos_perfumes", id));
    if (snap.exists()) {
      await setDoc(doc(db, "papelera", `pedido_${id}`), {
        tipo: "pedido",
        originalId: id,
        borradoEn: Date.now(),
        datos: snap.data()
      });
    }
    await deleteDoc(doc(db, "pedidos_perfumes", id));
  } finally {
    btn.disabled = false;
  }
});

// Mover todos los pedidos a papelera
borrarTodosPedidosBtn?.addEventListener("click", async () => {
  if (!confirm("¿Mover TODOS los pedidos a la papelera?")) return;

  borrarTodosPedidosBtn.disabled = true;
  try {
    const snap = await getDocs(collection(db, "pedidos_perfumes"));
    await Promise.all(
      snap.docs.map(async (d) => {
        await setDoc(doc(db, "papelera", `pedido_${d.id}`), {
          tipo: "pedido",
          originalId: d.id,
          borradoEn: Date.now(),
          datos: d.data()
        });
        await deleteDoc(doc(db, "pedidos_perfumes", d.id));
      })
    );
  } finally {
    borrarTodosPedidosBtn.disabled = false;
  }
});

// Cambiar pestaña en papelera
tabsPapelera.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabsPapelera.forEach((b) => b.classList.remove("activo"));
    btn.classList.add("activo");
    tabActual = btn.dataset.tab;
    renderPapelera();
  });
});

// Restaurar o borrar definitivo de papelera
listaPapeleraEl?.addEventListener("click", async (e) => {
  const btnRestaurar = e.target.closest(".btn-restore");
  const btnDef = e.target.closest(".btn-borrar-definitivo");

  if (btnRestaurar) {
    const id = btnRestaurar.dataset.id;
    const snap = await getDoc(doc(db, "papelera", id));
    if (!snap.exists()) return;
    const item = snap.data();
    const destino = item.tipo === "perfume" ? "perfumes" : "pedidos_perfumes";
    await setDoc(doc(db, destino, item.originalId), item.datos, { merge: true });
    await deleteDoc(doc(db, "papelera", id));
  } else if (btnDef) {
    if (!confirm("¿Eliminar definitivamente de la papelera?")) return;
    await deleteDoc(doc(db, "papelera", btnDef.dataset.id));
  }
});

// Vaciar pestaña actual de la papelera
vaciarPapeleraBtn?.addEventListener("click", async () => {
  const texto = tabActual === "perfume" ? "perfumes" : "personas/pedidos";
  if (!confirm(`¿Vaciar definitivamente todos los ${texto} de la papelera?`)) return;

  const aBorrar = docsPapeleraCache.filter((d) => d.data().tipo === tabActual);
  await Promise.all(aBorrar.map((d) => deleteDoc(doc(db, "papelera", d.id))));
});

// Listeners en tiempo real
onSnapshot(collection(db, "perfumes"), (snap) => {
  docsStockCache = snap.docs;
  renderStock();
});

const qPedidos = query(collection(db, "pedidos_perfumes"), orderBy("creadoEn", "desc"));
onSnapshot(
  qPedidos,
  (snap) => renderPedidos(snap.docs),
  () => onSnapshot(collection(db, "pedidos_perfumes"), (snap) => renderPedidos(snap.docs))
);

onSnapshot(collection(db, "papelera"), (snap) => {
  docsPapeleraCache = snap.docs.sort((a, b) => (b.data().borradoEn || 0) - (a.data().borradoEn || 0));
  renderPapelera();
});