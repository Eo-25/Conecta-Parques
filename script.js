/**
 * CONECTA PARQUES - Lógica de Interacción (JavaScript Puro en PascalCase)
 * Resuelve hallazgos de investigación HCI:
 * 1. Información centralizada en tiempo real (horarios, traslado, costos, aforo).
 * 2. Alertas tempranas de restricciones de acceso para evitar desplazamientos fallidos.
 * 3. Prevención de doble envío y confirmación clara con código único de reserva.
 * 4. Filtros simples, búsqueda por intención natural y retorno inmediato sin pérdida de contexto.
 */

"use strict";

/* ==========================================================================
   BASE DE DATOS SIMULADA DE PARQUES Y ACTIVIDADES MUNICIPALES
   ========================================================================== */
const CatalogoParquesMunicipales = [
    {
        Id: "Parque01",
        Nombre: "Parque Zonal Huiracocha Verde",
        DistanciaKm: 1.2,
        TiempoTraslado: "12 min a pie · 5 min en bici",
        Horario: "06:00 a 21:00 hrs",
        Costo: "Ingreso libre (Canchas: S/ 15/hora)",
        EstadoAforo: "Disponible",
        CuposTexto: "Aforo fluido (65% libre)",
        Accesibilidad: ["silla-ruedas", "mascotas", "estacionamiento"],
        Zonas: ["juegos-infantiles", "canchas-deportivas", "ciclovia", "areas-verdes"],
        PalabrasClave: "correr sombra bicis familia tranquilo picnic cESPED futbol",
        CoordX: 28,
        CoordY: 36,
        RestriccionDestacada: "Mascotas permitidas solo con correa en senderos señalizados.",
        RestriccionesCompletas: [
            "Ingreso de mascotas únicamente con correa y kit de limpieza.",
            "Uso obligatorio de casco en el circuito interno de ciclovía.",
            "Canchas sintéticas requieren reserva previa después de las 17:00 hrs."
        ],
        PermiteReservaEspacio: true
    },
    {
        Id: "Parque02",
        Nombre: "Alameda Bosques del Sur",
        DistanciaKm: 0.9,
        TiempoTraslado: "10 min a pie · 4 min en bici",
        Horario: "05:30 a 22:00 hrs",
        Costo: "Ingreso gratuito",
        EstadoAforo: "Disponible",
        CuposTexto: "Espacio amplio disponible",
        Accesibilidad: ["silla-ruedas", "mascotas"],
        Zonas: ["areas-verdes", "ciclovia"],
        PalabrasClave: "caminar leer silencio arboles sombra descansar mascota",
        CoordX: 56,
        CoordY: 28,
        RestriccionDestacada: "Prohibido el ingreso de bicicletas motorizadas o scooters eléctricos.",
        RestriccionesCompletas: [
            "Prohibido el ingreso de vehículos motorizados, motos o scooters eléctricos.",
            "No se permiten parrillas ni fogatas en áreas verdes.",
            "Senderos 100% planos aptos para sillas de ruedas y coches de bebé."
        ],
        PermiteReservaEspacio: false
    },
    {
        Id: "Parque03",
        Nombre: "Complejo Deportivo Los Olivos",
        DistanciaKm: 2.4,
        TiempoTraslado: "25 min a pie · 9 min en bici",
        Horario: "07:00 a 22:30 hrs",
        Costo: "Ingreso libre · Loza deportiva S/ 20/hora",
        EstadoAforo: "Limitado",
        CuposTexto: "Últimas 2 canchas disponibles hoy",
        Accesibilidad: ["silla-ruedas", "estacionamiento"],
        Zonas: ["canchas-deportivas", "juegos-infantiles"],
        PalabrasClave: "deporte voley basquet futbol entrenar torneo noche iluminado",
        CoordX: 72,
        CoordY: 62,
        RestriccionDestacada: "No se permite ingreso con mascotas ni bebidas en envases de vidrio.",
        RestriccionesCompletas: [
            "No se permite el ingreso de mascotas al recinto deportivo.",
            "Prohibido ingresar botellas de vidrio o alimentos a las losas deportivas.",
            "Grupos mayores a 10 personas deben registrar reserva previa."
        ],
        PermiteReservaEspacio: true
    },
    {
        Id: "Parque04",
        Nombre: "Parque Ecológico El Mirador",
        DistanciaKm: 3.8,
        TiempoTraslado: "15 min en bici · 18 min en bus",
        Horario: "07:00 a 18:30 hrs",
        Costo: "Adultos S/ 3.00 · Niños y adulto mayor gratis",
        EstadoAforo: "Disponible",
        CuposTexto: "Alta disponibilidad",
        Accesibilidad: ["estacionamiento"],
        Zonas: ["areas-verdes", "juegos-infantiles"],
        PalabrasClave: "naturaleza mirador aves fotografia familia aire puro fin de semana",
        CoordX: 22,
        CoordY: 74,
        RestriccionDestacada: "Cierre puntual a las 18:30 hrs por iluminación ecológica.",
        RestriccionesCompletas: [
            "Último ingreso permitido hasta las 17:30 hrs.",
            "No está permitido alimentar a la fauna silvestre ni extraer plantas.",
            "Presentar DNI para exoneración de tarifa infantil o adulto mayor."
        ],
        PermiteReservaEspacio: true
    },
    {
        Id: "Parque05",
        Nombre: "Corredor Ciclovía Río Verde",
        DistanciaKm: 1.5,
        TiempoTraslado: "6 min en bici · 15 min a pie",
        Horario: "06:00 a 21:00 hrs",
        Costo: "Acceso libre",
        EstadoAforo: "Disponible",
        CuposTexto: "Tránsito fluido",
        Accesibilidad: ["silla-ruedas", "estacionamiento"],
        Zonas: ["ciclovia", "areas-verdes"],
        PalabrasClave: "bicicleta patines trotar ejercicio rapido despues del trabajo",
        CoordX: 64,
        CoordY: 42,
        RestriccionDestacada: "Velocidad máxima de 20 km/h en tramos compartidos con peatones.",
        RestriccionesCompletas: [
            "Velocidad máxima de 20 km/h para ciclistas.",
            "Cuenta con estación gratuita de inflado y herramientas básicas en el km 2.",
            "Iluminación LED activa desde las 18:00 hrs."
        ],
        PermiteReservaEspacio: false
    },
    {
        Id: "Parque06",
        Nombre: "Parque Infantil y Familiar La Arboleda",
        DistanciaKm: 4.5,
        TiempoTraslado: "20 min en bus · 14 min en auto",
        Horario: "08:00 a 20:00 hrs",
        Costo: "Ingreso gratuito",
        EstadoAforo: "Limitado",
        CuposTexto: "Zona de picnic al 80% de capacidad",
        Accesibilidad: ["silla-ruedas", "mascotas", "estacionamiento"],
        Zonas: ["juegos-infantiles", "areas-verdes"],
        PalabrasClave: "niños cumpleaños juegos seguros inclusivos sombra baños",
        CoordX: 42,
        CoordY: 80,
        RestriccionDestacada: "Juegos infantiles exclusivos para menores de 12 años.",
        RestriccionesCompletas: [
            "Área de juegos mecánicos e inclusivos exclusiva para niños hasta 12 años.",
            "Baños públicos y cambiadores disponibles sin costo.",
            "Reuniones familiares de más de 15 personas requieren aviso municipal."
        ],
        PermiteReservaEspacio: true
    }
];

const CatalogoActividadesSemanales = [
    {
        Id: "Act01",
        Titulo: "Yoga y Estiramiento Post-Jornada",
        ParqueNombre: "Alameda Bosques del Sur",
        DistanciaKm: 0.9,
        TiempoTraslado: "10 min a pie",
        DiaHorario: "Hoy · 18:30 a 19:15 hrs",
        DuracionMin: 45,
        CategoriaEdad: "adultos",
        EtiquetaEdad: "Adultos (18+)",
        Costo: "Gratuito (Cupo municipal)",
        CuposDisponibles: 8,
        Restriccion: "Traer mat o toalla personal. Llegar 5 minutos antes.",
        Descripcion: "Sesión guiada de relajación muscular y respiración al aire libre para liberar tensión tras el trabajo."
    },
    {
        Id: "Act02",
        Titulo: "Taller de Ciclismo Urbano Seguro",
        ParqueNombre: "Corredor Ciclovía Río Verde",
        DistanciaKm: 1.5,
        TiempoTraslado: "6 min en bici",
        DiaHorario: "Miércoles · 17:30 a 18:30 hrs",
        DuracionMin: 60,
        CategoriaEdad: "jovenes",
        EtiquetaEdad: "Jóvenes (12-17)",
        Costo: "Gratuito",
        CuposDisponibles: 5,
        Restriccion: "Obligatorio asistir con bicicleta en buen estado y casco.",
        Descripcion: "Aprende señalización vial, frenado seguro y mecánica rápida en ruta guiada por instructores municipales."
    },
    {
        Id: "Act03",
        Titulo: "Caminata Saludable y Taichí Matutino",
        ParqueNombre: "Parque Zonal Huiracocha Verde",
        DistanciaKm: 1.2,
        TiempoTraslado: "12 min a pie",
        DiaHorario: "Jueves · 08:00 a 09:00 hrs",
        DuracionMin: 60,
        CategoriaEdad: "adulto-mayor",
        EtiquetaEdad: "Adulto mayor (60+)",
        Costo: "Gratuito",
        CuposDisponibles: 14,
        Restriccion: "Usar calzado cómodo y gorra para el sol. Punto de encuentro: Puerta 1.",
        Descripcion: "Actividad de bajo impacto enfocada en equilibrio, movilidad articular y socialización vecinal."
    },
    {
        Id: "Act04",
        Titulo: "Juegos Motores y Exploración Verde",
        ParqueNombre: "Parque Infantil La Arboleda",
        DistanciaKm: 4.5,
        TiempoTraslado: "20 min en bus",
        DiaHorario: "Sábado · 10:30 a 11:15 hrs",
        DuracionMin: 45,
        CategoriaEdad: "infantil",
        EtiquetaEdad: "Infantil (4-11 años)",
        Costo: "Gratuito",
        CuposDisponibles: 4,
        Restriccion: "Cada niño debe asistir acompañado de un adulto responsable.",
        Descripcion: "Circuitos lúdicos y búsqueda de tesoros naturales diseñados para estimular la coordinación infantil."
    },
    {
        Id: "Act05",
        Titulo: "Torneo Relámpago de Vóley Mixto",
        ParqueNombre: "Complejo Deportivo Los Olivos",
        DistanciaKm: 2.4,
        TiempoTraslado: "9 min en bici",
        DiaHorario: "Sábado · 16:00 a 17:30 hrs",
        DuracionMin: 90,
        CategoriaEdad: "adultos",
        EtiquetaEdad: "Adultos (18+)",
        Costo: "S/ 5.00 por participante",
        CuposDisponibles: 6,
        Restriccion: "Prohibido calzado con toperoles metálicos. No se admiten mascotas en cancha.",
        Descripcion: "Encuentros recreativos por equipos para vecinos del distrito con arbitraje municipal incluido."
    },
    {
        Id: "Act06",
        Titulo: "Avistamiento de Aves y Picnic Familiar",
        ParqueNombre: "Parque Ecológico El Mirador",
        DistanciaKm: 3.8,
        TiempoTraslado: "15 min en bici",
        DiaHorario: "Domingo · 09:00 a 10:30 hrs",
        DuracionMin: 90,
        CategoriaEdad: "familiar",
        EtiquetaEdad: "Toda la familia",
        Costo: "Ingreso S/ 3.00 (Actividad gratis)",
        CuposDisponibles: 12,
        Restriccion: "Mantener silencio en zonas de observación. No dejar residuos.",
        Descripcion: "Recorrido guiado por biólogos municipales para reconocer especies locales y disfrutar en familia."
    }
];

/* ==========================================================================
   ESTADO GLOBAL DE LA APLICACIÓN
   ========================================================================== */
const EstadoAplicacion = {
    CantidadParquesVisibles: 4,
    ParqueSeleccionadoId: null,
    ReservasConfirmadas: {}, // Almacena códigos por Id para evitar duplicados accidentales
    UltimoElementoEnfocado: null
};

/* ==========================================================================
   INICIALIZACIÓN AL CARGAR EL DOM
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    InicializarEventosFiltros();
    RenderizarParquesYMapa();
    RenderizarActividades();
});

function InicializarEventosFiltros() {
    // Filtros sección izquierda (Parques)
    const EntradaBusqueda = document.getElementById("EntradaBusquedaParque");
    const FiltroAccesibilidad = document.getElementById("FiltroAccesibilidad");
    const FiltroProximidadParque = document.getElementById("FiltroProximidadParque");
    const FiltroZonaJuegos = document.getElementById("FiltroZonaJuegos");
    const BotonLimpiarParques = document.getElementById("BotonLimpiarFiltrosParques");
    const BotonBuscarMas = document.getElementById("BotonBuscarMasParques");

    EntradaBusqueda.addEventListener("input", () => {
        EstadoAplicacion.CantidadParquesVisibles = 4;
        RenderizarParquesYMapa();
    });

    [FiltroAccesibilidad, FiltroProximidadParque, FiltroZonaJuegos].forEach((Selector) => {
        Selector.addEventListener("change", () => {
            EstadoAplicacion.CantidadParquesVisibles = 4;
            RenderizarParquesYMapa();
        });
    });

    BotonLimpiarParques.addEventListener("click", () => {
        EntradaBusqueda.value = "";
        FiltroAccesibilidad.value = "todos";
        FiltroProximidadParque.value = "todos";
        FiltroZonaJuegos.value = "todos";
        EstadoAplicacion.CantidadParquesVisibles = 4;
        EstadoAplicacion.ParqueSeleccionadoId = null;
        RenderizarParquesYMapa();
    });

    BotonBuscarMas.addEventListener("click", () => {
        EstadoAplicacion.CantidadParquesVisibles += 4;
        RenderizarParquesYMapa();
    });

    // Filtros sección derecha (Actividades)
    const FiltroEdad = document.getElementById("FiltroEdadActividad");
    const FiltroDuracion = document.getElementById("FiltroDuracionActividad");
    const FiltroProximidadAct = document.getElementById("FiltroProximidadActividad");
    const BotonLimpiarAct = document.getElementById("BotonLimpiarFiltrosActividades");

    [FiltroEdad, FiltroDuracion, FiltroProximidadAct].forEach((Selector) => {
        Selector.addEventListener("change", RenderizarActividades);
    });

    BotonLimpiarAct.addEventListener("click", () => {
        FiltroEdad.value = "todos";
        FiltroDuracion.value = "todos";
        FiltroProximidadAct.value = "todos";
        RenderizarActividades();
    });

    // Modal y botón Regresar
    const SuperposicionModal = document.getElementById("SuperposicionModal");
    const BotonRegresar = document.getElementById("BotonRegresarModal");

    BotonRegresar.addEventListener("click", CerrarModalDetalle);

    SuperposicionModal.addEventListener("click", (Evento) => {
        if (Evento.target === SuperposicionModal) {
            CerrarModalDetalle();
        }
    });

    document.addEventListener("keydown", (Evento) => {
        if (Evento.key === "Escape" && !SuperposicionModal.classList.contains("Oculto")) {
            CerrarModalDetalle();
        }
    });
}

/* ==========================================================================
   FILTRADO Y RENDERIZADO DE PARQUES + MAPA INTERACTIVO SIMULADO
   ========================================================================== */
function ObtenerParquesFiltrados() {
    const TextoBusqueda = document.getElementById("EntradaBusquedaParque").value.trim().toLowerCase();
    const Accesibilidad = document.getElementById("FiltroAccesibilidad").value;
    const ProximidadMax = document.getElementById("FiltroProximidadParque").value;
    const Zona = document.getElementById("FiltroZonaJuegos").value;

    return CatalogoParquesMunicipales.filter((Parque) => {
        // Búsqueda por intención en lenguaje natural
        if (TextoBusqueda !== "") {
            const ContenidoBuscable = `${Parque.Nombre} ${Parque.PalabrasClave} ${Parque.RestriccionDestacada}`.toLowerCase();
            if (!ContenidoBuscable.includes(TextoBusqueda)) {
                return false;
            }
        }

        if (Accesibilidad !== "todos" && !Parque.Accesibilidad.includes(Accesibilidad)) {
            return false;
        }

        if (ProximidadMax !== "todos" && Parque.DistanciaKm > parseFloat(ProximidadMax)) {
            return false;
        }

        if (Zona !== "todos" && !Parque.Zonas.includes(Zona)) {
            return false;
        }

        return true;
    });
}

function RenderizarParquesYMapa() {
    const ParquesFiltrados = ObtenerParquesFiltrados();
    const ContenedorMarcadores = document.getElementById("ContenedorMarcadoresMapa");
    const ContadorPines = document.getElementById("ContadorPinesMapa");
    const ListaResultados = document.getElementById("ListaResultadosParques");
    const ResumenResultados = document.getElementById("ResumenResultadosParques");
    const BotonBuscarMas = document.getElementById("BotonBuscarMasParques");

    // 1. Actualizar pines en el mapa simulado
    ContenedorMarcadores.innerHTML = "";
    ContadorPines.textContent = `${ParquesFiltrados.length} ${ParquesFiltrados.length === 1 ? "espacio visible" : "espacios visibles"}`;

    ParquesFiltrados.forEach((Parque) => {
        const BotonPin = document.createElement("button");
        BotonPin.type = "button";
        BotonPin.className = `PinMapa ${Parque.EstadoAforo === "Limitado" ? "Limitado" : ""} ${EstadoAplicacion.ParqueSeleccionadoId === Parque.Id ? "Activo" : ""}`;
        BotonPin.style.left = `${Parque.CoordX}%`;
        BotonPin.style.top = `${Parque.CoordY}%`;
        BotonPin.setAttribute("aria-label", `${Parque.Nombre}, a ${Parque.DistanciaKm} km. ${Parque.CuposTexto}. Pulsa para ver detalles.`);
        BotonPin.innerHTML = `<span>📍 ${Parque.Nombre.split(" ").slice(0, 2).join(" ")} (${Parque.DistanciaKm} km)</span>`;

        BotonPin.addEventListener("click", () => {
            EstadoAplicacion.ParqueSeleccionadoId = Parque.Id;
            RenderizarParquesYMapa();
            AbrirModalDetalleParque(Parque.Id, BotonPin);
        });

        ContenedorMarcadores.appendChild(BotonPin);
    });

    // 2. Renderizar tarjetas de parques con paginación controlada ("Buscar más")
    ListaResultados.innerHTML = "";

    if (ParquesFiltrados.length === 0) {
        ResumenResultados.textContent = "0 parques encontrados con estos criterios";
        BotonBuscarMas.style.display = "none";
        ListaResultados.innerHTML = `
            <div class="EstadoVacio">
                <p>No encontramos parques que coincidan exactamente con todos los filtros elegidos.</p>
                <button type="button" class="BotonSecundarioPequeno" onclick="document.getElementById('BotonLimpiarFiltrosParques').click()">
                    Restablecer filtros de parques
                </button>
            </div>
        `;
        return;
    }

    const ParquesMostrados = ParquesFiltrados.slice(0, EstadoAplicacion.CantidadParquesVisibles);
    ResumenResultados.textContent = `Mostrando ${ParquesMostrados.length} de ${ParquesFiltrados.length} parques cercanos`;

    ParquesMostrados.forEach((Parque) => {
        const Tarjeta = document.createElement("article");
        Tarjeta.className = `TarjetaItem ${EstadoAplicacion.ParqueSeleccionadoId === Parque.Id ? "Resaltada" : ""}`;

        const EtiquetasZonasHtml = Parque.Zonas.map((Z) => `<span class="EtiquetaChip">${FormatearEtiquetaZona(Z)}</span>`).join("");
        const YaReservado = Boolean(EstadoAplicacion.ReservasConfirmadas[Parque.Id]);

        Tarjeta.innerHTML = `
            <div class="CabeceraTarjeta">
                <h3 class="TituloTarjeta">${Parque.Nombre}</h3>
                <span class="InsigniaEstado ${Parque.EstadoAforo}">${Parque.CuposTexto}</span>
            </div>
            <div class="MetaDatosRapidos">
                <span class="DatoClave"><strong>Distancia:</strong> ${Parque.DistanciaKm} km (${Parque.TiempoTraslado})</span>
                <span class="DatoClave"><strong>Horario:</strong> ${Parque.Horario}</span>
            </div>
            <div class="EtiquetasCaracteristicas">
                ${EtiquetasZonasHtml}
            </div>
            <div class="AlertaRestriccionBreve" role="note">
                <strong>Aviso importante:</strong> ${Parque.RestriccionDestacada}
            </div>
            <div class="PieTarjetaAcciones">
                <span class="PrecioTexto">${Parque.Costo}</span>
                <div class="GrupoBotonesTarjeta">
                    <button type="button" class="BotonDetalle" data-accion="detalle-parque" data-id="${Parque.Id}">
                        Consultar detalles
                    </button>
                    ${Parque.PermiteReservaEspacio ? `
                        <button type="button" class="BotonPrincipalTerracota" data-accion="reservar-parque" data-id="${Parque.Id}">
                            ${YaReservado ? "✓ Reserva confirmada" : "Reservar espacio"}
                        </button>
                    ` : ""}
                </div>
            </div>
        `;

        ListaResultados.appendChild(Tarjeta);
    });

    // Asignar eventos a los botones recién creados
    ListaResultados.querySelectorAll("button[data-id]").forEach((Boton) => {
        Boton.addEventListener("click", () => {
            const ParqueId = Boton.getAttribute("data-id");
            EstadoAplicacion.ParqueSeleccionadoId = ParqueId;
            AbrirModalDetalleParque(ParqueId, Boton);
        });
    });

    // Control del botón "Buscar más"
    if (ParquesMostrados.length < ParquesFiltrados.length) {
        const Restantes = ParquesFiltrados.length - ParquesMostrados.length;
        BotonBuscarMas.style.display = "block";
        BotonBuscarMas.textContent = `Buscar más parques (${Restantes} más disponibles)`;
    } else {
        BotonBuscarMas.style.display = "none";
    }
}

function FormatearEtiquetaZona(CodigoZona) {
    const MapaNombres = {
        "juegos-infantiles": "Juegos infantiles",
        "canchas-deportivas": "Canchas deportivas",
        "ciclovia": "Ciclovía",
        "areas-verdes": "Áreas verdes y picnic"
    };
    return MapaNombres[CodigoZona] || CodigoZona;
}

function FormatearEtiquetaAccesibilidad(CodigoAcc) {
    const MapaAcc = {
        "silla-ruedas": "Rampas y acceso universal",
        "mascotas": "Pet-friendly (con correa)",
        "estacionamiento": "Estacionamiento bici/auto"
    };
    return MapaAcc[CodigoAcc] || CodigoAcc;
}

/* ==========================================================================
   FILTRADO Y RENDERIZADO DE ACTIVIDADES SEMANALES (Sección Derecha)
   ========================================================================== */
function ObtenerActividadesFiltradas() {
    const Edad = document.getElementById("FiltroEdadActividad").value;
    const Duracion = document.getElementById("FiltroDuracionActividad").value;
    const ProximidadMax = document.getElementById("FiltroProximidadActividad").value;

    return CatalogoActividadesSemanales.filter((Act) => {
        if (Edad !== "todos" && Act.CategoriaEdad !== Edad) {
            return false;
        }
        if (Duracion !== "todos" && Act.DuracionMin !== parseInt(Duracion, 10)) {
            return false;
        }
        if (ProximidadMax !== "todos" && Act.DistanciaKm > parseFloat(ProximidadMax)) {
            return false;
        }
        return true;
    });
}

function RenderizarActividades() {
    const ActividadesFiltradas = ObtenerActividadesFiltradas();
    const ContenedorLista = document.getElementById("ListaTarjetasActividades");
    const Resumen = document.getElementById("ResumenResultadosActividades");

    ContenedorLista.innerHTML = "";

    if (ActividadesFiltradas.length === 0) {
        Resumen.textContent = "0 actividades encontradas con estos filtros";
        ContenedorLista.innerHTML = `
            <div class="EstadoVacio">
                <p>No hay actividades programadas que coincidan con esa combinación de filtros.</p>
                <button type="button" class="BotonSecundarioPequeno" onclick="document.getElementById('BotonLimpiarFiltrosActividades').click()">
                    Ver todas las actividades
                </button>
            </div>
        `;
        return;
    }

    Resumen.textContent = `Mostrando ${ActividadesFiltradas.length} ${ActividadesFiltradas.length === 1 ? "actividad disponible" : "actividades disponibles"}`;

    ActividadesFiltradas.forEach((Act) => {
        const ReservaExistente = EstadoAplicacion.ReservasConfirmadas[Act.Id];
        const CuposActuales = ReservaExistente ? Math.max(0, Act.CuposDisponibles - ReservaExistente.Personas) : Act.CuposDisponibles;

        const Tarjeta = document.createElement("article");
        Tarjeta.className = "TarjetaItem";
        Tarjeta.innerHTML = `
            <div class="CabeceraTarjeta">
                <h3 class="TituloTarjeta">${Act.Titulo}</h3>
                <span class="InsigniaEstado ${CuposActuales <= 5 ? "Limitado" : "Disponible"}">
                    ${CuposActuales} cupos libres
                </span>
            </div>
            <div class="MetaDatosRapidos">
                <span class="DatoClave"><strong>Lugar:</strong> ${Act.ParqueNombre} (${Act.DistanciaKm} km · ${Act.TiempoTraslado})</span>
                <span class="DatoClave"><strong>Cuándo:</strong> ${Act.DiaHorario} (${Act.DuracionMin} min)</span>
            </div>
            <div class="EtiquetasCaracteristicas">
                <span class="EtiquetaChip">${Act.EtiquetaEdad}</span>
                <span class="EtiquetaChip">Duración: ${Act.DuracionMin} min</span>
            </div>
            <div class="AlertaRestriccionBreve" role="note">
                <strong>Requisito:</strong> ${Act.Restriccion}
            </div>
            <div class="PieTarjetaAcciones">
                <span class="PrecioTexto">${Act.Costo}</span>
                <div class="GrupoBotonesTarjeta">
                    <button type="button" class="BotonDetalle" data-accion="detalle-actividad" data-id="${Act.Id}">
                        Detalles
                    </button>
                    <button type="button" class="BotonPrincipalTerracota" data-accion="reservar-actividad" data-id="${Act.Id}">
                        ${ReservaExistente ? "✓ Inscrito" : "Reservar cupo"}
                    </button>
                </div>
            </div>
        `;

        ContenedorLista.appendChild(Tarjeta);
    });

    ContenedorLista.querySelectorAll("button[data-id]").forEach((Boton) => {
        Boton.addEventListener("click", () => {
            const ActividadId = Boton.getAttribute("data-id");
            AbrirModalDetalleActividad(ActividadId, Boton);
        });
    });
}

/* ==========================================================================
   MODAL DE DETALLES, RESERVA EN 1 PASO Y CONFIRMACIÓN INMEDIATA
   ========================================================================== */
function AbrirModalDetalleParque(ParqueId, ElementoDisparador) {
    const Parque = CatalogoParquesMunicipales.find((P) => P.Id === ParqueId);
    if (!Parque) return;

    EstadoAplicacion.UltimoElementoEnfocado = ElementoDisparador;
    document.getElementById("EtiquetaTipoModal").textContent = "Ficha de Espacio Público";

    const ListaAccesibilidad = Parque.Accesibilidad.map(FormatearEtiquetaAccesibilidad).join(" · ");
    const ListaRestriccionesHtml = Parque.RestriccionesCompletas.map((R) => `<li>${R}</li>`).join("");
    const ReservaGuardada = EstadoAplicacion.ReservasConfirmadas[Parque.Id];

    const CuerpoModal = document.getElementById("CuerpoModalDetalle");
    CuerpoModal.innerHTML = `
        <h3 id="TituloModalDetalle" class="TituloDetalleModal">${Parque.Nombre}</h3>
        <p class="SubtituloDetalleModal">Estado actual: <strong>${Parque.CuposTexto}</strong></p>

        <div class="CuadriculaInfoDetalle">
            <div class="CajaDatoDetalle">
                <strong>Distancia y Traslado</strong>
                <span>${Parque.DistanciaKm} km (${Parque.TiempoTraslado})</span>
            </div>
            <div class="CajaDatoDetalle">
                <strong>Horario de Atención</strong>
                <span>${Parque.Horario}</span>
            </div>
            <div class="CajaDatoDetalle">
                <strong>Tarifas y Costos</strong>
                <span>${Parque.Costo}</span>
            </div>
            <div class="CajaDatoDetalle">
                <strong>Accesibilidad</strong>
                <span>${ListaAccesibilidad}</span>
            </div>
        </div>

        <div class="BloqueRestriccionesModal">
            <h4>Condiciones y Restricciones del Recinto (Verifica antes de ir)</h4>
            <ul>${ListaRestriccionesHtml}</ul>
        </div>

        ${Parque.PermiteReservaEspacio ? ConstruirFormularioReservaHtml(Parque.Id, "Reserva rápida de cancha o zona familiar", ReservaGuardada) : `
            <div class="CajaDatoDetalle">
                <strong>Acceso Libre sin Reserva</strong>
                <span>Este espacio no requiere inscripción previa. Puedes acudir directamente dentro del horario indicado.</span>
            </div>
        `}
    `;

    ConfigurarEventosFormularioReserva(Parque.Id, "parque");
    MostrarModal();
}

function AbrirModalDetalleActividad(ActividadId, ElementoDisparador) {
    const Act = CatalogoActividadesSemanales.find((A) => A.Id === ActividadId);
    if (!Act) return;

    EstadoAplicacion.UltimoElementoEnfocado = ElementoDisparador;
    document.getElementById("EtiquetaTipoModal").textContent = "Actividad Municipal";

    const ReservaGuardada = EstadoAplicacion.ReservasConfirmadas[Act.Id];
    const CuposRestantes = ReservaGuardada ? Math.max(0, Act.CuposDisponibles - ReservaGuardada.Personas) : Act.CuposDisponibles;

    const CuerpoModal = document.getElementById("CuerpoModalDetalle");
    CuerpoModal.innerHTML = `
        <h3 id="TituloModalDetalle" class="TituloDetalleModal">${Act.Titulo}</h3>
        <p class="SubtituloDetalleModal">${Act.Descripcion}</p>

        <div class="CuadriculaInfoDetalle">
            <div class="CajaDatoDetalle">
                <strong>Ubicación y Traslado</strong>
                <span>${Act.ParqueNombre} (${Act.DistanciaKm} km · ${Act.TiempoTraslado})</span>
            </div>
            <div class="CajaDatoDetalle">
                <strong>Día, Hora y Duración</strong>
                <span>${Act.DiaHorario} (${Act.DuracionMin} min)</span>
            </div>
            <div class="CajaDatoDetalle">
                <strong>Costo</strong>
                <span>${Act.Costo}</span>
            </div>
            <div class="CajaDatoDetalle">
                <strong>Público y Disponibilidad</strong>
                <span>${Act.EtiquetaEdad} · ${CuposRestantes} cupos disponibles</span>
            </div>
        </div>

        <div class="BloqueRestriccionesModal">
            <h4>Condiciones y Requisitos de Participación</h4>
            <ul>
                <li>${Act.Restriccion}</li>
                <li>Tolerancia máxima de llegada: 10 minutos después del inicio.</li>
            </ul>
        </div>

        ${ConstruirFormularioReservaHtml(Act.Id, "Inscripción en 1 solo paso (Sin trámites largos)", ReservaGuardada)}
    `;

    ConfigurarEventosFormularioReserva(Act.Id, "actividad");
    MostrarModal();
}

function ConstruirFormularioReservaHtml(ItemId, TituloBloque, ReservaGuardada) {
    if (ReservaGuardada) {
        return `
            <div class="MensajeConfirmacionReserva" role="status" aria-live="polite">
                <h4>✓ ¡Tu reserva ya está confirmada!</h4>
                <p>Titular: <strong>${ReservaGuardada.Nombre}</strong> · Asistentes: <strong>${ReservaGuardada.Personas}</strong></p>
                <p>Muestra este código al ingresar al recinto (no necesitas imprimirlo):</p>
                <span class="CodigoReserva">${ReservaGuardada.Codigo}</span>
            </div>
        `;
    }

    return `
        <form id="FormularioReservaUnicoPaso" class="FormularioReservaRapida" data-item-id="${ItemId}">
            <h4>${TituloBloque}</h4>
            <div class="FilaCamposReserva">
                <div class="GrupoCampo">
                    <label for="NombreVecinoReserva" class="EtiquetaCampo">Tu nombre completo *</label>
                    <input type="text" id="NombreVecinoReserva" class="CampoTexto" placeholder="Ej. María Fernández" required minlength="3">
                </div>
                <div class="GrupoCampo">
                    <label for="CantidadPersonasReserva" class="EtiquetaCampo">Asistentes *</label>
                    <select id="CantidadPersonasReserva" class="SelectorFiltro">
                        <option value="1">1 persona</option>
                        <option value="2">2 personas</option>
                        <option value="3">3 personas</option>
                        <option value="4">4 personas</option>
                        <option value="5">5 personas (grupo)</option>
                    </select>
                </div>
            </div>
            <button type="submit" id="BotonConfirmarReserva" class="BotonPrincipalTerracota" style="width: 100%;">
                Confirmar reserva ahora
            </button>
            <div id="ContenedorFeedbackReserva" aria-live="polite"></div>
        </form>
    `;
}

function ConfigurarEventosFormularioReserva(ItemId, TipoItem) {
    const Formulario = document.getElementById("FormularioReservaUnicoPaso");
    if (!Formulario) return;

    Formulario.addEventListener("submit", (Evento) => {
        Evento.preventDefault();

        const BotonEnviar = document.getElementById("BotonConfirmarReserva");
        const InputNombre = document.getElementById("NombreVecinoReserva");
        const SelectPersonas = document.getElementById("CantidadPersonasReserva");
        const ContenedorFeedback = document.getElementById("ContenedorFeedbackReserva");

        // Prevención de doble clic / envío duplicado (Hallazgo entrevista 3)
        if (BotonEnviar.disabled) return;

        const NombreLimpio = InputNombre.value.trim();
        if (NombreLimpio.length < 3) {
            InputNombre.focus();
            return;
        }

        BotonEnviar.disabled = true;
        BotonEnviar.textContent = "Procesando confirmación...";

        setTimeout(() => {
            const CodigoGenerado = `CP-${Math.floor(100000 + Math.random() * 900000)}`;
            const CantidadPersonas = parseInt(SelectPersonas.value, 10);

            EstadoAplicacion.ReservasConfirmadas[ItemId] = {
                Nombre: NombreLimpio,
                Personas: CantidadPersonas,
                Codigo: CodigoGenerado
            };

            BotonEnviar.textContent = "✓ Reserva confirmada";
            InputNombre.disabled = true;
            SelectPersonas.disabled = true;

            ContenedorFeedback.innerHTML = `
                <div class="MensajeConfirmacionReserva" role="status">
                    <h4>✓ ¡Reserva confirmada con éxito!</h4>
                    <p>Hemos reservado espacio para <strong>${CantidadPersonas} ${CantidadPersonas === 1 ? "persona" : "personas"}</strong> a nombre de <strong>${NombreLimpio}</strong>.</p>
                    <p>Código de comprobante municipal:</p>
                    <span class="CodigoReserva">${CodigoGenerado}</span>
                </div>
            `;

            // Actualizar tarjetas en segundo plano para reflejar el estado
            if (TipoItem === "parque") {
                RenderizarParquesYMapa();
            } else {
                RenderizarActividades();
            }
        }, 350);
    });
}

function MostrarModal() {
    const Superposicion = document.getElementById("SuperposicionModal");
    Superposicion.classList.remove("Oculto");
    document.body.style.overflow = "hidden";
    document.getElementById("BotonRegresarModal").focus();
}

function CerrarModalDetalle() {
    const Superposicion = document.getElementById("SuperposicionModal");
    Superposicion.classList.add("Oculto");
    document.body.style.overflow = "";

    if (EstadoAplicacion.UltimoElementoEnfocado) {
        EstadoAplicacion.UltimoElementoEnfocado.focus();
    }
}
