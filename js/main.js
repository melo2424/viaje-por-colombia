/* =====================================================
   CONFIGURACIÓN DE LA EMPRESA — cambia estos datos
   ===================================================== */
const CONFIG = {
  whatsapp: "573105507554",            // Número con indicativo, sin + ni espacios
  waLabel: "+57 310 550 7554",
  phoneLabel: "324 264 4829",
  email: "viajeporcolombiayelmundo@hotmail.com",
  address: "Villavicencio, Meta, Colombia",
  instagram: "#",
  facebook: "#",
  tiktok: "#",
  // Horario de atención para agendar (24 h)
  horaInicio: 8,
  horaFin: 18,
  intervaloMin: 30,
  diasLaborales: [1, 2, 3, 4, 5, 6],  // 0 = domingo … 6 = sábado
};

/* ---------- Rellenar datos de contacto ---------- */
document.querySelectorAll("[data-config]").forEach((el) => {
  const key = el.dataset.config;
  if (!CONFIG[key]) return;
  if (el.tagName === "A") el.href = CONFIG[key];
  else el.textContent = CONFIG[key];
});
document.getElementById("year").textContent = new Date().getFullYear();

const waLink = (text) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
document.getElementById("wa-float").href = waLink(
  "Hola, quiero información sobre sus planes de viaje."
);
document.getElementById("wa-float").target = "_blank";
document.getElementById("wa-link").href = document.getElementById("wa-float").href;

/* ---------- Menú móvil ---------- */
const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Tabs de destinos ---------- */
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => {
      t.classList.toggle("is-active", t === tab);
      t.setAttribute("aria-selected", t === tab);
    });
    document.querySelectorAll("[data-panel]").forEach((p) => {
      p.hidden = p.dataset.panel !== tab.dataset.tab;
    });
  });
});

/* ---------- Animación al hacer scroll ---------- */
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12 }
);
document
  .querySelectorAll(".card, .destino, .steps li, .section__head, .values li, .form")
  .forEach((el) => {
    el.classList.add("reveal");
    io.observe(el);
  });

/* ---------- Formulario de agendamiento ---------- */
const form = document.getElementById("form-agenda");
const fecha = form.fecha;
const hora = form.hora;
const errorBox = form.querySelector(".form__error");

const pad = (n) => String(n).padStart(2, "0");
const hoy = new Date();
fecha.min = `${hoy.getFullYear()}-${pad(hoy.getMonth() + 1)}-${pad(hoy.getDate())}`;

function llenarHoras() {
  hora.innerHTML = '<option value="">Selecciona…</option>';
  if (!fecha.value) return;
  const [y, m, d] = fecha.value.split("-").map(Number);
  const dia = new Date(y, m - 1, d);
  if (!CONFIG.diasLaborales.includes(dia.getDay())) {
    hora.innerHTML = '<option value="">No atendemos este día</option>';
    return;
  }
  const esHoy = dia.toDateString() === new Date().toDateString();
  const ahora = new Date();
  for (let min = CONFIG.horaInicio * 60; min < CONFIG.horaFin * 60; min += CONFIG.intervaloMin) {
    const h = Math.floor(min / 60), mm = min % 60;
    if (esHoy && (h < ahora.getHours() + 1)) continue;
    const label = `${((h + 11) % 12) + 1}:${pad(mm)} ${h < 12 ? "a. m." : "p. m."}`;
    hora.insertAdjacentHTML("beforeend", `<option>${label}</option>`);
  }
  if (hora.options.length === 1) {
    hora.innerHTML = '<option value="">Sin horarios disponibles</option>';
  }
}
fecha.addEventListener("change", llenarHoras);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  form.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
  const invalidos = [...form.querySelectorAll("[required]")].filter((el) =>
    el.type === "checkbox" ? !el.checked : !el.value.trim()
  );
  if (invalidos.length) {
    invalidos.forEach((el) => el.classList.add("is-invalid"));
    errorBox.textContent = "Por favor completa los campos obligatorios.";
    errorBox.hidden = false;
    invalidos[0].focus();
    return;
  }
  errorBox.hidden = true;

  const f = Object.fromEntries(new FormData(form));
  const fechaTxt = new Date(f.fecha + "T12:00").toLocaleDateString("es-CO", {
    weekday: "long", day: "numeric", month: "long",
  });
  const msg = [
    "¡Hola! Quiero agendar una asesoría de viaje ✈️",
    "",
    `*Nombre:* ${f.nombre}`,
    `*Celular:* ${f.telefono}`,
    f.correo && `*Correo:* ${f.correo}`,
    `*Servicio:* ${f.servicio}`,
    f.destino && `*Destino:* ${f.destino}`,
    `*Fecha:* ${fechaTxt} a las ${f.hora}`,
    `*Modalidad:* ${f.modalidad}`,
    f.mensaje && `*Detalles:* ${f.mensaje}`,
  ].filter(Boolean).join("\n");

  window.open(waLink(msg), "_blank");
});
