import {
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { db } from "./firebase-config.js";

const WHATSAPP_NUM = "526634579244";
const GMAIL_ADMIN = "ederm7817@gmail.com";

const gridEl = document.getElementById("catalogo-grid");
const filtrosCatEl = document.getElementById("filtros-categoria");
const filtroDispBtn = document.getElementById("filtro-disponibles");

const modalInfo = document.getElementById("modal-info");
const cerrarInfoBtn = document.getElementById("cerrar-info");
const infoImg = document.getElementById("info-img");
const infoTitulo = document.getElementById("info-titulo");
const infoPrecio = document.getElementById("info-precio");
const infoAroma = document.getElementById("info-aroma");
const infoTemporada = document.getElementById("info-temporada");
const infoOcasion = document.getElementById("info-ocasion");
const infoEstilo = document.getElementById("info-estilo");
const infoEstado = document.getElementById("info-estado");
const infoComprarBtn = document.getElementById("info-comprar-btn");

const modalCompra = document.getElementById("modal-compra");
const cerrarCompraBtn = document.getElementById("cerrar-compra");
const compraTitulo = document.getElementById("compra-titulo");
const compraSub = document.getElementById("compra-sub");
const formCompra = document.getElementById("form-compra");
const clienteNombreInput = document.getElementById("cliente-nombre");
const clienteTelefonoInput = document.getElementById("cliente-telefono");
const compraConfirmacion = document.getElementById("compra-confirmacion");
const btnWaPedido = document.getElementById("btn-wa-pedido");
const btnMailPedido = document.getElementById("btn-mail-pedido");

let perfumes = [];
let categoriaActiva = "todos";
let soloDisponibles = false;
let perfumeSeleccionado = null;

function formatoPrecio(precio) {
  const num = Number(precio || 0);
  return num > 0 ? `$${num.toLocaleString("es-MX")} MXN` : "Consultar precio";
}

function construirLinksPedido({ nombre, telefono, perfume }) {
  const mensaje =
    `Hola, soy "${nombre}" (tel: ${telefono}). ` +
    `¿Aún sigue disponible el perfume "${perfume}"? ` +
    `¿Cuáles son los días, hora que puedes entregar y en dónde podrías?`;

  const esPc = document.body.classList.contains("vista-pc");
  const waUrl = `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(mensaje)}`;
  const mailUrl = esPc
    ? `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=${encodeURIComponent(GMAIL_ADMIN)}` +
      `&su=${encodeURIComponent(`Pedido: ${perfume}`)}` +
      `&body=${encodeURIComponent(mensaje)}`
    : `mailto:${encodeURIComponent(GMAIL_ADMIN)}` +
      `?subject=${encodeURIComponent(`Pedido: ${perfume}`)}` +
      `&body=${encodeURIComponent(mensaje)}`;

  return { waUrl, mailUrl, esPc };
}

function renderCatalogo() {
  if (!gridEl) return;

  const filtrados = perfumes.filter((p) => {
    const cats = Array.isArray(p.categorias) ? p.categorias.map((c) => String(c).toLowerCase()) : [];
    const cumpleCat = categoriaActiva === "todos" || cats.includes(categoriaActiva);
    const cumpleDisp = !soloDisponibles || Boolean(p.disponible);
    return cumpleCat && cumpleDisp;
  });

  if (!filtrados.length) {
    gridEl.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted);">No hay perfumes que coincidan con este filtro.</p>`;
    return;
  }

  gridEl.innerHTML = filtrados
    .map((p) => {
      const disp = Boolean(p.disponible);
      const catsTexto = Array.isArray(p.categorias) && p.categorias.length ? p.categorias.join(" • ") : "General";
      return `
        <article class="producto-card" data-id="${p.id}">
          <div class="producto-img-wrap">
            <span class="estado-tag ${disp ? "disponible" : "agotado"}">
              ${disp ? "Disponible" : "Agotado"}
            </span>
            <img src="${p.img || ""}" alt="${p.nombre || "Perfume"}" loading="lazy" />
          </div>
          <div class="producto-body">
            <div>
              <h2 class="producto-nombre">${p.nombre || "Perfume"}</h2>
              <p class="producto-meta">${catsTexto}</p>
              <p class="producto-precio">${formatoPrecio(p.precio)}</p>
            </div>
            <div class="producto-acciones">
              <button type="button" class="btn btn-info btn-ver-info" data-id="${p.id}">Ver información</button>
              <button type="button" class="btn btn-comprar btn-adquirir" data-id="${p.id}" ${disp ? "" : "disabled"}>
                ${disp ? "Adquirir producto" : "Agotado"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function abrirModal(modal) {
  if (!modal) return;
  modal.classList.add("abierto");
  modal.setAttribute("aria-hidden", "false");
}

function cerrarModal(modal) {
  if (!modal) return;
  modal.classList.remove("abierto");
  modal.setAttribute("aria-hidden", "true");
}

function abrirInfo(perfume) {
  perfumeSeleccionado = perfume;
  infoImg.src = perfume.img || "";
  infoImg.alt = perfume.nombre || "Perfume";
  infoTitulo.textContent = perfume.nombre || "Perfume";
  infoPrecio.textContent = formatoPrecio(perfume.precio);
  infoAroma.textContent = perfume.aroma || "No especificado";
  infoTemporada.textContent = perfume.temporada || "Todo el año";
  infoOcasion.textContent = perfume.ocasion || "Diario / Citas";
  infoEstilo.textContent = perfume.estilo || "Clásico";
  infoEstado.textContent = perfume.disponible ? "Disponible" : "Agotado";
  infoComprarBtn.disabled = !perfume.disponible;
  abrirModal(modalInfo);
}

function abrirCompra(perfume) {
  perfumeSeleccionado = perfume;
  compraTitulo.textContent = `Adquirir: ${perfume.nombre || "Perfume"}`;
  compraSub.textContent = formatoPrecio(perfume.precio);
  formCompra.reset();
  formCompra.hidden = false;
  compraConfirmacion.hidden = true;
  abrirModal(modalCompra);
}

filtrosCatEl?.addEventListener("click", (e) => {
  const btn = e.target.closest(".filtro-btn[data-cat]");
  if (!btn) return;
  categoriaActiva = btn.dataset.cat;
  filtrosCatEl.querySelectorAll(".filtro-btn").forEach((b) => b.classList.remove("activo"));
  btn.classList.add("activo");
  renderCatalogo();
});

filtroDispBtn?.addEventListener("click", () => {
  soloDisponibles = !soloDisponibles;
  filtroDispBtn.classList.toggle("activo", soloDisponibles);
  renderCatalogo();
});

gridEl?.addEventListener("click", (e) => {
  const btnInfo = e.target.closest(".btn-ver-info");
  const btnCompra = e.target.closest(".btn-adquirir");
  const id = btnInfo?.dataset.id || btnCompra?.dataset.id;
  if (!id) return;

  const perfume = perfumes.find((item) => item.id === id);
  if (!perfume) return;

  if (btnInfo) abrirInfo(perfume);
  if (btnCompra && perfume.disponible) abrirCompra(perfume);
});

infoComprarBtn?.addEventListener("click", () => {
  if (!perfumeSeleccionado || !perfumeSeleccionado.disponible) return;
  cerrarModal(modalInfo);
  abrirCompra(perfumeSeleccionado);
});

cerrarInfoBtn?.addEventListener("click", () => cerrarModal(modalInfo));
cerrarCompraBtn?.addEventListener("click", () => cerrarModal(modalCompra));

[modalInfo, modalCompra].forEach((modal) => {
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) cerrarModal(modal);
  });
});

formCompra?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!perfumeSeleccionado) return;

  const nombre = clienteNombreInput.value.trim();
  const telefono = clienteTelefonoInput.value.trim();
  if (!nombre || !telefono) return;

  const submitBtn = formCompra.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;

  try {
    await addDoc(collection(db, "pedidos_perfumes"), {
      nombre,
      telefono,
      perfume: perfumeSeleccionado.nombre || "",
      perfumeId: perfumeSeleccionado.id || "",
      precio: Number(perfumeSeleccionado.precio || 0),
      creadoEn: serverTimestamp()
    });

    const { waUrl, mailUrl, esPc } = construirLinksPedido({
      nombre,
      telefono,
      perfume: perfumeSeleccionado.nombre || "Perfume"
    });

    btnWaPedido.href = waUrl;
    btnMailPedido.href = mailUrl;
    if (esPc) {
      btnMailPedido.target = "_blank";
      btnMailPedido.rel = "noopener";
    } else {
      btnMailPedido.removeAttribute("target");
      btnMailPedido.removeAttribute("rel");
    }
    btnMailPedido.textContent = "Enviar por Gmail";

    formCompra.hidden = true;
    compraConfirmacion.hidden = false;
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
});

onSnapshot(
  collection(db, "perfumes"),
  (snap) => {
    perfumes = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    renderCatalogo();
  },
  (err) => {
    console.error("Error leyendo perfumes:", err);
    if (gridEl) {
      gridEl.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#fca5a5;">No se pudo cargar el catálogo.</p>`;
    }
  }
);