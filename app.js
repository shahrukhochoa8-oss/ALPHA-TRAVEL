// Reemplaza por el número comercial oficial antes de publicar
const WHATSAPP_NUMBER = "51999999999";

const TOURS = [
  {
    id: "full-day-paracas",
    title: "Full Day Paracas + Oasis Costa Rica",
    category: "paracas",
    type: "naturaleza",
    badge: "Full Day Estrella",
    duration: "07:30 AM - 07:30 PM",
    priceAdult: null,
    taxAdult: 0,
    taxKid: 0,
    schedule: "Encuentro 07:30 AM en oficina Alpha Travel",
    img: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=600&q=80"
    ],
    summary: "Islas Ballestas + Reserva Nacional de Paracas (La Catedral, Supay, Istmo, Playa Roja, La Mina y Lagunillas) + Oasis Costa Rica y Dunas de California.",
    includes: [
      "Transporte turístico (Paracas - Reserva Nacional - Paracas)",
      "Tour a las Islas Ballestas",
      "Guía oficial de turismo",
      "Visitas: La Catedral, Playa Supay, Playa Roja, Playa La Mina y Lagunillas",
      "Seguro de pasajeros (SOAT) y botiquín de primeros auxilios"
    ],
    excludes: [
      "Almuerzo y alimentación",
      "Tasas turísticas o impuestos obligatorios",
      "Actividades fuera del programa y gastos personales"
    ],
    itinerary: [
      { title: "07:30 AM · Punto de encuentro Paracas", desc: "Encuentro en la oficina central de Alpha Travel, El Chaco." },
      { title: "08:00 AM · Tour Islas Ballestas", desc: "Embarque en La Marina Turística. Observación de lobos marinos, pingüinos, aves guaneras y El Candelabro (1h 45m aprox.)." },
      { title: "10:50 AM · Reserva Nacional de Paracas", desc: "Recorrido por La Catedral, Mirador Playa Supay, Mirador del Istmo, Playa Roja y Playa La Mina (tiempo para bañarse o caminar)." },
      { title: "01:30 PM aprox. · Playa Lagunillas", desc: "Última parada de la reserva frente al mar. Tiempo libre para almorzar en restaurantes locales." },
      { title: "03:30 PM aprox. · Oasis Costa Rica & Dunas de California", desc: "Recojo en oficina Alpha Travel y salida hacia el punto de tubulares para aventura en las dunas." },
      { title: "07:00 PM - 07:30 PM aprox. · Retorno a Paracas", desc: "Llegada aproximada a El Chaco, Paracas." }
    ]
  },
  {
    id: "islas-ballestas",
    title: "Islas Ballestas",
    category: "paracas",
    type: "fauna",
    badge: "Más popular",
    duration: "1h 45m - 2h",
    priceAdult: 25,
    taxAdult: 16,
    taxKid: 8,
    schedule: "Cada 30 min (8:00 AM a 10:00 AM)",
    img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80"
    ],
    summary: "Paseo acuático en embarcación moderna de fibra de vidrio con sombra (capacidad 40 personas). Observa El Candelabro, lobos marinos, aves guaneras y pingüinos.",
    includes: [
      "Embarcación moderna con sombra y doble motor fuera de borda",
      "Piloto y guía turístico calificados",
      "Chaleco salvavidas obligatorio en cada asiento"
    ],
    excludes: [
      "Impuesto obligatorio (Uso de muelle + SERNANP): S/ 16 adultos / S/ 8 niños (5 a 16 años) — se paga en el embarcadero antes de abordar",
      "Propinas y gastos personales"
    ],
    itinerary: [
      { title: "Oficina central El Chaco", desc: "Llegar por lo menos 20 minutos antes del embarque en El Chaco, Paracas." },
      { title: "Bahía de Paracas y El Candelabro", desc: "Navegación por puerto San Martín, punta Pejerey y punta Colorada. Parada fotográfica frente a El Candelabro e Isla Blanca." },
      { title: "El Boquerón de los Perdidos", desc: "Travesía en mar abierto con vista a punta Tortuga, Isla San Gallán e Islas Chincha (según el clima)." },
      { title: "Islas Ballestas y retorno", desc: "Recorrido a velocidad mínima junto a lobos marinos y aves. Retorno a La Marina Turística (ocasionalmente se observan delfines)." }
    ]
  },
  {
    id: "reserva-paracas",
    title: "Reserva Nacional de Paracas",
    category: "paracas",
    type: "naturaleza",
    badge: "Bus turístico",
    duration: "4 horas",
    priceAdult: null,
    taxAdult: 0,
    taxKid: 0,
    schedule: "Salidas diarias 11:00 AM",
    img: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=900&q=80",
    summary: "Recorre el desierto costero, el mirador del Istmo, Playa Roja, La Catedral, Playa La Mina y la caleta pesquera de Lagunillas.",
    includes: ["Transporte turístico durante el recorrido", "Guía local", "Paradas en playas y miradores"],
    excludes: ["Entrada a la Reserva Nacional (SERNANP)", "Comidas y bebidas"],
    itinerary: [
      { title: "Punto de encuentro", desc: "Salida desde El Chaco rumbo al puesto de control." },
      { title: "La Catedral, Supay e Istmo", desc: "Vistas panorámicas de los acantilados y las dos bahías." },
      { title: "Playa Roja, La Mina y Lagunillas", desc: "Tiempo libre para fotografías, baño y almuerzo frente al mar." }
    ]
  },
  {
    id: "mini-buggys",
    title: "Mini Buggys",
    category: "aventura",
    type: "aventura",
    badge: "Aventura",
    duration: "2 horas",
    priceAdult: null,
    taxAdult: 0,
    taxKid: 0,
    schedule: "Turnos mañana y atardecer",
    img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80",
    summary: "Recorre los senderos del desierto costero de Paracas manejando tu propio mini buggy con guía acompañante.",
    includes: ["Mini buggy operativo", "Guía líder en ruta", "Casco de seguridad"],
    excludes: ["Entrada a la reserva (según ruta)", "Gastos personales"],
    itinerary: [
      { title: "Inducción de manejo", desc: "Práctica rápida de seguridad antes de ingresar a la ruta." },
      { title: "Ruta desértica y miradores", desc: "Recorrido guiado con paradas para fotos." }
    ]
  },
  {
    id: "cuatrimotos",
    title: "Cuatrimotos",
    category: "aventura",
    type: "aventura",
    badge: "Adrenalina",
    duration: "2 horas",
    priceAdult: null,
    taxAdult: 0,
    taxKid: 0,
    schedule: "Salidas diarias",
    img: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80",
    summary: "Atraviesa rutas de arena y acantilados frente al mar en una excursión guiada en cuatrimoto.",
    includes: ["Cuatrimoto automática", "Guía acompañante", "Equipo básico de seguridad"],
    excludes: ["Alimentación", "Gastos personales"],
    itinerary: [
      { title: "Salida desde base", desc: "Charla de seguridad y prueba de unidad." },
      { title: "Circuito costero", desc: "Vistas panorámicas del desierto y la bahía." }
    ]
  },
  {
    id: "huacachina",
    title: "Huacachina Oasis & Dunas",
    category: "ica",
    type: "aventura",
    badge: "Full Day",
    duration: "Día completo",
    priceAdult: null,
    taxAdult: 0,
    taxKid: 0,
    schedule: "Consultar horario",
    img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80",
    summary: "Visita el famoso oasis en medio de las dunas de Ica y vive el atardecer entre tubulares y sandboarding.",
    includes: ["Transporte turístico", "Paseo en tubulares y tablas de sandboarding (según paquete)"],
    excludes: ["Almuerzo", "Impuesto municipal en laguna"],
    itinerary: [
      { title: "Traslado a Ica", desc: "Recorrido panorámico hacia el oasis de Huacachina." },
      { title: "Tubulares y sandboarding", desc: "Adrenalina en las dunas y puesta de sol." }
    ]
  },
  {
    id: "tambo-colorado",
    title: "Tambo Colorado",
    category: "cultura",
    type: "cultura",
    badge: "Cultural",
    duration: "Medio día",
    priceAdult: null,
    taxAdult: 0,
    taxKid: 0,
    schedule: "Bajo reserva previa",
    img: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=900&q=80",
    summary: "Complejo arqueológico inca mejor conservado de la costa peruana, ubicado en el valle de Pisco.",
    includes: ["Transporte", "Guía histórico"],
    excludes: ["Boleto de ingreso"],
    itinerary: [
      { title: "Traslado al valle de Pisco", desc: "Recorrido por la zona agrícola." },
      { title: "Visita guiada al complejo", desc: "Historia de los muros pintados de rojo y ocre." }
    ]
  }
];

let selectedTourIds = new Set(["islas-ballestas"]);

// Navegación SPA
function navigateTo(route, tourId = null) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-link").forEach(l => {
    l.classList.toggle("active", l.dataset.route === route);
  });

  const target = document.getElementById(`view-${route}`);
  if (target) target.classList.add("active");

  if (route === "detalle" && tourId) renderTourDetail(tourId);
  if (route === "reserva") renderBookingChecklist();

  document.getElementById("navLinks").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (e) => {
  const routeEl = e.target.closest("[data-route]");
  if (routeEl) {
    e.preventDefault();
    navigateTo(routeEl.dataset.route, routeEl.dataset.tourId || null);
  }
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// Tarjetas de tours
function createTourCard(tour) {
  const priceHtml = tour.priceAdult
    ? `Desde <strong>S/ ${tour.priceAdult.toFixed(2)}</strong> <small>+ S/ ${tour.taxAdult} imp. muelle/SERNANP</small>`
    : `Tarifa: <strong>Consultar</strong>`;

  return `
    <article class="tour-card">
      <div class="tour-media">
        <img src="${tour.img}" alt="${tour.title}" />
        <span class="tour-badge">${tour.badge}</span>
      </div>
      <div class="tour-body">
        <div class="tour-meta">
          <span>${tour.category.toUpperCase()}</span>
          <span>${tour.duration}</span>
        </div>
        <h3>${tour.title}</h3>
        <p>${tour.summary}</p>
        <div class="tour-price">${priceHtml}</div>
        <div class="tour-actions">
          <button class="btn btn-outline btn-sm" data-route="detalle" data-tour-id="${tour.id}">Ver itinerario</button>
          <button class="btn btn-primary btn-sm" onclick="addAndBook('${tour.id}')">Reservar</button>
        </div>
      </div>
    </article>
  `;
}

function addAndBook(tourId) {
  selectedTourIds.add(tourId);
  navigateTo("reserva");
}

function renderCatalog(filter = "todos", searchText = "") {
  const grid = document.getElementById("catalogToursGrid");
  const filtered = TOURS.filter(t => {
    const matchFilter = filter === "todos" || t.category === filter || t.type === filter;
    const matchSearch = !searchText || t.title.toLowerCase().includes(searchText.toLowerCase()) || t.summary.toLowerCase().includes(searchText.toLowerCase());
    return matchFilter && matchSearch;
  });

  grid.innerHTML = filtered.length
    ? filtered.map(createTourCard).join("")
    : `<p style="color:#5f6672">No se encontraron tours con ese filtro.</p>`;

  document.getElementById("toursCount").textContent = `${filtered.length} tours disponibles`;
}

document.getElementById("filterPills").addEventListener("click", (e) => {
  const pill = e.target.closest(".pill");
  if (!pill) return;
  document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
  pill.classList.add("active");
  renderCatalog(pill.dataset.filter);
});

document.getElementById("quickSearchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const dest = document.getElementById("searchDest").value.trim();
  const type = document.getElementById("searchType").value;
  navigateTo("tours");
  renderCatalog(type, dest);
});

// Detalle de tour con galería de 5 fotos
function renderTourDetail(tourId) {
  const tour = TOURS.find(t => t.id === tourId) || TOURS[0];
  const container = document.getElementById("tourDetailContainer");
  const imgs = tour.gallery || [tour.img, tour.img, tour.img, tour.img, tour.img];

  const priceBlock = tour.priceAdult
    ? `<strong style="font-size:1.85rem">S/ ${tour.priceAdult.toFixed(2)}</strong> <span style="color:#5f6672">/ adulto</span>
       <p style="font-size:0.84rem;color:#5f6672;margin-top:0.3rem">+ Impuesto obligatorio en muelle/SERNANP: S/ ${tour.taxAdult} adultos | S/ ${tour.taxKid} niños (5 a 16 años).</p>`
    : `<strong style="font-size:1.5rem">Tarifa a consultar</strong>
       <p style="font-size:0.84rem;color:#5f6672;margin-top:0.3rem">El precio varía según si deseas servicio grupal o privado.</p>`;

  container.innerHTML = `
    <span class="kicker">${tour.category.toUpperCase()} · ${tour.duration}</span>
    <h1 style="font-size:2.3rem;margin-top:0.2rem">${tour.title}</h1>
    <div class="gallery-5">
      <div class="gallery-main"><img src="${imgs[0]}" alt="${tour.title}" /></div>
      <div class="gallery-thumbs">
        <img src="${imgs[1]}" alt="${tour.title}" />
        <img src="${imgs[2]}" alt="${tour.title}" />
        <img src="${imgs[3]}" alt="${tour.title}" />
        <img src="${imgs[4]}" alt="${tour.title}" />
      </div>
    </div>
    <div class="detail-grid">
      <div>
        <h3>Descripción del tour</h3>
        <p style="color:#5f6672;margin:0.5rem 0 1.5rem">${tour.summary}</p>
        <h3>Itinerario paso a paso</h3>
        <ul class="itinerary-list">
          ${tour.itinerary.map(step => `<li><strong>${step.title}</strong><span>${step.desc}</span></li>`).join("")}
        </ul>
        <div class="inc-grid">
          <div>
            <strong>Incluye</strong>
            <ul>${tour.includes.map(i => `<li>${i}</li>`).join("")}</ul>
          </div>
          <div>
            <strong>No incluye</strong>
            <ul>${tour.excludes.map(i => `<li>${i}</li>`).join("")}</ul>
          </div>
        </div>
      </div>

      <aside class="summary-card">
        ${priceBlock}
        <hr style="border:none;border-top:1px solid #eceef2;margin:1rem 0" />
        <p style="font-size:0.88rem;margin-bottom:1rem"><strong>Horarios:</strong> ${tour.schedule}</p>
        <button class="btn btn-primary btn-block" style="margin-bottom:0.65rem" onclick="addAndBook('${tour.id}')">Agregar a mi itinerario &rarr;</button>
        <a class="btn btn-whatsapp btn-block" target="_blank" rel="noopener"
           href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hola Alpha Travel, quiero reservar el tour ${tour.title}.`)}">
           Consultar por WhatsApp
        </a>
      </aside>
    </div>
  `;
}

// Reserva / Itinerario
function renderBookingChecklist() {
  const list = document.getElementById("bookingChecklist");
  list.innerHTML = TOURS.map(t => `
    <label class="check-item">
      <input type="checkbox" value="${t.id}" ${selectedTourIds.has(t.id) ? "checked" : ""} />
      <div>
        <strong>${t.title}</strong>
        <small>${t.duration} ${t.priceAdult ? `· S/ ${t.priceAdult}` : "· A cotizar"}</small>
      </div>
    </label>
  `).join("");

  list.querySelectorAll("input[type='checkbox']").forEach(cb => {
    cb.addEventListener("change", () => {
      if (cb.checked) selectedTourIds.add(cb.value);
      else selectedTourIds.delete(cb.value);
      updateBookingSummary();
    });
  });

  updateBookingSummary();
}

function updateBookingSummary() {
  const adults = Math.max(1, parseInt(document.getElementById("bookAdults").value, 10) || 1);
  const kids = Math.max(0, parseInt(document.getElementById("bookKids").value, 10) || 0);
  const summaryEl = document.getElementById("bookingSummaryList");

  let subtotal = 0;
  let taxes = 0;
  const rows = [];

  TOURS.filter(t => selectedTourIds.has(t.id)).forEach(t => {
    if (t.priceAdult) {
      const tourSub = t.priceAdult * adults;
      const tourTax = (t.taxAdult * adults) + (t.taxKid * kids);
      subtotal += tourSub;
      taxes += tourTax;
      rows.push(`<div class="summary-item-row"><span>${t.title} (${adults} ad.)</span><strong>S/ ${tourSub.toFixed(2)}</strong></div>`);
    } else {
      rows.push(`<div class="summary-item-row"><span>${t.title}</span><strong>A cotizar</strong></div>`);
    }
  });

  summaryEl.innerHTML = rows.length ? rows.join("") : `<span style="color:#5f6672">Selecciona al menos un tour.</span>`;
  document.getElementById("sumSubtotal").textContent = `S/ ${subtotal.toFixed(2)}`;
  document.getElementById("sumTaxes").textContent = `S/ ${taxes.toFixed(2)}`;
  document.getElementById("sumTotal").textContent = `S/ ${(subtotal + taxes).toFixed(2)}`;
}

document.getElementById("bookAdults").addEventListener("input", updateBookingSummary);
document.getElementById("bookKids").addEventListener("input", updateBookingSummary);

// Simulación de pasarela Izipay
const izipayModal = document.getElementById("izipayModal");
const izipayBody = document.getElementById("izipayModalBody");

document.getElementById("btnSimulateIzipay").addEventListener("click", () => {
  const method = document.querySelector("input[name='payMethod']:checked").value;
  const total = document.getElementById("sumTotal").textContent;
  const name = document.getElementById("bookName").value.trim() || "Viajero";

  if (method === "Prerreserva WhatsApp") {
    document.getElementById("btnConfirmBooking").click();
    return;
  }

  izipayModal.classList.add("open");

  if (method === "Izipay - Yape / Plin") {
    izipayBody.innerHTML = `
      <p style="font-size:0.9rem;color:#5f6672"><strong>${name}</strong>, escanea este QR de demostración para simular el pago de <strong>${total}</strong>.</p>
      <div class="fake-qr">QR SIMULADO<br/>IZIPAY</div>
      <button class="btn btn-izipay btn-block" id="btnFinishSim">Confirmar pago simulado</button>
    `;
  } else {
    izipayBody.innerHTML = `
      <p style="font-size:0.9rem;color:#5f6672;margin-bottom:1rem">Resumen a simular: <strong>${total}</strong> (${method})</p>
      <div class="field">
        <label>Número de tarjeta (ficticio)</label>
        <input type="text" value="4557 •••• •••• 1234" readonly />
      </div>
      <div class="form-row two">
        <div class="field"><label>Vencimiento</label><input type="text" value="12/28" readonly /></div>
        <div class="field"><label>CVV</label><input type="text" value="•••" readonly /></div>
      </div>
      <button class="btn btn-izipay btn-block" id="btnFinishSim">Pagar ${total} (Simulación)</button>
    `;
  }

  document.getElementById("btnFinishSim").addEventListener("click", () => {
    const code = `AT-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    izipayBody.innerHTML = `
      <div class="sim-success">
        <h3 style="justify-content:center;color:#166534">¡Pago simulado con éxito!</h3>
        <p style="font-size:0.9rem;color:#5f6672;margin-top:0.4rem">No se realizó ningún cobro real. Tu código de reserva de demostración es:</p>
        <div class="sim-code">${code}</div>
        <button class="btn btn-primary btn-block" onclick="document.getElementById('izipayModal').classList.remove('open')">Cerrar</button>
      </div>
    `;
  });
});

document.getElementById("closeIzipayModal").addEventListener("click", () => {
  izipayModal.classList.remove("open");
});

izipayModal.addEventListener("click", (e) => {
  if (e.target === izipayModal) izipayModal.classList.remove("open");
});

// Prerreserva por WhatsApp (sin envío de DNI por texto plano)
document.getElementById("btnConfirmBooking").addEventListener("click", () => {
  const name = document.getElementById("bookName").value.trim() || "Viajero";
  const email = document.getElementById("bookEmail").value.trim() || "No indicado";
  const phone = document.getElementById("bookPhone").value.trim() || "No indicado";
  const date = document.getElementById("bookDate").value || "Por confirmar";
  const adults = document.getElementById("bookAdults").value;
  const kids = document.getElementById("bookKids").value;
  const pickup = document.getElementById("bookPickup").value;
  const notes = document.getElementById("bookNotes").value.trim();

  const names = TOURS.filter(t => selectedTourIds.has(t.id)).map(t => t.title).join(", ") || "Ninguno seleccionado";
  const msg = `Hola Alpha Travel, quiero confirmar mi prerreserva:\n\n• Nombre: ${name}\n• Correo: ${email}\n• Teléfono: ${phone}\n• Tours: ${names}\n• Fecha: ${date}\n• Pasajeros: ${adults} adultos, ${kids} niños\n• Recogida: ${pickup}${notes ? `\n• Notas: ${notes}` : ""}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
});

// Contacto
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("cName").value.trim();
  const email = document.getElementById("cEmail").value.trim();
  const message = document.getElementById("cMsg").value.trim();
  const msg = `Hola Alpha Travel, soy ${name} (${email}).\n\nConsulta: ${message}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
});

// Inicialización
document.getElementById("homeToursGrid").innerHTML = TOURS.slice(0, 6).map(createTourCard).join("");
renderCatalog();