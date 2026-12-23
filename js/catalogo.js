import {
  collection,
  doc,
  getDocs,
  onSnapshot,
  setDoc,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { db, CONTACTO_CONFIG, PERFUMES_INICIALES } from "./firebase-config.js";

const perfumesCol = collection(db, "perfumes");
const pedidosCol = collection(db, "pedidos_perfumes");

let perfumes = [];
let categoriaActiva = "todos";
let soloDisponibles = false;
let perfumeSeleccionado = null;

function formatearPrecio(precio) {
  const num = Number(precio) || 0;
  return num > 0 ? `$${num} MXN` : "Consultar precio";
}

const linkWaGeneral = document.getElementById("link-wa-general");
const linkMailGeneral = document.getElementById("link-mail-general");
if (linkWaGeneral) {
  const txt = encodeURIComponent(
    `Hola, ¿aún tienen perfumes disponibles y cuáles son sus horarios de entrega (${CONTACTO_CONFIG.horariosEntrega})?`
  );
  linkWaGeneral.href = `https://wa.me/${CONTACTO_CONFIG.whatsappNumero}?text=${txt}`;
}
if (linkMailGeneral) {
  const asunto = encodeURIComponent("Consulta de perfumes");
  const cuerpo = encodeURIComponent(
    `Hola, quisiera consultar disponibilidad y horarios de entrega (${CONTACTO_CONFIG.horariosEntrega}).`
  );
  linkMailGeneral.href = `mailto:${CONTACTO_CONFIG.correoTienda}?subject=${asunto}&body=${cuerpo}`;
}

async function sembrarSiVacio() {
  const snap = await getDocs(perfumesCol);
  if (snap.empty) {
    for (const p of PERFUMES_INICIALES) {
      const { id, ...data } = p;
      await setDoc(doc(db, "perfumes", id), data);
    }
  }
}

function cumpleFiltros(p) {
  if (soloDisponibles && !p.disponible) return false;
  if (categoriaActiva === "todos") return true;
  const cats = Array.isArray(p.categorias) ? p.categorias : [];
  return cats.includes(categoriaActiva);
}

function renderCatalogo() {
  const grid = document.getElementById("grid-perfumes");
  const filtrados = perfumes.filter(cumpleFiltros);

  if (!filtrados.length) {
    grid.innerHTML = `<p class="producto-meta">No hay perfumes con ese filtro.</p>`;
    return;
  }

  grid.innerHTML = filtrados.map((p) => {
    const estadoClase = p.disponible ? "disponible" : "agotado";
    const estadoTexto = p.disponible ? "Disponible" : "Agotado";
    const catsTexto = Array.isArray(p.categorias) ? p.categorias.join(" • ") : "";

    return `
      <article class="producto-card">
        <div class="producto-img-wrap">
          <span class="estado-tag ${estadoClase}">${estadoTexto}</span>
          <img src="${p.img}" alt="${p.nombre}" loading="lazy" />
        </div>
        <div class="producto-body">
          <div>
            <h3 class="producto-nombre">${p.nombre}</h3>
            <p class="producto-meta">${catsTexto}</p>
            <p class="producto-precio">${formatearPrecio(p.precio)}</p>
          </div>
          <div class="producto-acciones">
            <button class="btn btn-info" type="button" data-action="info" data-id="${p.id}">
              Ver información
            </button>
            <button
              class="btn btn-comprar"
              type="button"
              data-action="adquirir"
              data-id="${p.id}"
              ${p.disponible ? "" : "disabled"}
            >
              ${p.disponible ? "Adquirir producto" : "Agotado"}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function abrirModal(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.add("abierto");
    el.setAttribute("aria-hidden", "false");
  }
}

function cerrarModal(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.remove("abierto");
    el.setAttribute("aria-hidden", "true");
  }
}

function abrirInfo(perfume) {
  perfumeSeleccionado = perfume;
  document.getElementById("info-img").src = perfume.img;
  document.getElementById("info-img").alt = perfume.nombre;
  document.getElementById("info-nombre").textContent = perfume.nombre;
  document.getElementById("info-precio").textContent = formatearPrecio(perfume.precio);
  document.getElementById("info-aroma").textContent = perfume.aroma || "—";
  document.getElementById("info-temporada").textContent = perfume.temporada || "—";
  document.getElementById("info-ocasion").textContent = perfume.ocasion || "—";
  document.getElementById("info-estilo").textContent = perfume.estilo || "—";

  const btnInfoComprar = document.getElementById("btn-info-comprar");
  btnInfoComprar.disabled = !perfume.disponible;
  btnInfoComprar.textContent = perfume.disponible ? "Adquirir producto" : "Agotado";

  abrirModal("modal-info");
}

function abrirCompra(perfume) {
  if (!perfume || !perfume.disponible) return;
  perfumeSeleccionado = perfume;
  document.getElementById("compra-resumen").textContent =
    `${perfume.nombre} — ${formatearPrecio(perfume.precio)}`;
  document.getElementById("form-compra").reset();
  document.getElementById("form-compra").hidden = false;
  document.getElementById("post-pedido").hidden = true;
  abrirModal("modal-compra");
}

document.getElementById("grid-perfumes").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const perfume = perfumes.find((item) => item.id === btn.dataset.id);
  if (!perfume) return;

  if (btn.dataset.action === "info") abrirInfo(perfume);
  if (btn.dataset.action === "adquirir") abrirCompra(perfume);
});

document.getElementById("btn-info-comprar").addEventListener("click", () => {
  cerrarModal("modal-info");
  abrirCompra(perfumeSeleccionado);
});

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => cerrarModal(btn.dataset.close));
});
document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) cerrarModal(backdrop.id);
  });
});

document.querySelectorAll("#filtros-categoria .filtro-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#filtros-categoria .filtro-btn").forEach((b) => b.classList.remove("activo"));
    btn.classList.add("activo");
    categoriaActiva = btn.dataset.cat;
    renderCatalogo();
  });
});

const btnSoloDisp = document.getElementById("filtro-disponibles");
btnSoloDisp.addEventListener("click", () => {
  soloDisponibles = !soloDisponibles;
  btnSoloDisp.classList.toggle("activo", soloDisponibles);
  renderCatalogo();
});

document.getElementById("form-compra").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!perfumeSeleccionado) return;

  const nombre = document.getElementById("cliente-nombre").value.trim();
  const telefono = document.getElementById("cliente-telefono").value.trim();
  if (!nombre || !telefono) return;

  const precioTexto = formatearPrecio(perfumeSeleccionado.precio);
  const confirma = window.confirm(
    `¿Confirmas que deseas adquirir "${perfumeSeleccionado.nombre}" (${precioTexto})? Te mandaremos directo a WhatsApp.`
  );
  if (!confirma) return;

  await addDoc(pedidosCol, {
    nombre,
    telefono,
    perfume: perfumeSeleccionado.nombre,
    precio: Number(perfumeSeleccionado.precio) || 0,
    creadoEn: serverTimestamp()
  });

  const detallePrecio = Number(perfumeSeleccionado.precio) > 0
    ? ` ($${perfumeSeleccionado.precio} MXN)`
    : "";

  const mensaje =
    `Hola, soy ${nombre} (tel: ${telefono}). ¿Aún sigue disponible el perfume "${perfumeSeleccionado.nombre}"${detallePrecio}? ¿Cuáles son los horarios y puntos de entrega (${CONTACTO_CONFIG.horariosEntrega})?`;

  const waUrl = `https://wa.me/${CONTACTO_CONFIG.whatsappNumero}?text=${encodeURIComponent(mensaje)}`;
  const asunto = encodeURIComponent(`Pedido: ${perfumeSeleccionado.nombre}`);
  const mailUrl = `mailto:${CONTACTO_CONFIG.correoTienda}?subject=${asunto}&body=${encodeURIComponent(mensaje)}`;

  document.getElementById("btn-ir-wa").href = waUrl;
  document.getElementById("btn-ir-correo").href = mailUrl;

  document.getElementById("form-compra").hidden = true;
  document.getElementById("post-pedido").hidden = false;

  window.open(waUrl, "_blank", "noopener");
});

await sembrarSiVacio();
onSnapshot(perfumesCol, (snap) => {
  perfumes = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  renderCatalogo();
});