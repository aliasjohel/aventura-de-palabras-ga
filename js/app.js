// ====================
// Elementos del DOM
// ====================
const btnSiguiente = document.getElementById("btnSiguiente");
const btnReintentar = document.getElementById("btnReintentar");
const btnPista = document.getElementById("btnPista");
const textoPista = document.getElementById("textoPista");
const textoMonedas = document.getElementById("textoMonedas");

const textoXP = document.getElementById("textoXP");
const textoCristales = document.getElementById("textoCristales");
const panelCristales = document.getElementById("panelCristales");
const ranuraCristalBosque = document.getElementById("ranuraCristalBosque");
const cristalPanelBosque = document.getElementById("cristalPanelBosque");
const ranuraCristalCumbres = document.getElementById("ranuraCristalCumbres");
const cristalPanelCumbres = document.getElementById("cristalPanelCumbres");
const ranuraCristalHielo = document.getElementById("ranuraCristalHielo");
const cristalPanelHielo = document.getElementById("cristalPanelHielo");
const pantallaMenu = document.getElementById("pantallaMenu");
const pantallaJuego = document.getElementById("pantallaJuego");
const pantallaSalaVersus = document.getElementById("pantallaSalaVersus");
const pantallaSeleccionPersonajeVersus = document.getElementById(
  "pantallaSeleccionPersonajeVersus",
);
const pantallaPreparacionVersus = document.getElementById(
  "pantallaPreparacionVersus",
);
const pantallaVersus = document.getElementById("pantallaVersus");
const pantallaArcade = document.getElementById("pantallaArcade");
const marcoVersus = document.getElementById("marcoVersus");

const btnJugar = document.getElementById("btnJugar");
const btnVersus = document.getElementById("btnVersus");
const btnArcade = document.getElementById("btnArcade");
const btnSalirArcade = document.getElementById("btnSalirArcade");
const btnSalirArcadeVertical = document.getElementById("btnSalirArcadeVertical");
const pisosArcade = document.getElementById("pisosArcade");
const estadoArcade = document.getElementById("estadoArcade");
const etiquetaPisoArcade = document.getElementById("etiquetaPisoArcade");
const imagenRivalArcade = document.getElementById("imagenRivalArcade");
const nombreRivalArcade = document.getElementById("nombreRivalArcade");
const habilidadRivalArcade = document.getElementById("habilidadRivalArcade");
const dificultadArcade = document.getElementById("dificultadArcade");
const btnCombatirArcade = document.getElementById("btnCombatirArcade");
const btnTutorialVersus = document.getElementById("btnTutorialVersus");
const modalTutorialVersus = document.getElementById("modalTutorialVersus");
const bienvenidaTutorialVersus = document.getElementById("bienvenidaTutorialVersus");
const pasoTutorialVersus = document.getElementById("pasoTutorialVersus");
const progresoTutorialVersus = document.getElementById("progresoTutorialVersus");
const btnCerrarTutorialVersus = document.getElementById("btnCerrarTutorialVersus");
const btnComenzarTutorialVersus = document.getElementById("btnComenzarTutorialVersus");
const btnOmitirTutorialVersus = document.getElementById("btnOmitirTutorialVersus");
const numeroPasoTutorialVersus = document.getElementById("numeroPasoTutorialVersus");
const tituloPasoTutorialVersus = document.getElementById("tituloPasoTutorialVersus");
const descripcionPasoTutorialVersus = document.getElementById("descripcionPasoTutorialVersus");
const accionPasoTutorialVersus = document.getElementById("accionPasoTutorialVersus");
const btnSiguienteTutorialVersus = document.getElementById("btnSiguienteTutorialVersus");
const btnConfiguracion = document.getElementById("btnConfiguracion");
const modalConfiguracion = document.getElementById("modalConfiguracion");
const btnCerrarConfiguracion = document.getElementById("btnCerrarConfiguracion");
const vibracionAtaques = document.getElementById("vibracionAtaques");
const estadoVibracion = document.getElementById("estadoVibracion");
const btnSalirSalaVersus = document.getElementById("btnSalirSalaVersus");
const btnSalirSalaVersusVertical = document.getElementById("btnSalirSalaVersusVertical");
const inicioSalaVersus = document.getElementById("inicioSalaVersus");
const esperaSalaVersus = document.getElementById("esperaSalaVersus");
const aliasSalaVersus = document.getElementById("aliasSalaVersus");
const codigoSalaVersus = document.getElementById("codigoSalaVersus");
const btnCrearSalaVersus = document.getElementById("btnCrearSalaVersus");
const btnUnirseSalaVersus = document.getElementById("btnUnirseSalaVersus");
const errorSalaVersus = document.getElementById("errorSalaVersus");
const codigoCreadoVersus = document.getElementById("codigoCreadoVersus");
const btnCopiarCodigoVersus = document.getElementById("btnCopiarCodigoVersus");
const jugadoresSalaVersus = document.getElementById("jugadoresSalaVersus");
const estadoSalaVersus = document.getElementById("estadoSalaVersus");
const btnRivalPruebaVersus = document.getElementById("btnRivalPruebaVersus");
const btnContinuarSalaVersus = document.getElementById("btnContinuarSalaVersus");
const notaAdaptadorVersus = document.querySelector(".nota-adaptador-versus");
const estadoCuentaVersus = document.getElementById("estadoCuentaVersus");
const registroCuentaVersus = document.getElementById("registroCuentaVersus");
const correoCuentaVersus = document.getElementById("correoCuentaVersus");
const btnGuardarCuentaVersus = document.getElementById("btnGuardarCuentaVersus");
const btnEntrarCuentaVersus = document.getElementById("btnEntrarCuentaVersus");
const btnGoogleCuentaVersus = document.getElementById("btnGoogleCuentaVersus");
const crearPerfilVersus = document.getElementById("crearPerfilVersus");
const aliasPerfilVersus = document.getElementById("aliasPerfilVersus");
const btnGuardarPerfilVersus = document.getElementById("btnGuardarPerfilVersus");
const contenidoAmigosVersus = document.getElementById("contenidoAmigosVersus");
const codigoAmigoVersus = document.getElementById("codigoAmigoVersus");
const btnCopiarCodigoAmigoVersus = document.getElementById("btnCopiarCodigoAmigoVersus");
const formAgregarAmigoVersus = document.getElementById("formAgregarAmigoVersus");
const codigoNuevoAmigoVersus = document.getElementById("codigoNuevoAmigoVersus");
const solicitudesAmigosVersus = document.getElementById("solicitudesAmigosVersus");
const invitacionesVersus = document.getElementById("invitacionesVersus");
const listaAmigosVersus = document.getElementById("listaAmigosVersus");
const mensajeAmigosVersus = document.getElementById("mensajeAmigosVersus");
const btnSalirSeleccionPersonajeVersus = document.getElementById(
  "btnSalirSeleccionPersonajeVersus",
);
const btnSalirSeleccionPersonajeVersusVertical = document.getElementById(
  "btnSalirSeleccionPersonajeVersusVertical",
);
const btnConfirmarPersonajeVersus = document.getElementById(
  "btnConfirmarPersonajeVersus",
);
const etiquetaSeleccionPersonajeVersus = document.getElementById("etiquetaSeleccionPersonajeVersus");
const tituloSeleccionPersonajeVersus = document.getElementById("tituloSeleccionPersonajeVersus");
const detalleSeleccionPersonajeVersus = document.getElementById("detalleSeleccionPersonajeVersus");
const estadoPersonajePropioVersus = document.getElementById("estadoPersonajePropioVersus");
const estadoPersonajeRivalVersus = document.getElementById("estadoPersonajeRivalVersus");
const tarjetasPersonajesVersus = [
  ...document.querySelectorAll(".tarjeta-personaje-versus"),
];
const btnSalirPreparacionVersus = document.getElementById(
  "btnSalirPreparacionVersus",
);
const btnSalirPreparacionVersusVertical = document.getElementById(
  "btnSalirPreparacionVersusVertical",
);
const formPreparacionVersus = document.getElementById("formPreparacionVersus");
const tematicaVersus = document.getElementById("tematicaVersus");
const inputsPalabrasVersus = [...document.querySelectorAll(".input-palabra-versus")];
const btnsFijarPalabrasVersus = [...document.querySelectorAll(".btn-fijar-palabra-versus")];
const btnConfirmarPalabrasVersus = document.getElementById("btnConfirmarPalabrasVersus");
const btnPalabrasAleatoriasVersus = document.getElementById("btnPalabrasAleatoriasVersus");
const btnCompletarPalabrasPruebasVersus = document.getElementById(
  "btnCompletarPalabrasPruebasVersus",
);
const esperaRivalVersus = document.getElementById("esperaRivalVersus");
const tituloEsperaRivalVersus = esperaRivalVersus.querySelector("strong");
const textoEsperaRivalVersus = esperaRivalVersus.querySelector("p");
const estadoPreparacionRivalVersus = document.getElementById(
  "estadoPreparacionRivalVersus",
);
const btnSalirVersus = document.getElementById("btnSalirVersus");
const btnSalirVersusVertical = document.getElementById(
  "btnSalirVersusVertical",
);
const tecladoVersus = document.getElementById("tecladoVersus");
const vidasVersusUno = document.getElementById("vidasVersusUno");
const vidasVersusDos = document.getElementById("vidasVersusDos");
const tiempoVersusUno = document.getElementById("tiempoVersusUno");
const tiempoVersusDos = document.getElementById("tiempoVersusDos");
const textoTiempoVersusUno = document.getElementById("textoTiempoVersusUno");
const textoTiempoVersusDos = document.getElementById("textoTiempoVersusDos");
const mensajeRondaVersus = document.getElementById("mensajeRondaVersus");
const btnHabilidadVersus = document.getElementById("btnHabilidadVersus");
const iconoHabilidadVersus = document.getElementById("iconoHabilidadVersus");
const nombreHabilidadVersus = document.getElementById("nombreHabilidadVersus");
const cargaHabilidadVersus = document.getElementById("cargaHabilidadVersus");
const progresoHabilidadVersus = document.getElementById("progresoHabilidadVersus");
const animacionHabilidadVersus = document.getElementById("animacionHabilidadVersus");
const vistaImpactoRivalVersus = document.getElementById("vistaImpactoRivalVersus");
const nombreImpactoRivalVersus = document.getElementById("nombreImpactoRivalVersus");
const miniTecladoRivalVersus = document.getElementById("miniTecladoRivalVersus");
const detalleImpactoRivalVersus = document.getElementById("detalleImpactoRivalVersus");
const tituloVersus = document.getElementById("tituloVersus");
const tituloProgresoUno = document.getElementById("tituloProgresoUno");
const tituloProgresoDos = document.getElementById("tituloProgresoDos");
const desafioJugadorVersus = document.getElementById("desafioJugadorVersus");
const revelacionPalabraVersusUno = document.getElementById("revelacionPalabraVersusUno");
const revelacionPalabraVersusDos = document.getElementById("revelacionPalabraVersusDos");
const fondoVersus = document.querySelector(".versus-fondo");
const personajeVersusUno = document.getElementById("personajeVersusUno");
const personajeVersusDos = document.getElementById("personajeVersusDos");
const bumeranVersus = document.getElementById("bumeranVersus");
const proyectilMagoVersus = document.getElementById("proyectilMagoVersus");
const proyectilMagoJugadorVersus = document.getElementById(
  "proyectilMagoJugadorVersus",
);
const proyectilGuardianaVersus = document.getElementById(
  "proyectilGuardianaVersus",
);
const rugidoDragonVersus = document.getElementById("rugidoDragonVersus");
const zarpazoLoboVersus = document.getElementById("zarpazoLoboVersus");
const corteShadowVersus = document.getElementById("corteShadowVersus");
const corteLumenVersus = document.getElementById("corteLumenVersus");
const alientoHieloVersus = document.getElementById("alientoHieloVersus");
const corteInfernalVersus = document.getElementById("corteInfernalVersus");
const latigazoTintaKalamoVersus = document.getElementById("latigazoTintaKalamoVersus");
const agujaTiempoKairosVersus = document.getElementById("agujaTiempoKairosVersus");
const congelacionNivorVersus = document.getElementById("congelacionNivorVersus");
const teclasRotasVersus = document.getElementById("teclasRotasVersus");
const hurtoTeclasKalamoVersus = document.getElementById("hurtoTeclasKalamoVersus");
const entradaDueloVersus = document.getElementById("entradaDueloVersus");
const btnSaltarEntradaVersus = document.getElementById(
  "btnSaltarEntradaVersus",
);
const cinematicaFinalVersus = document.getElementById("cinematicaFinalVersus");
const fondoCinematicaVersus = document.getElementById("fondoCinematicaVersus");
const particulasEclipseVersus = document.getElementById("particulasEclipseVersus");
const etiquetaCinematicaVersus = document.getElementById("etiquetaCinematicaVersus");
const tituloCinematicaVersus = document.getElementById("tituloCinematicaVersus");
const btnSaltarCinematicaVersus = document.getElementById("btnSaltarCinematicaVersus");
const avisoAvanceVersus = document.getElementById("avisoAvanceVersus");
const anuncioFinVersus = document.getElementById("anuncioFinVersus");
const palabraFinalVersus = document.getElementById("palabraFinalVersus");
const resultadoRondaVersus = document.getElementById("resultadoRondaVersus");
const iconoResultadoVersus = document.getElementById("iconoResultadoVersus");
const etiquetaResultadoVersus = document.getElementById("etiquetaResultadoVersus");
const tituloResultadoVersus = document.getElementById("tituloResultadoVersus");
const detalleResultadoVersus = document.getElementById("detalleResultadoVersus");
const btnRevanchaVersus = document.getElementById("btnRevanchaVersus");
const btnMenuResultadoVersus = document.getElementById("btnMenuResultadoVersus");
const herramientasPruebasVersus = document.getElementById("herramientasPruebasVersus");
const herramientasHabilidadesPruebasVersus = document.getElementById(
  "herramientasHabilidadesPruebasVersus",
);
const origenHabilidadPruebaVersus = document.getElementById("origenHabilidadPruebaVersus");
const botonesProbarHabilidadVersus = [
  ...document.querySelectorAll(".btn-probar-habilidad-versus"),
];
const btnProbarCinematicaExplorador = document.getElementById(
  "btnProbarCinematicaExplorador",
);
const btnProbarCinematicaMago = document.getElementById("btnProbarCinematicaMago");
const btnProbarCinematicaGuardiana = document.getElementById(
  "btnProbarCinematicaGuardiana",
);
const btnProbarCinematicaDragon = document.getElementById(
  "btnProbarCinematicaDragon",
);
const btnProbarCinematicaHombreLobo = document.getElementById(
  "btnProbarCinematicaHombreLobo",
);
const btnProbarCinematicaShadow = document.getElementById("btnProbarCinematicaShadow");
const btnProbarCinematicaGuardianAlba = document.getElementById(
  "btnProbarCinematicaGuardianAlba",
);
const btnProbarCinematicaDragonHielo = document.getElementById(
  "btnProbarCinematicaDragonHielo",
);
const btnProbarCinematicaAzrak = document.getElementById("btnProbarCinematicaAzrak");
const btnProbarCinematicaKalamo = document.getElementById("btnProbarCinematicaKalamo");
const btnProbarCinematicaKairos = document.getElementById("btnProbarCinematicaKairos");
const victimaEclipseVersus = document.getElementById("victimaEclipseVersus");
const victimaTrampaVersus = document.getElementById("victimaTrampaVersus");
const rivalCinematicaMatriarca = document.querySelector(
  ".cinematica-rival-matriarca",
);
const victimaCaceriaVersus = document.getElementById("victimaCaceriaVersus");
const victimaShadowVersus = document.getElementById("victimaShadowVersus");
const victimaGuardianAlbaVersus = document.getElementById("victimaGuardianAlbaVersus");
const victimaNivorVersus = document.getElementById("victimaNivorVersus");
const victimaPortalAzrakVersus = document.getElementById("victimaPortalAzrakVersus");
const manoVictimaAzrakVersus = document.getElementById("manoVictimaAzrakVersus");
const victimaLibroKalamoVersus = document.getElementById("victimaLibroKalamoVersus");
const pantallaRotaKalamoVersus = document.getElementById("pantallaRotaKalamoVersus");
const kairosFinalConceptoVersus = document.getElementById("kairosFinalConceptoVersus");
const kairosFinalMontajeVersus = document.createElement("img");
kairosFinalMontajeVersus.id = "kairosFinalMontajeVersus";
kairosFinalMontajeVersus.className = "kairos-final-montaje";
kairosFinalMontajeVersus.alt = "";
kairosFinalConceptoVersus.after(kairosFinalMontajeVersus);
const victimaKairosVersus = document.getElementById("victimaKairosVersus");
const victimaKairosEnvejecidaVersus = document.getElementById("victimaKairosEnvejecidaVersus");
const victimaKairosAncianaVersus = document.getElementById("victimaKairosAncianaVersus");
const victimaPruebaFaucesVersus = document.getElementById(
  "victimaPruebaFaucesVersus",
);
const victimaFaucesVersus = document.getElementById("victimaFaucesVersus");
const carnivoraDevorandoVersus = document.getElementById(
  "carnivoraDevorandoVersus",
);
const btnProbarAtaqueElegido = document.getElementById(
  "btnProbarAtaqueElegido",
);
const btnSalirJuego = document.getElementById("btnSalirJuego");
const btnMisionAnterior = document.getElementById("btnMisionAnterior");
const btnMisionSiguiente = document.getElementById("btnMisionSiguiente");
const btnProbarPruebaBosque = document.getElementById("btnProbarPruebaBosque");
const btnProbarEscenaPersonaje = document.getElementById("btnProbarEscenaPersonaje");
const btnProbarMuralSantuario = document.getElementById("btnProbarMuralSantuario");
const modalMuralSantuario = document.getElementById("modalMuralSantuario");
const tableroMuralSantuario = document.getElementById("tableroMuralSantuario");
const bandejaMuralSantuario = document.getElementById("bandejaMuralSantuario");
const estadoMuralSantuario = document.getElementById("estadoMuralSantuario");
const btnAyudaMuralSantuario = document.getElementById("btnAyudaMuralSantuario");
const btnRetirarPiezaMural = document.getElementById("btnRetirarPiezaMural");
const btnSalirMuralSantuario = document.getElementById("btnSalirMuralSantuario");
const modalPruebaBosque = document.getElementById("modalPruebaBosque");
const etiquetaPruebaBosque = document.getElementById("etiquetaPruebaBosque");
const tituloPruebaBosque = document.getElementById("tituloPruebaBosque");
const instruccionPruebaBosque = document.getElementById("instruccionPruebaBosque");
const puzzleRamasDeslizante = document.getElementById("puzzleRamasDeslizante");
const tableroRamasDeslizante = document.getElementById("tableroRamasDeslizante");
const puzzleMemoriaLobos = document.getElementById("puzzleMemoriaLobos");
const escenaMemoriaLobos = document.getElementById("escenaMemoriaLobos");
const botonesMemoriaLobos = [...escenaMemoriaLobos.querySelectorAll(".lobo-memoria")];
const progresoMemoriaLobos = document.getElementById("progresoMemoriaLobos");
const puzzleVientosDesierto = document.getElementById("puzzleVientosDesierto");
let botonesVientosDesierto = [];
const puzzleOasisDesierto = document.getElementById("puzzleOasisDesierto");
const botonesOasisDesierto = [...document.querySelectorAll(".oasis-opcion")];
const pistaOasisDesierto = document.getElementById("pistaOasisDesierto");
const puzzleEspejosDesierto = document.getElementById("puzzleEspejosDesierto");
const rutaLuzEspejos = document.getElementById("rutaLuzEspejos");
const botonesEspejosDesierto = [...document.querySelectorAll(".espejo-solar")];
const puzzleCumbres = document.createElement("div");
puzzleCumbres.id = "puzzleCumbres";
puzzleCumbres.className = "puzzle-cumbres oculto";
puzzleCumbres.setAttribute("role", "grid");
puzzleCumbres.setAttribute("aria-label", "Prueba de Cumbres Celestes");
puzzleEspejosDesierto.insertAdjacentElement("afterend", puzzleCumbres);
let botonesPuzzleCumbres = [];
let inicioSeleccionSopaCumbres = null;
let trayectoSeleccionSopaCumbres = [];
let palabrasEncontradasSopaCumbres = new Set();
let rondaCampanasCumbresActual = 0;
let campanaReliquiaCumbres = 0;
let campanasCumbresAceptando = false;
let secuenciaCampanasCumbres = 0;
let rondaSellosCumbres = 0;
let indicesSellosCumbres = [];
let secuenciaPistaSellosCumbres = 0;
let cuadroLaberintoHielo = null;
let escuchandoInclinacionLaberinto = false;
let controlesLaberintoHielo = { x: 0, y: 0 };
let inclinacionLaberintoHielo = { x: 0, y: 0 };
let laberintoHieloCompletado = false;
let estadosCorazonTermico = [];
let movimientosCorazonTermico = 0;
const estadoPruebaBosque = document.getElementById("estadoPruebaBosque");
const btnRepetirPruebaBosque = document.getElementById("btnRepetirPruebaBosque");
const btnSalirPruebaBosque = document.getElementById("btnSalirPruebaBosque");
const modoPruebas = document.getElementById("modoPruebas");
const panelModoPruebas = document.getElementById("panelModoPruebas");
const herramientasPruebasJuego = document.getElementById(
  "herramientasPruebasJuego",
);
const selectorMundoPruebas = document.getElementById("selectorMundoPruebas");
const selectorMisionPruebas = document.getElementById(
  "selectorMisionPruebas",
);
const btnIniciarMisionPruebas = document.getElementById(
  "btnIniciarMisionPruebas",
);

const categoriaActual = document.getElementById("categoriaActual");
const detalleMision = document.getElementById("detalleMision");
const vidas = document.getElementById("vidas");
const personaje = document.getElementById("personaje");
const teclado = document.getElementById("teclado");
const mensajePersonaje = document.getElementById("mensajePersonaje");
const palabraOculta = document.getElementById("palabraOculta");
const btnNuevaAventura = document.getElementById("btnNuevaAventura");
const personajeImagen = document.getElementById("personajeImagen");
const fondoEscenario = document.getElementById("fondoEscenario");
const contenedorEscenario = document.querySelector(".escenario");
const mensajeDesafioSuperado = document.getElementById(
  "mensajeDesafioSuperado",
);
const ranuraCristalDesierto = document.getElementById("ranuraCristalDesierto");
const cristalPanelDesierto = document.getElementById("cristalPanelDesierto");
const modalHistoria = document.getElementById("modalHistoria");
const imagenSoporteMision = document.getElementById("imagenSoporteMision");
const numeroCapitulo = document.getElementById("numeroCapitulo");
const tituloCapitulo = document.getElementById("tituloCapitulo");
const textoCapitulo = document.getElementById("textoCapitulo");
const btnContinuarHistoria = document.getElementById("btnContinuarHistoria");
const modalPrologo = document.getElementById("modalPrologo");
const btnComenzarPrologo = document.getElementById("btnComenzarPrologo");
const modalIntroduccionMundo2 = document.getElementById(
  "modalIntroduccionMundo2",
);
const btnComenzarMundo2 = document.getElementById("btnComenzarMundo2");
const btnSaltarNarrativa = document.getElementById("btnSaltarNarrativa");

// ====================
// Sonidos
// ====================
const sonidos = {
  acertar: GameAudio.create("assets/sounds/acertar.mp3", "keyboard"),
  error: GameAudio.create("assets/sounds/error.mp3", "keyboard"),
  moneda: GameAudio.create("assets/sounds/moneda.mp3"),
  victoria: GameAudio.create("assets/sounds/victoria.mp3"),
  derrota: GameAudio.create("assets/sounds/defeat-crystal-chime.wav"),
  piedra: GameAudio.create("assets/sounds/piedra.mp3"),
  ramas: GameAudio.create("assets/sounds/ramas.mp3"),
  lluvia: GameAudio.create("assets/sounds/lluvia.mp3"),
  niebla: GameAudio.create("assets/sounds/niebla.mp3"),
  lobos: GameAudio.create("assets/sounds/lobos.mp3"),
  bosqueProhibido: GameAudio.create("assets/sounds/bosque-prohibido.mp3"),
  ambientePuente: GameAudio.create("assets/sounds/ambiente-puente.mp3"),
  crujidoPuente: GameAudio.create("assets/sounds/crujido-puente.mp3"),
  ambienteSantuario: GameAudio.create("assets/sounds/ambiente-santuario.mp3"),
  ambientePortal: GameAudio.create("assets/sounds/ambiente-portal.mp3"),
  diamanteRecolectado: GameAudio.create(
    "assets/sounds/diamante-recolectado.mp3",
  ),
  cristalCasilla: GameAudio.create("assets/sounds/cristal-casilla.mp3"),
  colocarPieza: GameAudio.create("assets/sounds/colocar-piezas.mp3"),
  comienzaMundo2: GameAudio.create("assets/sounds/comienza-mundo-2.mp3"),
  versusAtaqueUno: GameAudio.create("assets/sounds/ataque-1.mp3"),
  versusAtaqueDos: GameAudio.create("assets/sounds/ataque-2.mp3"),
  versusFight: GameAudio.create("assets/sounds/fight.mp3"),
  versusFinish: GameAudio.create("assets/sounds/finish.mp3"),
  avisoCinematica: GameAudio.create("assets/sounds/trueno-cinematica-v2.wav"),
};

const claveVibracionAtaques = "vibracionAtaquesAventuraGA";

function vibracionAtaquesActiva() {
  try {
    return localStorage.getItem(claveVibracionAtaques) !== "desactivada";
  } catch {
    return true;
  }
}

function vibrarImpactoVersus(patron = [55, 35, 85]) {
  if (!vibracionAtaquesActiva() || typeof navigator.vibrate !== "function") return false;
  try {
    return navigator.vibrate(patron);
  } catch {
    return false;
  }
}

function actualizarControlVibracion() {
  if (!vibracionAtaques || !estadoVibracion) return;
  const activa = vibracionAtaquesActiva();
  vibracionAtaques.checked = activa;
  GameUI.text(estadoVibracion,GameUI.key(typeof navigator.vibrate === "function"?(activa?"common.vibrationOn":"common.vibrationOff"):"common.vibrationUnavailable"));
}

function abrirConfiguracion() {
  modalConfiguracion.classList.remove("oculto");
  actualizarControlVibracion();
  (document.querySelector('#settingsNavigation button[aria-pressed="true"]') || vibracionAtaques).focus();
}

function cerrarConfiguracion() {
  if (typeof navigator.vibrate === "function") navigator.vibrate(0);
  modalConfiguracion.classList.add("oculto");
  btnConfiguracion.focus();
}

btnConfiguracion.addEventListener("click", abrirConfiguracion);
btnCerrarConfiguracion.addEventListener("click", cerrarConfiguracion);
modalConfiguracion.addEventListener("click", (evento) => {
  if (evento.target === modalConfiguracion) cerrarConfiguracion();
});
vibracionAtaques.addEventListener("change", () => {
  try {
    localStorage.setItem(
      claveVibracionAtaques,
      vibracionAtaques.checked ? "activada" : "desactivada",
    );
  } catch {
    // Mantiene el ajuste activo durante la sesión si el navegador bloquea el almacenamiento.
  }
  actualizarControlVibracion();
  if (vibracionAtaques.checked) vibrarImpactoVersus([35, 25, 55]);
  else if (typeof navigator.vibrate === "function") navigator.vibrate(0);
});
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && !modalConfiguracion.classList.contains("oculto")) cerrarConfiguracion();
});

const musicaPrologo = GameAudio.create("assets/sounds/prologo.mp3", "music");
const musicaDueloCalamo = CharacterMusic.audioFor("kalamo");
let temaCalamoActivo = false;
let temaCalamoPausado = false;
let escenaMusicalCalamo = null;

function sincronizarTemaCalamo(pausado = temaCalamoPausado) {
  temaCalamoPausado = pausado;
  if (!temaCalamoActivo) return;
  escenaMusicalCalamo?.pause(pausado);
}

function iniciarTemaCalamo() {
  if (temaCalamoActivo) return;
  temaCalamoActivo = true;
  temaCalamoPausado = false;
  escenaMusicalCalamo = CharacterMusic.startScene("kalamo");
  sincronizarTemaCalamo();
}

function detenerTemaCalamo() {
  temaCalamoActivo = false;
  temaCalamoPausado = false;
  escenaMusicalCalamo?.close();
  escenaMusicalCalamo = null;
}
musicaPrologo.loop = false;
musicaPrologo.volume = 0.25;
const musicaMenu = globalThis.musicaMenuAventura
  || GameAudio.create("assets/sounds/melodia-menu.mp3", "music");
globalThis.musicaMenuAventura = musicaMenu;
musicaMenu.loop = true;
musicaMenu.volume = 1;
musicaMenu.preload = "auto";
const sonidoComenzarAventura = GameAudio.create(
  "assets/sounds/comenzar-aventura.wav",
);
const sonidoSeleccionPersonaje = GameAudio.create(
  "assets/sounds/seleccion-personaje.mp3",
);
const musicaMuralDragon = GameAudio.create("assets/sounds/mural-dragon1.mp3", "music");
const musicaCaminaPortal = GameAudio.create("assets/sounds/camina-al-portal.mp3", "music");
const musicaSegundoCristal = GameAudio.create("assets/sounds/recibe-2-diamante.mp3", "music");
const musicaCinematicaFinalMundo3 = GameAudio.create(
  "assets/sounds/cinematica-final-mundo3.mp3", "music");
const musicaCinematicaFinalMundo4 = GameAudio.create(
  "assets/sounds/cinematica-final-mundo4.mp3", "music");
musicaCinematicaFinalMundo4.loop = false;
musicaCinematicaFinalMundo4.volume = 0.58;
musicaCinematicaFinalMundo4.preload = "none";
musicaMuralDragon.loop = false;
musicaMuralDragon.volume = 0.58;
musicaMuralDragon.preload = "none";
musicaCaminaPortal.loop = false;
musicaCaminaPortal.volume = 0.62;
musicaCaminaPortal.preload = "none";
musicaSegundoCristal.loop = false;
musicaSegundoCristal.volume = 0.52;
musicaSegundoCristal.preload = "none";
musicaCinematicaFinalMundo3.loop = false;
musicaCinematicaFinalMundo3.volume = 0.58;
musicaCinematicaFinalMundo3.preload = "none";
Object.values(sonidos).forEach((sonido) => {
  sonido.preload = "none";
});
sonidos.avisoCinematica.preload = "none";
sonidoComenzarAventura.preload = "none";
sonidoSeleccionPersonaje.preload = "none";

function reproducirMusicaCinematica(musica, nombre, volumen) {
  if (!musica.paused && !musica.ended) return;

  musica.currentTime = 0;
  musica.volume = volumen;
  musica.play().catch((error) => {
    logAudio(`${nombre} bloqueada`, error);
  });
}

function detenerMusicaCinematica(musica, volumen) {
  musica.pause();
  musica.currentTime = 0;
  musica.volume = volumen;
}

let colaSonidos = [];
let audioDesbloqueado = false;
let ambienteActual = "";
let temporizadorCrujidoPuente = null;
const instanciasSonidoVersus = new Set();
let contextoAudioTeclasVersus = null;
const debugAudio = true;

function reproducirSonidoVersus(nombre, volumen = 0.68) {
  const fuente = sonidos[nombre];
  if (!fuente) return;

  const instancia = GameAudio.create(fuente.currentSrc || fuente.src);
  instancia.volume = volumen;
  instancia.preload = "auto";
  instanciasSonidoVersus.add(instancia);

  const liberar = () => instanciasSonidoVersus.delete(instancia);
  instancia.addEventListener("ended", liberar, { once: true });
  instancia.addEventListener("error", liberar, { once: true });
  instancia.play().catch((error) => {
    liberar();
    logAudio(`${nombre} versus bloqueado`, error);
  });
}

function reproducirPulsacionTeclaVersus(origen = "jugador") {
  const ConstructorAudio = window.AudioContext || window.webkitAudioContext;
  if (!ConstructorAudio) return;

  contextoAudioTeclasVersus ||= new ConstructorAudio();
  if (contextoAudioTeclasVersus.state === "suspended") {
    void contextoAudioTeclasVersus.resume();
  }

  const ahora = contextoAudioTeclasVersus.currentTime;
  const oscilador = contextoAudioTeclasVersus.createOscillator();
  const ganancia = contextoAudioTeclasVersus.createGain();
  oscilador.type = "triangle";
  oscilador.frequency.setValueAtTime(origen === "rival" ? 185 : 245, ahora);
  oscilador.frequency.exponentialRampToValueAtTime(origen === "rival" ? 118 : 165, ahora + 0.055);
  ganancia.gain.setValueAtTime(0.0001, ahora);
  ganancia.gain.exponentialRampToValueAtTime(origen === "rival" ? 0.075 : 0.055, ahora + 0.006);
  ganancia.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.075);
  oscilador.connect(ganancia);
  ganancia.connect(GameAudio.output(contextoAudioTeclasVersus, "keyboard"));
  oscilador.start(ahora);
  oscilador.stop(ahora + 0.08);
}

function detenerSonidosVersus() {
  instanciasSonidoVersus.forEach((instancia) => {
    instancia.pause();
    instancia.currentTime = 0;
  });
  instanciasSonidoVersus.clear();
}

const ambientesPorMision = {
  6: "bosqueProhibido",
  7: "ambientePuente",
  8: "ambienteSantuario",
};
const nombresAmbiente = new Set(Object.values(ambientesPorMision));

const sonidosEventoBosque = new Set([
  "piedra",
  "ramas",
  "lluvia",
  "niebla",
  "lobos",
]);

const sonidosNarrativosPorMision = {
  1: "piedra",
  2: "ramas",
  3: "lluvia",
  4: "niebla",
  5: "lobos",
};

const duracionTransicionHistoria = 300;
const duracionCierrePresentacionMision = 1350;
const duracionCaminataExplorador = 1200;
const duracionCrucePuente = 3600;
const duracionFadeEscenarioSalida = 250;
const duracionFadeEscenarioEntrada = 350;
const duracionNegroPresentacion = 320;
const duracionVistaPresentacion = 720;
const duracionZoomPresentacion = 1350;
const duracionFundidoFondo = 700;
const intervaloMinimoRafagaHojas = 8000;
const intervaloMaximoRafagaHojas = 15000;
const intervaloMinimoHojaPuente = 12000;
const intervaloMaximoHojaPuente = 22000;
const intervaloMinimoRayo = 10000;
const intervaloMaximoRayo = 25000;
const intervaloMinimoClaroNiebla = 16000;
const intervaloMaximoClaroNiebla = 29000;
const duracionMinimaClaroNiebla = 6500;
const duracionMaximaClaroNiebla = 9500;
const intervaloMinimoMiradaLobos = 3800;
const intervaloMaximoMiradaLobos = 8500;
const duracionMinimaMiradaLobos = 1000;
const duracionMaximaMiradaLobos = 2000;
const demoraInicialMinimaPresenciaBosque = 2000;
const demoraInicialMaximaPresenciaBosque = 4000;
const intervaloMinimoPresenciaBosque = 9000;
const intervaloMaximoPresenciaBosque = 16000;
const duracionMinimaPresenciaBosque = 900;
const duracionMaximaPresenciaBosque = 1450;
const demoraInicialMinimaAranaBosque = 6000;
const demoraInicialMaximaAranaBosque = 9000;
const intervaloMinimoAranaBosque = 15000;
const intervaloMaximoAranaBosque = 24000;
const duracionMinimaAranaBosque = 6200;
const duracionMaximaAranaBosque = 7400;
const prefiereReducirMovimiento = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
);
const clasesAnimacionExplorador = [
  "celebrando",
  "reaccion-acierto",
  "reaccion-error",
  "reaccion-derrota",
];
const clasesEstadoExplorador = [
  "expresion-acierto",
  "expresion-desanimado",
];
const duracionReaccionExplorador = 900;
const imagenesExploradorPrecargadas = new Map();
const imagenesPrecargadas = new Map();
const intervaloSpriteCaminata = 150;
const spritesCaminataPorEscenario = {
  0: crearRutasSpritesCaminata("bosque"),
  1: crearRutasSpritesCaminata("bosque"),
  2: crearRutasSpritesCaminata("bosque"),
  3: crearRutasSpritesCaminata("bosque"),
  4: crearRutasSpritesCaminata("bosque"),
};
const spritesPortalPorEscenario = {
  0: crearRutasSpritesCaminata("portal-bosque", "explorador-portal"),
};
const escenasPorEscenario = [
  [
    {
      fondos: ["bosque-0.png", "bosque-1.png"],
      texto:
        "🌲 Encuentra la palabra secreta para comenzar tu viaje por el Bosque Encantado.",
    },
    {
      fondos: ["bosque-2.png"],
      texto:
        "🪨 Resuelve la palabra secreta para encontrar un camino alrededor de la roca.",
    },
    {
      fondos: ["bosque-3-despejado.png"],
      texto: "🌳 Resuelve la palabra para abrir un paso junto al árbol caído.",
    },
    {
      fondos: ["bosque-4.png"],
      texto:
        "⛈️ Encuentra la palabra secreta para atravesar la tormenta y continuar el viaje.",
    },
    {
      fondos: ["bosque-5.png"],
      texto:
        "🌫️ Solo la palabra correcta te ayudará a encontrar el camino entre la niebla.",
    },
    {
      fondos: ["bosque-6.png"],
      texto:
        "🐺 Superá la prueba de las miradas y enfrentá al Guardián de la Luna.",
    },
    {
      fondos: ["bosque-7.png"],
      texto:
        "🌲 La palabra secreta revelará el sendero oculto del Bosque Prohibido.",
    },
    {
      fondos: ["bosque-8-peligroso.png", "bosque-8.png"],
      texto:
        "🌉 Descubre la palabra para cruzar el viejo puente con seguridad.",
    },
    {
      fondos: ["bosque-9.png"],
      texto:
        "💎 Solo quien resuelva la palabra podrá acercarse al Cristal de la Sabiduría.",
    },
    {
      fondos: ["bosque-10-apagado.png", "bosque-10.png"],
      texto: "🌌 Demostrá tu valor ante la Guardiana para abrir el Portal de los Mundos.",
    },
  ],
  [
    {
      fondos: ["desierto-1.png"],
      texto:
        "🌵 Descubre la palabra secreta para comenzar tu expedición por el Desierto Perdido.",
    },
    {
      fondos: ["desierto-2.png"],
      texto: "🌪️ Encuentra la palabra para orientarte dentro de la tormenta de arena.",
    },
    {
      fondos: ["desierto-3.png"],
      texto: "🧭 Resuelve la palabra y despierta las Ruinas de los Cuatro Vientos.",
    },
    {
      fondos: ["desierto-4.png"],
      texto: "〰️ Descubre la palabra antes de que la sombra bajo las dunas se acerque.",
    },
    {
      fondos: ["desierto-5.png"],
      texto: "💧 Solo la palabra correcta permitirá distinguir el oasis verdadero.",
    },
    {
      fondos: ["desierto-6.png"],
      texto: "🪄 Resuelve la palabra para descifrar el secreto que conoce Zafir.",
    },
    {
      fondos: ["desierto-7.png"],
      texto: "🏃 Encuentra la palabra y escapa del Devoradunas a través del cañón.",
    },
    {
      fondos: ["desierto-8.png"],
      texto: "☀️ La palabra secreta revelará la entrada del templo enterrado.",
    },
    {
      fondos: ["desierto-9.png"],
      texto: "🏛️ Resuelve la palabra para romper la corrupción de la Cámara del Sol.",
    },
    {
      fondos: ["desierto-10.png"],
      texto: "🪄 Zafir te espera para la prueba final por el Cristal Dorado.",
    },
  ],
  [
    { fondos: ["cumbres-1.png"], texto: "☁️ Descubre la palabra para dar tus primeros pasos más allá de las nubes." },
    { fondos: ["cumbres-2.png"], texto: "🌬️ Haz que el viento recuerde el camino y reconstruya el puente celeste." },
    { fondos: ["cumbres-3.png"], texto: "🐉 Resuelve la palabra antes de que el pequeño guardián vuelva a atacar." },
    { fondos: ["cumbres-4.png"], texto: "🔔 Las campanas del cielo despiertan y anuncian que Nimbus está cerca." },
    { fondos: ["cumbres-5.png"], texto: "🏝️ Ordena las islas a la deriva y encuentra una ruta segura." },
    { fondos: ["cumbres-6.png"], texto: "🪺 La palabra secreta revelará a quién pertenece el nido vacío." },
    { fondos: ["cumbres-7.png"], texto: "🔔 Sigue la chispa oculta bajo las campanas para debilitar la tormenta encadenada." },
    { fondos: ["cumbres-8.png"], texto: "🏛️ Los cuatro vientos abrirán el Santuario de la Matriarca." },
    { fondos: ["cumbres-9.png"], texto: "⛓️ Rompe los cuatro sellos y libera a Aeralis de su prisión." },
    { fondos: ["cumbres-10.png"], texto: "🐲 Nimbus te desafía a demostrar que protegerás el Cristal Celeste." },
  ],
  [
    { fondos: ["hielo-1.png"], texto: "🌨️ La ventisca borra el camino mientras una criatura de las nieves cruza las montañas." },
    { fondos: ["hielo-2.png"], texto: "🧊 Recordá las placas seguras y cruzá el lago antes de que el hielo se quiebre." },
    { fondos: ["hielo-3.png"], texto: "🐾 Seguí al zorro boreal y las huellas luminosas entre los árboles de escarcha." },
    { fondos: ["hielo-4-aldea-congelada-v2.png"], texto: "🏘️ Descubrí qué fuerza dejó a los habitantes de una aldea detenidos dentro del hielo." },
    { fondos: ["hielo-5.png"], texto: "🌌 El observatorio boreal conserva la historia del deshielo y del pacto de Nivor." },
    { fondos: ["hielo-6.png"], texto: "🐉 Nivor bloquea el camino: enfrentá al Guardián del Invierno en combate directo." },
    { fondos: ["hielo-7.png"], texto: "🥚 El último huevo boreal revela el verdadero precio del acuerdo con Azrak." },
    { fondos: ["hielo-8.png"], texto: "⚙️ Equilibrá el corazón térmico para detener el invierno eterno." },
    { fondos: ["hielo-9.png"], texto: "🔮 Bajo el glaciar se encuentra la prueba del engaño que inició el desastre." },
    { fondos: ["hielo-10.png"], texto: "❄️ Nivor desata Cero Absoluto en la batalla decisiva por el Cristal Glacial." },
  ],
];

document.addEventListener("touchstart", desbloquearAudio, { once: true });
document.addEventListener("click", desbloquearAudio, { once: true });

// ====================
// Variables del juego
// ====================

let filasTeclado = WordGameplay.rules('es').rows;
let contextoPalabrasCombate = null;
let motorPalabrasCombate = VersusEngine;
let liberarIdiomaCombate = null;
const bancosPalabrasValidados = new WeakSet();
function finalizarContextoPalabras() {
  liberarIdiomaCombate?.();
  liberarIdiomaCombate = null;
  contextoPalabrasCombate = null;
  motorPalabrasCombate = VersusEngine;
  filasTeclado = WordGameplay.rules('es').rows;
}
function iniciarContextoPalabras(mode, online = false) {
  const vistaAventura = globalThis.AdventureOnline?.view();
  const idiomaMision = ['adventure','adventure-duel'].includes(mode) && vistaAventura && !vistaAventura.complete
    && AdventureOnline.handles(escenarioActual,misionActual,vistaAventura.kind) ? vistaAventura.language : (["adventure","adventure-duel"].includes(mode)?globalThis.AdventureAccountV2?.state()?.adventure.checkpoint.language||null:null);
  // Keep a lock across word/puzzle/duel context changes within the same authoritative mission.
  const conservarIdiomaMision = idiomaMision ? I18n.lockLanguage() : null;
  finalizarContextoPalabras();
  online = online || mode === 'online';
  const idiomasDisponibles = mode === 'adventure'
    ? ['es', ...['en', 'pt-BR'].filter(idioma => obtenerBancoPalabrasIdioma(idioma, escenarioActual))]
    : online ? ['es','en','pt-BR']
      : ['es', ...['en', 'pt-BR'].filter(idioma => obtenerBancosVersusIdioma(idioma, mode))];
  let versionBanco = mode === 'adventure' && I18n.language !== 'es' && idiomasDisponibles.includes(I18n.language)
    ? (escenarioActual === 0 ? ForestWordBanks.version : AdventureWordBanks.version)
    : mode !== 'adventure' && !online && idiomasDisponibles.includes(I18n.language) && I18n.language !== 'es'
      ? (mode === 'versus' ? ExpandedVersusWordBanks.version : LocalVersusWordBanks.version) : undefined;
  if (mode !== 'adventure' && usarBancoRevisado(mode)) versionBanco = ReviewedWordBanks.version;
  contextoPalabrasCombate = WordGameplay.createContext({mode, online, onlineLanguage: partidaOnlineVersus?.wordLanguage || adaptadorSalasVersus.obtenerSala()?.idioma || 'es', requestedLanguage: idiomaMision || I18n.language, availableLanguages: idiomasDisponibles, bankVersion: versionBanco});
  const bancos = mode === 'adventure' ? [obtenerBancoPalabrasAventura()] : Object.values(obtenerBancosPalabrasVersus());
  for (const banco of bancos) if (!bancosPalabrasValidados.has(banco)) {
    WordGameplay.validateBank(banco, contextoPalabrasCombate.language, {hints: mode === 'adventure'});
    bancosPalabrasValidados.add(banco);
  }
  motorPalabrasCombate = VersusEngine.paraIdioma(contextoPalabrasCombate.language);
  filasTeclado = contextoPalabrasCombate.rules.rows;
  const firma = filasTeclado.flat().join('');
  if (tecladoVersus.dataset.alfabeto !== firma) {
    tecladoVersus.replaceChildren();
    miniTecladoRivalVersus.replaceChildren();
    crearTecladoVersus();
    crearMiniTecladoRivalVersus();
    tecladoVersus.dataset.alfabeto = firma;
  }
  liberarIdiomaCombate = I18n.lockLanguage();
  conservarIdiomaMision?.();
  return contextoPalabrasCombate;
}
function motorDePalabras() { return motorPalabrasCombate; }
function obtenerBancoPalabrasIdioma(idioma, mundo) {
  if (idioma === 'es') return aventura[mundo].palabras;
  const banco = mundo === 0 ? globalThis.ForestWordBanks?.banks[idioma]
    : globalThis.AdventureWordBanks?.banks[idioma]?.[mundo];
  return Array.isArray(banco) && banco.length === 50 ? banco : null;
}
function obtenerBancoPalabrasAventura() {
  return obtenerBancoPalabrasIdioma(contextoPalabrasCombate?.language || 'es', escenarioActual);
}
function obtenerMundosPalabrasIdioma(idioma) {
  return idioma === 'es' ? aventura : aventura.map((_, mundo) => ({palabras: obtenerBancoPalabrasIdioma(idioma, mundo) || []}));
}


const aventura = SpanishWordBanks.adventure.map(escenario => ({ ...escenario }));

const historiaBosque = [
  {
    capitulo: "Misión 1",
    titulo: "El Bosque Encantado",
    texto:
      "Aren, un joven explorador, entra al Bosque Encantado siguiendo un antiguo mapa. La leyenda dice que en lo más profundo del bosque se encuentra el Primer Cristal de la Sabiduría. El sendero parece tranquilo, pero la aventura recién comienza.",
  },
  {
    capitulo: "Misión 2",
    titulo: "La Piedra del Sendero",
    texto:
      "Un fuerte estruendo rompe el silencio. Una enorme roca cae delante de Aren y bloquea el camino. Tendrá que encontrar una nueva forma de continuar su viaje.",
  },
  {
    capitulo: "Misión 3",
    titulo: "El Árbol Caído",
    texto:
      "Mientras rodea la roca, un crujido sacude el bosque. Un árbol antiguo se desploma frente a Aren y atraviesa todo el sendero. Es demasiado grande para saltarlo o rodearlo: tendrá que encontrar la forma de abrirse paso.",
  },
  {
    capitulo: "Misión 4",
    titulo: "La Tormenta",
    texto:
      "El cielo se oscurece y una intensa lluvia comienza a caer. El bosque cambia por completo y cada paso se vuelve más difícil.",
  },
  {
    capitulo: "Misión 5",
    titulo: "La Niebla Misteriosa",
    texto:
      "Una espesa niebla cubre el bosque. Apenas puede distinguir el camino y cualquier sombra parece esconder un peligro.",
  },
  {
    capitulo: "Misión 6",
    titulo: "El Guardián de la Luna",
    texto:
      "Desde la oscuridad se escuchan los aullidos de varios lobos. Entre los árboles aparece un viajero solitario y le advierte a Aren que la manada sólo dejará pasar a quien comprenda el orden de sus miradas. Hay algo extraño y salvaje oculto en aquel desconocido.",
  },
  {
    capitulo: "Misión 7",
    titulo: "El Bosque Prohibido",
    texto:
      "Los árboles son gigantes y el bosque permanece en un silencio absoluto. Aren siente que está muy cerca de descubrir un antiguo secreto.",
  },
  {
    capitulo: "Misión 8",
    titulo: "El Puente Olvidado",
    texto:
      "Después de mucho caminar encuentra un viejo puente de madera que cruje con cada paso. Del otro lado parece haber una extraña luz azul.",
  },
  {
    capitulo: "Misión 9",
    titulo: "El Santuario del Cristal",
    texto:
      "Al cruzar el puente descubre un antiguo santuario cubierto por raíces. En su centro brilla el Primer Cristal de la Sabiduría protegido por una misteriosa energía.",
  },
  {
    capitulo: "Misión 10",
    titulo: "El Portal de los Mundos",
    texto:
      "Aren lleva el Primer Cristal hasta el portal dormido, pero una presencia esmeralda bloquea el paso. La Guardiana del Bosque sólo permitirá que el cristal despierte el portal si demuestra que es digno de cruzar hacia otros mundos.",
  },
];

const historiaDesierto = [
  {
    capitulo: "Misión 1",
    titulo: "Más allá del portal",
    texto:
      "Aren atraviesa el portal y una ráfaga ardiente lo recibe en el Desierto Perdido. El paso mágico se cierra detrás de él mientras el viento borra sus primeras huellas. Sin posibilidad de regresar, distingue unas ruinas lejanas y comienza la búsqueda del Cristal Dorado.",
  },
  {
    capitulo: "Misión 2",
    titulo: "La tormenta sin camino",
    texto:
      "Una muralla de arena cubre el horizonte y borra el sendero. Aren protege el mapa mientras avanza entre antiguas piedras señaladoras. Cuando el viento abre un claro, descubre que las ruinas lejanas pertenecen a un observatorio olvidado.",
  },
  {
    capitulo: "Misión 3",
    titulo: "Las ruinas de los cuatro vientos",
    texto:
      "Cuatro obeliscos rodean una plataforma cubierta de arena. Entre ellos aparece una red de canales de piedra capaz de transportar energía solar. Si Aren gira las losas y conduce la luz hasta el núcleo central, el observatorio revelará la ruta hacia el Cristal Dorado.",
  },
  {
    capitulo: "Misión 4",
    titulo: "La sombra bajo las dunas",
    texto:
      "La arena comienza a elevarse como una ola. Una criatura gigantesca viaja bajo las dunas y se dirige hacia Aren. El Devoradunas emerge con un rugido, cubierto por antiguas marcas que brillan con una energía extraña.",
  },
  {
    capitulo: "Misión 5",
    titulo: "El oasis imposible",
    texto:
      "Cuatro oasis aparecen al mismo tiempo, aunque el mapa no señala ninguno. Dentro de uno de los espejismos, un joven mago llamado Zafir pide ayuda. Para liberarlo, Aren deberá descifrar las inscripciones y descubrir qué agua pertenece al mundo real.",
  },
  {
    capitulo: "Misión 6",
    titulo: "El secreto de Zafir",
    texto:
      "Ya libre de la ilusión, Zafir explica que la energía corrupta del templo despertó al Devoradunas. En una caravana enterrada encuentran provisiones y la última señal del camino. Desde ahora continuarán la expedición juntos. Entre los restos de la caravana, una pluma de tinta se mueve sin que nadie la sostenga.",
  },
  {
    capitulo: "Misión 7",
    titulo: "El Devoradunas",
    texto:
      "Las paredes del cañón tiemblan. El gusano los encontró y cada nueva embestida derrumba parte del camino. Aren y Zafir corren hacia la silueta del templo mientras la criatura se aproxima detrás de ellos.",
  },
  {
    capitulo: "Misión 8",
    titulo: "El templo enterrado",
    texto:
      "Una última tormenta retira la arena de la montaña y deja al descubierto una puerta monumental. Cinco espejos solares vinculados rodean el sello. Solo un rayo de luz correctamente dirigido podrá abrir la entrada.",
  },
  {
    capitulo: "Misión 9",
    titulo: "La cámara del sol",
    texto:
      "En el corazón del templo, raíces oscuras envuelven la cámara del cristal. El Devoradunas irrumpe a través del muro, pero Zafir reconoce las mismas marcas corruptas sobre su armadura. La criatura también es prisionera de esa fuerza.",
  },
  {
    capitulo: "Misión 10",
    titulo: "La prueba de Zafir",
    texto:
      "Al romperse la corrupción, el Devoradunas recupera la calma y revela el Cristal Dorado bajo la arena. Antes de entregarlo, Zafir propone una última batalla de palabras: quiere comprobar que Aren está preparado para llevar el cristal al siguiente mundo.",
  },
];

const historiaCumbres = [
  { capitulo: "Misión 1", titulo: "Más allá de las nubes", texto: "El portal deposita a Aren sobre una isla suspendida en un océano de nubes. A lo lejos, una tormenta imposible rodea las ruinas de Cumbres Celestes y el camino de regreso se desvanece." },
  { capitulo: "Misión 2", titulo: "El puente que olvidó el viento", texto: "Los fragmentos de un puente antiguo flotan fuera de lugar. Sus canales de aire aún conservan magia: si vuelven a orientarse, el viento podrá reconstruir el paso." },
  { capitulo: "Misión 3", titulo: "El pequeño guardián", texto: "Un dragoncito azul desciende desde las alturas. Se llama Nimbus y, convencido de que Aren viene a robar el cristal de su familia, defiende el sendero con un rugido mucho más valiente que feroz." },
  { capitulo: "Misión 4", titulo: "Las campanas del cielo", texto: "Nimbus desaparece entre las nubes. Para seguirlo, Aren debe hallar la chispa celeste que abre las corrientes del firmamento. Tres campanas de cristal cambian de lugar para protegerla." },
  { capitulo: "Misión 5", titulo: "Islas a la deriva", texto: "La tormenta desordena las islas y amenaza con hacerlas chocar. Sus sombras y corrientes revelan un orden seguro, pero habrá que actuar antes de que el camino vuelva a separarse." },
  { capitulo: "Misión 6", titulo: "El nido vacío", texto: "En un refugio oculto aparece un nido pequeño, juguetes tallados y restos de un cascarón. El temible guardián no es más que una cría que intenta encontrar a su madre desaparecida." },
  { capitulo: "Misión 7", titulo: "La tormenta encadenada", texto: "Nimbus regresa y acepta la ayuda de Aren. Juntos atraviesan los rayos que encadenan la tormenta y buscan el camino seguro hacia el santuario de la Matriarca." },
  { capitulo: "Misión 8", titulo: "El santuario de la Matriarca", texto: "Tras cruzar la tormenta llegan al santuario de Aeralis, Matriarca del Firmamento. Cuatro puertas, una por cada viento, protegen la cámara donde fue sellada." },
  { capitulo: "Misión 9", titulo: "La prisión del firmamento", texto: "Aeralis utilizó el Cristal Celeste para contener una tormenta corrupta, pero quedó atrapada dentro de ella. Aren y Nimbus deben romper los cuatro sellos sin liberar la oscuridad que contienen." },
  { capitulo: "Misión 10", titulo: "El juramento del pequeño guardián", texto: "Con Aeralis libre, Nimbus comprende que Aren no es un ladrón. Aun así propone una última batalla de palabras: sólo entregará el cristal a quien jure protegerlo en los mundos que faltan." },
];

const historiaHielo = [
  { capitulo: "Misión 1", titulo: "La huella borrada", texto: "Aeralis deja a Aren sobre la nieve y emprende el regreso hacia Cumbres Celestes. Una ventisca repentina borra el camino detrás de él. A lo lejos, un enorme yeti cruza la cresta y desaparece entre la nieve." },
  { capitulo: "Misión 2", titulo: "El lago de cristal", texto: "El sendero termina frente a un lago congelado. Aren sigue las huellas que la ventisca deja ver por instantes y alcanza la otra orilla justo antes de que el hielo comience a resquebrajarse." },
  { capitulo: "Misión 3", titulo: "Las criaturas de la escarcha", texto: "Un zorro boreal de cola cristalina sigue las huellas luminosas que atraviesan el bosque congelado. Las criaturas están alteradas por una fuerza que cristaliza el bosque. Aren deberá unir los cristales de tres colores sin cruzar sus corrientes para devolver la luz de la aurora al sendero." },
  { capitulo: "Misión 4", titulo: "La aldea detenida", texto: "Aren encuentra una aldea completa atrapada dentro del hielo. Sus habitantes permanecen inmóviles bajo la escarcha, los faroles aún brillan y los relojes se detuvieron al mismo tiempo. En una torre aparece una marca oscura que no pertenece a Nivor." },
  { capitulo: "Misión 5", titulo: "El observatorio boreal", texto: "Los instrumentos del observatorio registraron el comienzo del deshielo. Entre sus mapas, Aren descubre que alguien provocó el desastre antes de ofrecerle a Nivor el poder para detenerlo." },
  { capitulo: "Misión 6", titulo: "El Guardián del Invierno", texto: "Nivor desciende sobre el observatorio y acusa a Aren de querer destruir el último refugio de los dragones boreales. No aceptará explicaciones: para continuar, Aren deberá enfrentarlo directamente." },
  { capitulo: "Misión 7", titulo: "El último huevo boreal", texto: "Tras el combate, Aren entra en la fortaleza y encuentra el último huevo de dragón atrapado en un laberinto de hielo negro. Deberá inclinar el antiguo mecanismo y guiarlo con cuidado hasta el nido para liberarlo." },
  { capitulo: "Misión 8", titulo: "El corazón térmico", texto: "Tres núcleos alimentan la tormenta que cubre el reino. Aren deberá equilibrar su energía: demasiado frío congelará el mecanismo y demasiado calor quebrará la fortaleza." },
  { capitulo: "Misión 9", titulo: "La verdad bajo el glaciar", texto: "En la cámara más profunda, Aren encuentra la prueba definitiva: Azrak causó el deshielo y después utilizó el miedo de Nivor para robar energía del Cristal Glacial." },
  { capitulo: "Misión 10", titulo: "Cero Absoluto", texto: "Nivor contempla la prueba, pero aceptar la verdad significaría reconocer todo el daño que causó. Consumido por la culpa y el orgullo, desata Cero Absoluto y desafía a Aren por última vez." },
];

// El quinto mundo comparte los motores de palabras, puzzles y combates.
const historiaAzrak = AzrakWorld.missions;
escenasPorEscenario.push(historiaAzrak.map(({ fondos, texto }) => ({ fondos, texto })));
aventura.push({ nombre: "🔥 Reino de Azrak", palabras: AzrakWorld.words });
const estadosExploradorPorEscenario = {
  0: [
    "feliz", // El Bosque Encantado
    "nervioso", // La Piedra del Sendero
    "feliz", // El Árbol Caído
    "preocupado", // La Tormenta
    "nervioso", // La Niebla Misteriosa
    "preocupado", // Los Aullidos
    "preocupado", // El Bosque Prohibido
    "nervioso", // El Puente Olvidado
    "feliz", // El Santuario del Cristal
    "feliz", // El Portal de los Mundos
  ],
  1: [
    "nervioso",
    "preocupado",
    "pensando",
    "preocupado",
    "pensando",
    "feliz",
    "preocupado",
    "pensando",
    "preocupado",
    "feliz",
  ],
  2: ["feliz", "pensando", "preocupado", "pensando", "nervioso", "pensando", "preocupado", "feliz", "preocupado", "feliz"],
  3: ["preocupado", "pensando", "nervioso", "preocupado", "pensando", "preocupado", "nervioso", "pensando", "preocupado", "preocupado"],
  4: ["feliz", "pensando", "pensando", "pensando", "feliz", "pensando", "feliz", "feliz", "pensando", "feliz"],
};

let palabraSecreta = "";
let pistaActual = "";
let letrasElegidas = [];
let palabrasUsadasEnMision = [];
// Se conserva por mundo y misión al guardar, incluso entre sesiones.
let historialPalabrasAventura = {};
let historialPalabrasPorIdioma = {};
let historialPalabrasPruebasPorIdioma = null;
globalThis.AventuraMapa = { repeticion: null, iniciando: false };
let intentos = 6;
let escenarioActual = 0;
let misionActual = 0;
let monedas = 0;
function saldoTiendaOMonedas(respaldo = monedas) {
  try { return globalThis.CosmeticStore?.read().coins ?? respaldo; }
  catch (_) { return respaldo; }
}
monedas = saldoTiendaOMonedas();
// Herramientas de autor solo en el servidor local de desarrollo.
let herramientasAutorDisponibles = Boolean(globalThis.AventuraDeveloper?.enabled);
function actualizarAccesoHerramientasAutor() {
  herramientasAutorDisponibles = Boolean(globalThis.AventuraDeveloper?.enabled);
  for (const selector of ['#btnAbrirPruebasMenu', '.control-modo-pruebas']) {
    document.querySelector(selector)?.toggleAttribute('hidden', !herramientasAutorDisponibles);
  }
  actualizarAccesoUnionOnline();
}
function actualizarAccesoUnionOnline() {
  let state;try { state=globalThis.CosmeticStore?.read(); } catch(_) {}
  document.getElementById('accesoUnionOnline').hidden=!state?.securityReady||!state?.arenTrial;
  GameUI.text(document.getElementById('btnUnionOnline'),GameUI.key(state?.adminUnion?'common.disableUnion':'common.enableUnion'));
}
window.addEventListener('wallet-updated',actualizarAccesoUnionOnline);
document.getElementById('btnUnionOnline').addEventListener('click',async()=>{
  const button=document.getElementById('btnUnionOnline'),status=document.getElementById('estadoUnionOnline');
  if(button.disabled)return;
  button.disabled=true;
  try {
    if(partidaOnlineVersus?.status==='playing')throw Error('Terminá el duelo antes de cambiar el acceso a Aren Unión.');
    await globalThis.AventuraShop.connect();
    const state=CosmeticStore.read();
    const result=await GameWallet.setArenTrial(!state.adminUnion);
    window.dispatchEvent(new Event('costume-equipped'));
    GameUI.text(status,GameUI.key(result.adminUnion?'common.unionEnabled':'common.unionDisabled'));
  } catch(error) { GameUI.text(status,GameUI.error(error,'errors.unionFailure')); }
  finally { button.disabled=false;actualizarAccesoUnionOnline(); }
});
actualizarAccesoHerramientasAutor();
globalThis.AventuraDeveloper?.ready.then(actualizarAccesoHerramientasAutor);
window.addEventListener('developer-access-changed', actualizarAccesoHerramientasAutor);
globalThis.AventuraShop = Object.freeze({
  connect: async () => {
    const adapter=await asegurarConexionSalasVersus();
    if(adapter.proveedor==='supabase')await GameWallet.sync();
  },
  tryOn: (character) => {
    if (!herramientasAutorDisponibles) throw Error('Las pruebas requieren acceso de desarrollador.');
    if(partidaOnlineVersus)throw Error('Terminá el duelo en línea antes de probar un traje.');
    actualizarModoPruebas(true);
    iniciarPruebaVersusLocal();
    personajeJugadorVersus=character;personajeRivalVersus=character==='mago'?'explorador':'mago';
    document.getElementById('trajePruebaAtacante').value='nuevo';
    document.getElementById('trajePruebaVictima').value='nuevo';
    trajesPruebaVersus.jugador[character]='nuevo';
    trajesPruebaVersus.rival[character]='nuevo';
    victimaPruebaFaucesVersus.value=character;
    prepararDueloVersus({comenzarRonda:false});
    mostrarPantalla(pantallaVersus);
  },
  testing: () => modoPruebasActivo,
  canPreviewBackgrounds: () => modoPruebasActivo && herramientasAutorDisponibles,
  sync: () => { if (!modoPruebasActivo) { monedas=saldoTiendaOMonedas();actualizarJugador(); } },
});
let experiencia = 0;
let cristalesObtenidos = 0;
let mundoDosCompletado = false;
let mundoTresCompletado = false;
let mundoCuatroCompletado = false;
let estadoFinalAzrak = "shadow";
let estadoPrimerEncuentroShadow = "pendiente";
let primerEncuentroShadowEnCurso = false;
let finalAzrakEnCurso = false;
let cerrarPuzzleAzrak = null;
let primerDueloNivorCompletado = false;
let secuenciaDesafioNivorActiva = false;
let desafioActual = 1;
let desafiosCompletados = 0;
let sonidoNarrativoPendiente = "";
let historiaMisionPendiente = false;
let transicionEscenaActiva = false;
let navegacionDevPendiente = false;
let temporizadorReaccionExplorador = null;
let secuenciaReaccionExplorador = 0;
let transicionPrologoActiva = false;
let transicionCinematicaActiva = false;
let secuenciaFundidoFondo = 0;
let temporizadorRafagaHojas = null;
let secuenciaAmbienteHojas = 0;
let temporizadorPulsoCristal = null;
let secuenciaAmbienteCristal = 0;
let cinematicaSantuarioActiva = false;
let rompecabezasMuralActivo = false;
let muralSantuarioCompletado = false;
let resolverRompecabezasMural = null;
let temporizadorAyudaMural = null;
let piezaSeleccionadaMural = null;
let focoPrevioMural = null;
let pruebaEspecialBosqueActiva = "";
let estadoTableroRamas = [];
let movimientosPuzzleRamas = 0;
let secuenciaMemoriaLobos = [];
let entradaMemoriaLobos = [];
let rondaMemoriaLobos = 0;
let memoriaLobosAceptandoEntrada = false;
let secuenciaPruebaBosque = 0;
let focoPrevioPruebaBosque = null;
let pruebaBosqueEnModoDemo = false;
let orientacionesVientosDesierto = [];
let tiposCanalesVientoDesierto = [];
let movimientosVientosDesierto = 0;
let oasisVerdaderoDesierto = 0;
let rondaOasisDesierto = 0;
let aciertosOasisDesierto = 0;
let objetivoOasisDesiertoActual = null;
let orientacionesEspejosDesierto = [];
let movimientosEspejosDesierto = 0;
let secuenciaAperturaPortal = 0;
let cinematicaPortalActiva = false;
let portalAbierto = false;
let temporizadorRayo = null;
let secuenciaTormenta = 0;
let secuenciaNiebla = 0;
let temporizadorNiebla = null;
let secuenciaMiradasLobos = 0;
let temporizadorMiradasLobos = null;
let ultimoLoboIluminado = -1;
let secuenciaPresenciaBosque = 0;
let temporizadorPresenciaBosque = null;
let ultimaRutaPresenciaBosque = -1;
let imagenSiluetaBosque = null;
let secuenciaAranaBosque = 0;
let temporizadorAranaBosque = null;
let ultimaZonaAranaBosque = -1;
let imagenAranaBosque = null;
let secuenciaMensajeDesafioSuperado = 0;
let temporizadorSpriteCaminata = null;
let srcReposoCaminata = "";
let secuenciaPresentacionMision = 0;
let presentacionMisionYaCargada = false;
let transicionIntroduccionMundo2Activa = false;
let secuenciaLlegadaDesierto = 0;
let resolverIntroduccionMundo2 = null;
let secuenciaNarrativaActual = null;
let secuenciaHistoriaActiva = null;
let secuenciaPrologoActiva = null;
let secuenciaIntroduccionMundoActiva = null;
let modoPruebasActivo = false;
let maximoEscenarioDesbloqueado = 0;
const clavePersonajesDesbloqueados = "personajesDesbloqueadosAventuraGA";
let guardianaDesbloqueada = false;
let magoDesbloqueado = false;
let dragonDesbloqueado = false;
let nivorDesbloqueado = false;
let azrakDesbloqueado = false;
let hombreLoboDescubierto = false;
let estadoPruebaKairos = "pendiente";
let secuenciaKairosActiva = false;
let estadoEncuentroCalamo = "pendiente";
let secuenciaCalamoActiva = false;
let dueloAventuraActivo = null;
let autoridadDueloAventura = null;
let torreEnCurso = false, preparandoTorre = false, relojTorre = null;
let torreAutoritativa = null;
let progresoServidorTorre = null;
function torreUsaProgresoServidor(){return !modoPruebasActivo&&!globalThis.TowerOutfitPreview?.selection()&&progresoServidorTorre?.userId===CosmeticStore.read().accountId&&progresoServidorTorre?.managed===true;}
function estadoCombateAutoritativo(){return modoArcadeActivo&&torreEnCurso?torreAutoritativa?.view()?.detail:globalThis.AdventureOnline?.view()?.detail;}
function detenerRelojTorre(){clearTimeout(relojTorre);relojTorre=null;}
function mensajeTorre(clave){return globalThis.TowerOnline?.text(clave,I18n.language)||'';}
function informarTorre(clave){
  const normal=['ready','verifiedProgress','confirmed'].includes(clave);
  let nota=document.getElementById('estadoValidacionTorre');
  if(!nota){nota=document.createElement('p');nota.id='estadoValidacionTorre';nota.setAttribute('role','status');estadoArcade.after(nota);}
  nota.textContent=normal?'':mensajeTorre(clave);nota.hidden=normal;
  let combate=document.getElementById('estadoValidacionCombateTorre');
  if(!combate){combate=document.createElement('p');combate.id='estadoValidacionCombateTorre';combate.setAttribute('role','status');btnHabilidadVersus.after(combate);}
  combate.textContent=normal?'':mensajeTorre(['waiting','pending','accountWaiting'].includes(clave)?clave:torreEnCurso?'battleReady':'battlePractice');combate.hidden=!modoArcadeActivo||normal;
  let retry=document.getElementById('btnReconectarTorre');
  if(!retry){
    retry=document.createElement('button');retry.id='btnReconectarTorre';retry.type='button';retry.className='btn-secundario';btnHabilidadVersus.after(retry);
    retry.addEventListener('click',async()=>{retry.disabled=true;try{const result=await torreAutoritativa?.recover();if(result){informarTorre(result.pending?'pending':result.attempt?.detail.finished?'confirmed':'ready');continuarRelojTorre();}}finally{retry.disabled=false;}});
  }
  retry.textContent=mensajeTorre('retry');retry.hidden=clave!=='waiting'||!torreEnCurso;
  requestAnimationFrame(()=>{if(pantallaArcade.classList.contains('activa'))pisosArcade.querySelector('.actual')?.scrollIntoView({block:'nearest',inline:'nearest'});});
}
function esperarConexionTorre(){detenerRelojTorre();bloquearTecladoDemoVersus();btnHabilidadVersus.disabled=true;informarTorre('waiting');if(modoArcadeActivo&&torreEnCurso)mostrarAvisoAvanceVersus(mensajeTorre('waiting'),'error');}
function continuarRelojTorre(){
  detenerRelojTorre();
  if(!modoArcadeActivo||!torreEnCurso||!torreAutoritativa?.active()||torreAutoritativa.view()?.detail.finished)return;
  const pulse=relojTorre=setTimeout(async()=>{
    if(!modoArcadeActivo||!torreEnCurso){detenerRelojTorre();return;}
    const result=await torreAutoritativa.send('tick');
    if(result&&relojTorre===pulse)continuarRelojTorre();
  },500);
}
let ultimoEventoDueloAventura = 0;
let efectoDueloAventura = '';
const letrasPendientesDueloAventura = new Set();
const desafiosPorMision = 3;
function obtenerCantidadDesafiosMision(escenario = escenarioActual, mision = misionActual) {
  return (escenario === 4 && mision === 7) || (escenario === 0 && mision === 1) || (escenario === 1 && mision === 5) ? 4 : desafiosPorMision;
}
const adaptadorLocalSalasVersus = VersusRoom.crearAdaptadorLocal();
let adaptadorSalasVersus = adaptadorLocalSalasVersus;
let promesaConexionSalasVersus = null;
let cancelarSuscripcionPartidaVersus = null;
let cancelarSuscripcionSocialVersus = null;
let cancelarSuscripcionInvitacionesVersus = null;
let partidaOnlineVersus = null;
let partidaOnlineIniciada = false;
let ultimoEventoPartidaVersus = -1;
let temporizadorVistaImpactoRivalVersus = null;
let pasoActualTutorialVersus = 0;
let accionPosteriorTutorialVersus = null;
let modoArcadeActivo = false;
const trajesPruebaArcade = {};
const trajesPruebaVersus = {jugador:{},rival:{}};
let rivalesTorreArcade = [];
let pisoActualArcade = 0;
let pisoCombateArcade = 0;
let pisosDesbloqueadosArcade = 0;
let ultimoResultadoArcade = "";
const rotacionTematicasArcade = ArcadeRules.createCategoryRotation({
  storage:{getItem:key=>localStorage.getItem(key),setItem:(key,value)=>localStorage.setItem(key,value)},
  random:()=>Math.random(),
});
let desfaseServidorVersus = 0;
let jugadaOnlineEnCurso = false;
let salidaSalaVersusEnCurso = false;
let revanchaVersusEnCurso = false;
let cancelarSuscripcionSalasVersus = adaptadorSalasVersus.suscribir(
  actualizarEstadoMultijugador,
);

async function asegurarConexionSalasVersus() {
  if(!navigator.onLine)throw new Error("El multijugador necesita conexión a internet. Tu aventura descargada se conserva.");
  if (adaptadorSalasVersus.proveedor === "supabase") return adaptadorSalasVersus;
  if (promesaConexionSalasVersus) return promesaConexionSalasVersus;

  promesaConexionSalasVersus = (async () => {
    const configurado = globalThis.AventuraSupabase?.configuracionDisponible?.();
    if (!configurado) return adaptadorLocalSalasVersus;

    await globalThis.AventuraOnline?.cargarSupabase?.();

    const cliente = globalThis.AventuraSupabase.obtenerCliente();
    if (!cliente || !globalThis.VersusRoomSupabase) {
      throw new Error("No se pudo cargar la conexión con Supabase. Revisá tu conexión a internet.");
    }

    const adaptadorSupabase = VersusRoomSupabase.crearAdaptador(cliente);
    try { await adaptadorSupabase.inicializar(); }
    catch (error) {
      await adaptadorSupabase.destruir?.();
      error.code = error.code || "SUPABASE_INITIALIZATION_FAILED";
      throw error;
    }
    cancelarSuscripcionSalasVersus?.();
    adaptadorSalasVersus = adaptadorSupabase;
    cancelarSuscripcionSalasVersus = adaptadorSalasVersus.suscribir(
      actualizarEstadoMultijugador,
    );
    cancelarSuscripcionPartidaVersus?.();
    cancelarSuscripcionPartidaVersus = adaptadorSalasVersus.suscribirPartida(
      actualizarPartidaOnline,
    );
    cancelarSuscripcionSocialVersus?.();
    cancelarSuscripcionSocialVersus = adaptadorSalasVersus.suscribirSocial(
      actualizarPanelAmigosVersus,
    );
    cancelarSuscripcionInvitacionesVersus?.();
    cancelarSuscripcionInvitacionesVersus = adaptadorSalasVersus
      .suscribirInvitacionesAceptadas(async (sala) => {
        try { await prepararRecursosMultijugador(); }
        catch (error) { if (error.code !== 'RESOURCE_PREPARATION_CANCELLED') mostrarErrorSalaVersus(error); return; }
        if (adaptadorSalasVersus.obtenerSala()?.id !== sala.id) return;
        for (const id of ["perfilPublico", "amigosPerfil", "editorAvatar"]) {
          const dialogo = document.getElementById(id);
          if (dialogo?.open) dialogo.close();
        }
        modoArcadeActivo = false;
        actualizarEstadoMultijugador(sala);
        if (sala.estado === "playing") actualizarPartidaOnline(adaptadorSalasVersus.obtenerPartida());
        else if (sala.estado === "preparing") abrirPreparacionVersus();
        else abrirSeleccionPersonajeVersus();
      });
    actualizarEstadoMultijugador(adaptadorSalasVersus.obtenerSala());
    actualizarPartidaOnline(adaptadorSalasVersus.obtenerPartida());
    return adaptadorSalasVersus;
  })();

  try {
    return await promesaConexionSalasVersus;
  } finally {
    promesaConexionSalasVersus = null;
  }
}

function mostrarErrorSalaVersus(mensaje = "") {
  GameUI.text(errorSalaVersus, OnlineUI.error(mensaje));
}

let amigosOperacionEnCurso = false;
function actualizarDisponibilidadAmigos() {
  const dialogo = document.getElementById("amigosPerfil");
  const sinRed = navigator.onLine === false;
  const error = mensajeAmigosVersus.dataset.errorConexion;
  GameUI.text(document.getElementById("conexionAmigosPerfil"), GameUI.key(sinRed ? "profile.friends.offline" : error ? "profile.friends.retryHelp" : "profile.friends.onlineHelp"));
  dialogo.querySelectorAll("[data-amigos-red], #registroCuentaVersus button, #crearPerfilVersus button, #formAgregarAmigoVersus button, #registroCuentaVersus input, #crearPerfilVersus input, #formAgregarAmigoVersus input").forEach(nodo=>{nodo.disabled=sinRed||amigosOperacionEnCurso;});
  document.getElementById("reintentarAmigosPerfil").hidden=!error;
  document.getElementById("reintentarAmigosPerfil").disabled=sinRed||amigosOperacionEnCurso;
}
function seleccionarPestanaAmigos(id) {
  document.querySelectorAll("[data-amigos-tab]").forEach(boton=>{
    const activo=boton.dataset.amigosTab===id;
    boton.setAttribute("aria-selected",String(activo));boton.tabIndex=activo?0:-1;
    document.getElementById("amigos-"+boton.dataset.amigosTab).hidden=!activo;
  });
}
async function abrirAmigosPerfil() {
  const dialogo=document.getElementById("amigosPerfil");
  if (!dialogo.open) dialogo.showModal();
  seleccionarPestanaAmigos("lista");
  actualizarDisponibilidadAmigos();
  if (navigator.onLine===false) return;
  try {
    const adaptador=await asegurarConexionSalasVersus();
    if (!adaptador.cargarEstadoSocial) throw new Error("No pudimos cargar Amigos.");
    await adaptador.cargarEstadoSocial();
  } catch (error) {
    actualizarPanelAmigosVersus(null,null,error,false);
  }
}
for (const id of ["btnAmigosPerfil","btnAmigosSala"]) document.getElementById(id).addEventListener("click",()=>{void abrirAmigosPerfil();});
document.getElementById("cerrarAmigosPerfil").addEventListener("click",()=>document.getElementById("amigosPerfil").close());
document.getElementById("reintentarAmigosPerfil").addEventListener("click",()=>{void abrirAmigosPerfil();});
for (const boton of document.querySelectorAll("[data-amigos-tab]")) {
  boton.addEventListener("click",()=>seleccionarPestanaAmigos(boton.dataset.amigosTab));
  boton.addEventListener("keydown",evento=>{
    const botones=[...document.querySelectorAll("[data-amigos-tab]")];const indice=botones.indexOf(boton);
    const siguiente=evento.key==="Home"?0:evento.key==="End"?botones.length-1:evento.key==="ArrowRight"?(indice+1)%botones.length:evento.key==="ArrowLeft"?(indice+botones.length-1)%botones.length:null;
    if(siguiente!==null){evento.preventDefault();seleccionarPestanaAmigos(botones[siguiente].dataset.amigosTab);botones[siguiente].focus();}
  });
}
window.addEventListener("offline",actualizarDisponibilidadAmigos);
window.addEventListener("online",()=>{actualizarDisponibilidadAmigos();if(document.getElementById("amigosPerfil").open)void abrirAmigosPerfil();});

function mostrarMensajeAmigosVersus(mensaje = "", esError = false) {
  delete mensajeAmigosVersus.dataset.errorConexion;
  GameUI.text(mensajeAmigosVersus, esError ? OnlineUI.error(mensaje) : OnlineUI.value(mensaje));
  mensajeAmigosVersus.classList.toggle("error", esError);
}

function crearFilaSocialVersus({ nombre, detalle, acciones = [], identidad, puntos }) {
  const fila = document.createElement("article");
  fila.className = "fila-social-versus";
  const textos = document.createElement("div");
  const titulo = document.createElement("strong");
  GameUI.text(titulo, nombre);
  const textoDetalle = document.createElement("small");
  GameUI.text(textoDetalle, detalle);
  textos.append(titulo, textoDetalle);
  if (Number.isFinite(Number(puntos)) && puntos != null) {
    const division = VersusRanks.division(puntos);
    const rango = document.createElement("span");
    rango.className = "amigo-rango";
    GameUI.text(rango, GameUI.key("profile.rankDivision", {rank:GameUI.key("profile.ranks."+division.rank.key+".name"),division:division.number?" "+division.number:""}));
    textos.append(rango);
  }
  const botones = document.createElement("div");
  botones.className = "acciones-fila-social-versus";
  acciones.forEach(({ texto, accion }) => {
    const boton = document.createElement("button");
    boton.type = "button";
    OnlineUI.text(boton, texto);
    boton.dataset.amigosRed = "true";
    boton.addEventListener("click", () => ejecutarAccionAmigosVersus(accion));
    botones.append(boton);
  });
  if (identidad) fila.append(PlayerAvatar.crear(identidad, { miniatura: true }));
  fila.append(textos, botones);
  return fila;
}

function actualizarPanelAmigosVersus(
  estado,
  usuario,
  errorSocial = null,
  cuentaPermanente = false,
) {
  const permanente = Boolean(usuario && cuentaPermanente);
  registroCuentaVersus.classList.toggle("oculto", permanente || globalThis.AVENTURA_PILOT_CONFIG?.emailRegistrationEnabled!==true);
  crearPerfilVersus.classList.toggle("oculto", !permanente || Boolean(estado?.profile));
  contenidoAmigosVersus.classList.toggle("oculto", !estado?.profile);
  GameUI.text(estadoCuentaVersus, errorSocial
    ? OnlineUI.value("Conexión pendiente")
    : permanente
      ? (estado?.profile ? estado.profile.alias : OnlineUI.value("Cuenta guardada"))
    : OnlineUI.value("Modo invitado"));

  if (errorSocial) {
    mensajeAmigosVersus.dataset.errorConexion = "true";
    GameUI.text(mensajeAmigosVersus, GameUI.key("profile.friends.retryHelp"));
    mensajeAmigosVersus.classList.add("error");
  } else if (mensajeAmigosVersus.dataset.errorConexion) {
    delete mensajeAmigosVersus.dataset.errorConexion;
    OnlineUI.text(mensajeAmigosVersus, "");
    mensajeAmigosVersus.classList.remove("error");
  }

  actualizarDisponibilidadAmigos();
  if (!permanente || !estado?.profile) {
    for (const id of ["listaAmigosVersus", "solicitudesAmigosVersus", "solicitudesEnviadasAmigos", "invitacionesVersus"]) document.getElementById(id).replaceChildren();
    codigoAmigoVersus.textContent = "--------";
    return;
  }
  aliasSalaVersus.value = estado.profile.alias;
  globalThis.MultiplayerLobby?.syncAlias();
  codigoAmigoVersus.textContent = estado.profile.friend_code;
  solicitudesAmigosVersus.replaceChildren();
  const enviadas = document.getElementById("solicitudesEnviadasAmigos");
  enviadas.replaceChildren();
  invitacionesVersus.replaceChildren();
  listaAmigosVersus.replaceChildren();

  (estado.incoming_requests || []).forEach((solicitud) => {
    solicitudesAmigosVersus.append(crearFilaSocialVersus({
      nombre: OnlineUI.value(`${solicitud.alias} quiere agregarte`),
      detalle: OnlineUI.value(`Código ${solicitud.friend_code}`),
      acciones: [
        { texto: "Aceptar", accion: () => adaptadorSalasVersus.responderSolicitudAmistad(solicitud.id, true) },
        { texto: "Rechazar", accion: () => adaptadorSalasVersus.responderSolicitudAmistad(solicitud.id, false) },
      ],
    }));
  });
  (estado.outgoing_requests || []).forEach((solicitud) => {
    enviadas.append(crearFilaSocialVersus({
      nombre: OnlineUI.value(`Solicitud enviada a ${solicitud.alias}`),
      detalle: OnlineUI.value("Esperando respuesta"),
      acciones: [{texto:GameUI.key("profile.friends.cancelRequest"),accion:()=>adaptadorSalasVersus.cancelarSolicitudAmistad(solicitud.id)}],
    }));
  });
  (estado.incoming_invites || []).forEach((invitacion) => {
    invitacionesVersus.append(crearFilaSocialVersus({
      nombre: OnlineUI.value(`${invitacion.alias} te desafía`),
      detalle: GameUI.key("profile.friends.inviteLanguage", {language:GameUI.key("multiplayer.languages."+(invitacion.word_language||"es"))}),
      acciones: [
        { texto: "Aceptar", accion: async () => { await prepararRecursosMultijugador(); return adaptadorSalasVersus.responderInvitacion(invitacion.id, true); } },
        { texto: "Rechazar", accion: () => adaptadorSalasVersus.responderInvitacion(invitacion.id, false) },
      ],
    }));
  });
  (estado.outgoing_invites || []).forEach((invitacion) => {
    invitacionesVersus.append(crearFilaSocialVersus({
      nombre: OnlineUI.value(`Desafío enviado a ${invitacion.alias}`),
      detalle: OnlineUI.value("Esperando que acepte"),
      acciones: [
        { texto: "Cancelar", accion: () => adaptadorSalasVersus.cancelarInvitacion(invitacion.id) },
      ],
    }));
  });
  (estado.friends || []).forEach((amigo) => {
    listaAmigosVersus.append(crearFilaSocialVersus({
      nombre: amigo.alias,
      identidad: {avatar:amigo.avatar,frame:amigo.frame},
      puntos: amigo.points,
      detalle: OnlineUI.value(`Código ${amigo.friend_code}`),
      acciones: [
        { texto: "Ver perfil", accion: () => PublicPlayerProfile.abrir(amigo.user_id) },
        { texto: "Desafiar", accion: async () => { await prepararRecursosMultijugador(); return adaptadorSalasVersus.enviarInvitacion(amigo.user_id); } },
        { texto: "Quitar", accion: () => adaptadorSalasVersus.eliminarAmigo(amigo.friendship_id) },
      ],
    }));
  });
  for (const [id,key] of [["solicitudesAmigosVersus","noReceived"],["solicitudesEnviadasAmigos","noSent"],["invitacionesVersus","noInvites"]]) {
    const lista = document.getElementById(id);
    if (!lista.children.length) {const vacio=document.createElement("p");vacio.className="amigos-vacio";GameUI.text(vacio,GameUI.key("profile.friends."+key));lista.append(vacio);}
  }
  if (!(estado.friends || []).length) {
    listaAmigosVersus.append(crearFilaSocialVersus({
      nombre: OnlineUI.value("Todavía no agregaste amigos"),
      detalle: OnlineUI.value("Compartí tu código o escribí el de otro jugador"),
    }));
  }
  actualizarDisponibilidadAmigos();
}

async function ejecutarAccionAmigosVersus(accion, mensajeExito = "Listo") {
  if (amigosOperacionEnCurso) return;
  if (navigator.onLine === false) {actualizarDisponibilidadAmigos();return;}
  amigosOperacionEnCurso = true;
  actualizarDisponibilidadAmigos();
  mostrarMensajeAmigosVersus("Procesando…");
  try {
    await asegurarConexionSalasVersus();
    await accion();
    mostrarMensajeAmigosVersus(mensajeExito);
  } catch (error) {
    mostrarMensajeAmigosVersus(error.message || "No pudimos completar la acción.", true);
  } finally {amigosOperacionEnCurso=false;actualizarDisponibilidadAmigos();}
}

function actualizarSalaVersus(sala) {
  GameUI.text(document.getElementById('idiomaSalaOnline'), GameUI.key('multiplayer.roomLanguage', {language: GameUI.key('multiplayer.languages.'+(sala?.idioma || I18n.language))}));
  if (!sala) {
    inicioSalaVersus.classList.remove("oculto");
    esperaSalaVersus.classList.add("oculto");
    return;
  }

  inicioSalaVersus.classList.add("oculto");
  esperaSalaVersus.classList.remove("oculto");
  codigoCreadoVersus.textContent = sala.codigo;
  jugadoresSalaVersus.replaceChildren();

  for (let indice = 0; indice < 2; indice += 1) {
    const jugador = sala.jugadores[indice];
    const tarjeta = document.createElement("article");
    tarjeta.className = `jugador-sala-versus${jugador ? "" : " vacio"}`;
    const etiqueta = document.createElement("span");
    OnlineUI.text(etiqueta, `JUGADOR ${indice + 1}${jugador?.anfitrion ? " · ANFITRIÓN" : ""}`);
    const nombre = document.createElement("strong");
    GameUI.text(nombre, jugador ? jugador.alias : OnlineUI.value("Esperando rival…"));
    if (jugador && globalThis.PlayerAvatar) tarjeta.append(PlayerAvatar.crear(jugador.identidad));
    tarjeta.append(etiqueta, nombre);
    jugadoresSalaVersus.append(tarjeta);
  }

  const salaCompleta = sala.jugadores.length === 2;
  btnContinuarSalaVersus.disabled = !salaCompleta;
  OnlineUI.text(estadoSalaVersus, salaCompleta
    ? "¡Los dos jugadores están conectados! Ya pueden continuar."
    : "Esperando al segundo jugador…");
  OnlineUI.text(notaAdaptadorVersus, adaptadorSalasVersus.proveedor === "supabase"
    ? "Conectado a Supabase · sala sincronizada en tiempo real."
    : "Vista local de desarrollo. La conexión entre celulares requiere Supabase.");
  btnRivalPruebaVersus.classList.toggle(
    "oculto",
    adaptadorSalasVersus.proveedor !== "local" || !modoPruebasActivo || salaCompleta,
  );
}

function actualizarSeleccionPersonajeRemota(sala) {
  if (adaptadorSalasVersus.proveedor !== "supabase" || !sala) return;

  const usuarioId = adaptadorSalasVersus.obtenerUsuarioId?.();
  const jugadorPropio = sala.jugadores.find((jugador) => jugador.id === usuarioId);
  const jugadorRival = sala.jugadores.find((jugador) => jugador.id !== usuarioId);

  if (jugadorPropio?.personaje && personajesVersus[jugadorPropio.personaje]) {
    seleccionarPersonajeVersus(jugadorPropio.personaje);
  }

  const propioListo = Boolean(jugadorPropio?.listo);
  const rivalListo = Boolean(jugadorRival?.listo);
  actualizarDisponibilidadPersonajesVersus({ seleccionBloqueada: propioListo });
  btnConfirmarPersonajeVersus.disabled = propioListo;
  actualizarSelectorTrajeVersus();

  estadoPersonajePropioVersus.className = propioListo ? "listo" : "";
  OnlineUI.text(estadoPersonajePropioVersus, propioListo
    ? `${jugadorPropio.alias}: ${personajesVersus[jugadorPropio.personaje].nombre} listo.`
    : "Elegí tu personaje.");

  estadoPersonajeRivalVersus.className = rivalListo ? "listo" : "";
  OnlineUI.text(estadoPersonajeRivalVersus, rivalListo
    ? `${jugadorRival.alias} eligió ${personajesVersus[jugadorRival.personaje].nombre}.`
    : `${jugadorRival?.alias || "Tu rival"} está eligiendo…`);

  if (rivalListo && personajesVersus[jugadorRival.personaje]) {
    personajeRivalVersus = jugadorRival.personaje;
  }

  const ambosListos = sala.jugadores.length === 2 && sala.jugadores.every(
    (jugador) => jugador.listo && personajesVersus[jugador.personaje],
  );
  if (ambosListos && pantallaSeleccionPersonajeVersus.classList.contains("activa")) {
    abrirPreparacionVersus();
  } else if (
    !ambosListos
    && pantallaPreparacionVersus.classList.contains("activa")
    && sala.estado === "complete"
  ) {
    mostrarPantalla(pantallaSeleccionPersonajeVersus);
  }
}

function actualizarIdentidadMultijugador(sala = adaptadorSalasVersus.obtenerSala()) {
  const rival = adaptadorSalasVersus.proveedor === "supabase" ? sala?.jugadores?.find(j => j.id !== adaptadorSalasVersus.obtenerUsuarioId?.()) : null;
  const botonPerfil = document.getElementById("verPerfilRival");
  botonPerfil.hidden = !rival;
  botonPerfil.dataset.userId = rival?.id || "";
  document.getElementById("avatarDueloRival").dataset.userId = rival?.id || "";
  globalThis.VersusIdentity?.actualizar({
    sala: adaptadorSalasVersus.proveedor === "supabase" ? sala : null,
    usuarioId: adaptadorSalasVersus.obtenerUsuarioId?.(),
    enviar: adaptadorSalasVersus.enviarMensajeRapido,
    activo: Boolean(partidaOnlineVersus && pantallaVersus.classList.contains("activa")
      && ["playing", "finished"].includes(sala?.estado)),
    matchId: partidaOnlineVersus?.matchId,
  });
}

function actualizarEstadoMultijugador(sala) {
  for (const nodo of document.querySelectorAll('[data-modo-sala]')) {
    nodo.hidden = adaptadorSalasVersus.proveedor !== 'supabase' || !['classic', 'ranked'].includes(sala?.modo);
    if (!nodo.hidden) GameUI.text(nodo, GameUI.key(sala.modo === 'ranked' ? 'multiplayer.actualRanked' : 'multiplayer.actualClassic'));
  }
  actualizarIdentidadMultijugador(sala);
  actualizarSalaVersus(sala);
  actualizarSeleccionPersonajeRemota(sala);
  actualizarPreparacionRemota(sala);

  if (adaptadorSalasVersus.proveedor !== "supabase") return;

  if (sala?.estado === "finished") actualizarEstadoRevanchaVersus(sala);

  if (
    sala?.estado === "preparing"
    && sala.jugadores.length === 2
    && pantallaVersus.classList.contains("activa")
  ) {
    prepararInterfazRevanchaVersus();
    return;
  }

  if (
    !salidaSalaVersusEnCurso
    && pantallaVersus.classList.contains("activa")
    && (!sala || sala.jugadores.length < 2)
  ) {
    mostrarAbandonoRivalVersus();
    return;
  }

  if (
    !salidaSalaVersusEnCurso
    && sala
    && sala.jugadores.length < 2
    && (
      pantallaSeleccionPersonajeVersus.classList.contains("activa")
      || pantallaPreparacionVersus.classList.contains("activa")
    )
  ) {
    mostrarPantalla(pantallaSalaVersus);
    mostrarErrorSalaVersus("El rival abandonó la sala. Podés esperar a otro jugador o volver al menú.");
    return;
  }

  if (
    !sala
    && !salidaSalaVersusEnCurso
    && (
      pantallaSeleccionPersonajeVersus.classList.contains("activa")
      || pantallaPreparacionVersus.classList.contains("activa")
    )
  ) {
    mostrarPantalla(pantallaSalaVersus);
    mostrarErrorSalaVersus("La sala fue cerrada por el anfitrión.");
  }
}

function actualizarEstadoRevanchaVersus(sala) {
  if(!sala?.jugadores){btnRevanchaVersus.classList.add('oculto');return;}
  const usuarioId = adaptadorSalasVersus.obtenerUsuarioId?.();
  const propio = sala.jugadores.find((jugador) => jugador.id === usuarioId);
  const rival = sala.jugadores.find((jugador) => jugador.id !== usuarioId);
  if (!propio || !rival || resultadoRondaVersus.classList.contains("oculto")) return;

  btnRevanchaVersus.classList.remove("oculto");
  btnRevanchaVersus.disabled = revanchaVersusEnCurso || Boolean(propio.revanchaLista);
  OnlineUI.text(btnRevanchaVersus, propio.revanchaLista
    ? "Esperando al rival…"
    : rival.revanchaLista ? "Aceptar revancha" : "Pedir revancha");
}

function prepararInterfazRevanchaVersus() {
  cancelarCinematicaFinalVersus();
  detenerRondaVersus();
  resultadoRondaVersus.classList.add("oculto");
  btnRevanchaVersus.disabled = false;
  OnlineUI.text(btnRevanchaVersus, "Pedir revancha");
  revanchaVersusEnCurso = false;
  partidaOnlineVersus = null;
  partidaOnlineIniciada = false;
  ultimoEventoPartidaVersus = -1;
  demoVersus.partidaFinalizada = false;
  abrirPreparacionVersus();
}

function mostrarAbandonoRivalVersus() {
  if (demoVersus.partidaFinalizada) {
    btnRevanchaVersus.classList.add("oculto");
    return;
  }
  demoVersus.partidaFinalizada = true;
  detenerRondaVersus();
  bloquearTecladoDemoVersus();
  mostrarResultadoPartidaVersus("jugador", "El rival abandonó la sala. La partida terminó.");
  OnlineUI.text(tituloResultadoVersus, "El rival abandonó");
  OnlineUI.text(etiquetaResultadoVersus, "PARTIDA INTERRUMPIDA");
  btnRevanchaVersus.classList.add("oculto");
}

function actualizarPreparacionRemota(sala) {
  if (adaptadorSalasVersus.proveedor !== "supabase" || !sala) return;

  const usuarioId = adaptadorSalasVersus.obtenerUsuarioId?.();
  const jugadorPropio = sala.jugadores.find((jugador) => jugador.id === usuarioId);
  const jugadorRival = sala.jugadores.find((jugador) => jugador.id !== usuarioId);
  const propioListo = Boolean(jugadorPropio?.preparacionLista);
  const rivalListo = Boolean(jugadorRival?.preparacionLista);
  const nombreTemaRival = nombresTematicasVersus[jugadorRival?.tematica];
  actualizarRelojPreparacionVersus(sala);

  estadoPreparacionRivalVersus.className = `estado-preparacion-rival-versus${rivalListo ? " listo" : ""}`;
  OnlineUI.text(estadoPreparacionRivalVersus, rivalListo
    ? `${jugadorRival.alias} ya preparó tu desafío${nombreTemaRival ? ` · ${nombreTemaRival}` : ""}.`
    : `${jugadorRival?.alias || "Tu rival"} está preparando su desafío…`);

  if (!propioListo) return;

  inputsPalabrasVersus.forEach((input) => { input.disabled = true; });
  habilitarFijadoresPalabrasVersus(false);
  tematicaVersus.disabled = true;
  btnPalabrasAleatoriasVersus.disabled = true;
  btnConfirmarPalabrasVersus.disabled = true;
  esperaRivalVersus.classList.remove("oculto");
  OnlineUI.text(tituloEsperaRivalVersus, rivalListo
    ? "Ambos desafíos están listos"
    : "Tus palabras están protegidas");
  OnlineUI.text(textoEsperaRivalVersus, rivalListo
    ? "Preparando el combate en línea…"
    : `Esperando a ${jugadorRival?.alias || "tu rival"}…`);
}

let intervaloPreparacionVersus=null,borradorPreparacionVersus=null,relojPreparacionSala=null,comprobandoFinPreparacion=false;
function guardarBorradorPreparacionVersus(){
  clearTimeout(borradorPreparacionVersus);
  borradorPreparacionVersus=setTimeout(()=>{
    if(adaptadorSalasVersus.proveedor!=='supabase'||!pantallaPreparacionVersus.classList.contains('activa'))return;
    void adaptadorSalasVersus.guardarBorradorPreparacion?.({tematica:tematicaVersus.value,palabras:inputsPalabrasVersus.map(input=>input.value)}).catch(()=>{});
  },300);
}
function actualizarRelojPreparacionVersus(sala){
  const display=document.querySelector('.tiempo-preparacion-versus strong');
  if(!display)return;
  if(!sala?.preparacionHasta||sala.estado!=='preparing')return;
  relojPreparacionSala={id:sala.id,hasta:Date.parse(sala.preparacionHasta),desfase:Date.parse(sala.preparacionHoraServidor)-Date.now()};
  if(intervaloPreparacionVersus)clearInterval(intervaloPreparacionVersus);
  const tick=()=>{
    if(adaptadorSalasVersus.proveedor!=='supabase'||adaptadorSalasVersus.obtenerSala()?.id!==relojPreparacionSala.id||adaptadorSalasVersus.obtenerSala()?.estado!=='preparing'){
      clearInterval(intervaloPreparacionVersus);intervaloPreparacionVersus=null;return;
    }
    const seconds=Math.max(0,Math.ceil((relojPreparacionSala.hasta-Date.now()-relojPreparacionSala.desfase)/1000));
    display.textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
    if(!seconds&&!comprobandoFinPreparacion){comprobandoFinPreparacion=true;void adaptadorSalasVersus.guardarBorradorPreparacion?.().catch(()=>{}).finally(()=>{comprobandoFinPreparacion=false;});}
  };
  intervaloPreparacionVersus=setInterval(tick,250);tick();
}

function obtenerNombreTemaVersus(tema) {
  return nombresTematicasVersus[tema] || tema || "Sorpresa";
}

function calcularTiempoOnlineVersus(partida, jugador) {
  if (!partida?.deadlineAt || !jugador) return 0;
  if (jugador.finished && jugador.finishReason === "time") return 0;
  const restanteGlobal = (
    Date.parse(partida.deadlineAt) - (Date.now() + desfaseServidorVersus)
  ) / 1000;
  return Math.max(0, Math.ceil(
    restanteGlobal - Number(jugador.timePenaltySeconds || 0),
  ));
}

function actualizarRelojPartidaOnline() {
  if (!partidaOnlineVersus) return;
  const restanteJugador = calcularTiempoOnlineVersus(partidaOnlineVersus, partidaOnlineVersus.me);
  const restanteRival = calcularTiempoOnlineVersus(partidaOnlineVersus, partidaOnlineVersus.opponent);
  demoVersus.tiempoJugador = restanteJugador;
  demoVersus.tiempoRival = restanteRival;
  actualizarTiemposVersus();
  if ((restanteJugador === 0 || restanteRival === 0) && partidaOnlineVersus.status === "playing") {
    void adaptadorSalasVersus.cargarPartida?.();
  }
}

function actualizarTecladoPartidaOnline(partida) {
  const comenzo = Date.now() + desfaseServidorVersus >= Date.parse(partida.startedAt);
  const usadas = new Set(partida.me?.usedLetters || []);
  const efectoBloqueoActivo = ["roots", "black_hole", "key_bounce", "ice_screen", "key_theft"].includes(partida.me?.activeEffect)
    && Date.now() + desfaseServidorVersus < Date.parse(partida.me?.effectExpiresAt || 0);
  const hurtoActivo = partida.me?.activeEffect === "key_theft"
    && Date.now() + desfaseServidorVersus < Date.parse(partida.me?.effectExpiresAt || 0);
  tecladoVersus.querySelectorAll("button").forEach((boton) => {
    boton.disabled = jugadaOnlineEnCurso
      || efectoBloqueoActivo
      || tecladoVersus.classList.contains("efecto-calavera-azrak") || tecladoVersus.classList.contains("efecto-descarga-union") || tecladoVersus.classList.contains("efecto-reloj-kairos")
      || partida.status !== "playing"
      || !comenzo
      || partida.me?.finished
      || calcularTiempoOnlineVersus(partida, partida.me) <= 0
      || (hurtoActivo && demoVersus.teclasRobadasJugador.has(boton.textContent))
      || usadas.has(boton.textContent);
  });
}

function renderizarPartidaOnline(partida) {
  const propio = partida.me;
  const rival = partida.opponent;
  if (!propio || !rival) return;

  if (demoVersus.indiceJugador !== propio.wordIndex) limpiarQuemaduraTecladoVersus();
  demoVersus.tematicaParaJugador = propio.theme;
  demoVersus.tematicaParaRival = rival.theme;
  demoVersus.indiceJugador = propio.wordIndex;
  demoVersus.indiceRival = rival.wordIndex;
  demoVersus.palabrasCompletadasJugador = propio.completedWords;
  demoVersus.palabrasCompletadasRival = rival.completedWords;
  demoVersus.ultimaPalabraFalladaJugador = propio.lastFailedWord || "";
  demoVersus.erroresJugador = propio.errors;
  demoVersus.erroresRival = rival.errors;
  demoVersus.vidasJugador = propio.lives;
  demoVersus.vidasRival = rival.lives;
  demoVersus.finalizadoJugador = propio.finished;
  demoVersus.finalizadoRival = rival.finished;
  demoVersus.motivoFinalJugador = propio.finishReason || "";
  demoVersus.motivoFinalRival = rival.finishReason || "";

  const firmaEfecto = `${propio.activeEffect || ""}:${propio.effectExpiresAt || ""}`;
  if (demoVersus.firmaEfectoHabilidad !== firmaEfecto) {
    demoVersus.firmaEfectoHabilidad = firmaEfecto;
    const restanteEfecto = propio.effectExpiresAt
      ? Math.max(0, Date.parse(propio.effectExpiresAt) - (Date.now() + desfaseServidorVersus))
      : 0;
    const eventoHabilidadRival = partida.lastEvent?.type === "ability_used"
      && partida.lastEvent.actorId !== propio.userId
      && partida.eventSequence > ultimoEventoPartidaVersus;
    if (eventoHabilidadRival && propio.activeEffect && restanteEfecto > 0) {
      const personajeAtacante = partida.lastEvent.character || personajeRivalVersus;
      reproducirAnimacionHabilidadVersus(personajeAtacante, {
        desdeRival: true,
        alImpactar: () => {
          const restanteAlImpactar = Math.max(
            0,
            Date.parse(propio.effectExpiresAt) - (Date.now() + desfaseServidorVersus),
          );
          aplicarEfectoVisualHabilidadVersus(propio.activeEffect, restanteAlImpactar);
        },
      });
    } else {
      aplicarEfectoVisualHabilidadVersus(propio.activeEffect || "", restanteEfecto);
    }
  }
  const lupaPropiaRecienActivada = partida.lastEvent?.type === "ability_used"
    && partida.lastEvent.actorId === propio.userId
    && partida.lastEvent.character === "explorador"
    && partida.eventSequence > ultimoEventoPartidaVersus;
  actualizarPanelHabilidadVersus(
    propio.abilityCharge || 0,
    lupaPropiaRecienActivada ? "" : (propio.abilityHint || ""),
  );

  CombatUI.text(tituloProgresoUno, propio.finished
    ? "TU RECORRIDO TERMINÓ"
    : `TU DESAFÍO · ${obtenerNombreTemaVersus(propio.theme).toUpperCase()} ${VersusEngine.obtenerEtiquetaRonda(propio.wordIndex)}`);
  CombatUI.text(tituloProgresoDos, rival.finished
    ? "EL RIVAL TERMINÓ"
    : `RIVAL · ${obtenerNombreTemaVersus(rival.theme).toUpperCase()} ${VersusEngine.obtenerEtiquetaRonda(rival.wordIndex)}`);
  CombatUI.text(tituloVersus, `J1 ${propio.completedWords}/${maximoPalabrasVersus} · J2 ${rival.completedWords}/${maximoPalabrasVersus}`);

  const palabraPropia = document.getElementById("palabraVersusUno");
  const palabraRival = document.getElementById("palabraVersusDos");
  const progresoVisible = player => player.finished
    ? GameUI.key(player.finishReason === "lives" ? "adventure.combat.noHeartsCaps" : player.finishReason === "time" ? "adventure.combat.timeoutCaps" : "adventure.combat.words", {count: player.completedWords})
    : (player.progress || []).join(" ");
  const progresoPropio = progresoVisible(propio), progresoRival = progresoVisible(rival);
  GameUI.text(palabraPropia, progresoPropio);GameUI.text(palabraRival, progresoRival);
  GameUI.attribute(palabraPropia, "aria-label", GameUI.key("adventure.combat.progress", {progress: progresoPropio}));
  GameUI.attribute(palabraRival, "aria-label", GameUI.key("adventure.combat.opponentProgress", {progress: progresoRival}));
  ajustarPalabraLargaVersus(palabraPropia, propio.wordLength || 0);
  ajustarPalabraLargaVersus(palabraRival, rival.wordLength || 0);
  actualizarIntentosVersus(document.getElementById("intentosVersusUno"), propio.errors, "Jugador 1");
  actualizarIntentosVersus(document.getElementById("intentosVersusDos"), rival.errors, "El rival");
  actualizarVidasVersus();
  actualizarRelojPartidaOnline();
  actualizarTecladoPartidaOnline(partida);
}

function procesarEventoPartidaOnline(partida) {
  if (partida.eventSequence <= ultimoEventoPartidaVersus) return;
  ultimoEventoPartidaVersus = partida.eventSequence;
  const eventoFinal = partida.lastEvent;
  const evento = eventoFinal?.type === "match_finished"
    && ["word_failed", "ability_used"].includes(eventoFinal.previousEvent?.type)
    ? eventoFinal.previousEvent
    : eventoFinal;
  if (!evento) return;
  const propio = evento.actorId === partida.me?.userId;
  const estadoPropio = document.getElementById("estadoProgresoUno");
  const estadoRival = document.getElementById("estadoProgresoDos");
  if (!propio && ["hit", "miss", "word_complete"].includes(evento.type)) {
    reproducirPulsacionTeclaVersus("rival");
  }

  if (evento.type === "hit") {
    mostrarEstadoProgresoVersus(propio ? estadoPropio : estadoRival, propio ? "¡Acierto!" : "El rival acertó", "acierto");
    if (propio) reproducirSonidoVersus("acertar", 0.5);
  } else if (evento.type === "miss") {
    mostrarEstadoProgresoVersus(propio ? estadoPropio : estadoRival, propio ? "Fallaste" : "El rival falló", "error");
    if (propio) reproducirSonidoVersus("error", 0.48);
  } else if (evento.type === "word_complete") {
    if (propio) reproducirAtaqueJugadorVersus();
    else reproducirAtaqueRivalVersus();
    mostrarAvisoAvanceVersus(
      propio ? "¡Palabra superada! Atacaste al rival." : "El rival superó una palabra y te atacó.",
      propio ? "acierto" : "error",
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 260 : 1300,
    );
  } else if (evento.type === "word_failed") {
    mostrarRevelacionPalabraVersus(
      propio ? revelacionPalabraVersusUno : revelacionPalabraVersusDos,
      evento.word,
      propio ? partida.me?.theme : partida.opponent?.theme,
      propio ? "temporizadorRevelacionJugador" : "temporizadorRevelacionRival",
    );
    if (propio) reproducirAtaqueRivalVersus();
    else reproducirAtaqueJugadorVersus();
    mostrarAvisoAvanceVersus(
      propio ? "Agotaste los intentos y perdiste un corazón." : "El rival agotó sus intentos y perdió un corazón.",
      propio ? "error" : "acierto",
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 260 : 1300,
    );
  } else if (evento.type === "ability_used") {
    const habilidad = descripcionHabilidadVersus(evento.character, !propio);
    if (propio) {
      reproducirAnimacionHabilidadVersus(evento.character || personajeJugadorVersus, {
        pista: partida.me?.abilityHint || "",
        alImpactar: () => {
          if (evento.character === "explorador") {
            actualizarPistaLupaVersus(partida.me?.abilityHint || "");
            if(evento.costume==='aren-union')mostrarVistaImpactoRivalVersus('explorador','',true);
          } else {
            if (evento.character === "kairos") {
              animarRoboTiempoKairosVersus(false, evento.seconds || 20);
            }
            mostrarVistaImpactoRivalVersus(
              evento.character || personajeJugadorVersus,
              evento.letter || "",
            );
          }
        },
      });
    } else if (evento.character === "explorador") {
      reproducirAnimacionHabilidadVersus("explorador", { desdeRival: true });
    } else if (evento.character === "kairos") {
      reproducirAnimacionHabilidadVersus("kairos", {
        desdeRival: true,
        alImpactar: () => animarRoboTiempoKairosVersus(true, evento.seconds || 20),
      });
    } else if (evento.character === "azrak") {
      reproducirAnimacionHabilidadVersus("azrak", {
        desdeRival: true,
        alImpactar: () => {
          animarTeclaCalaveraIgneaVersus(evento.letter || "", true);
          vibrarImpactoVersus();
          reproducirSonidoVersus("error", 0.58);
          mostrarEstadoProgresoVersus(estadoPropio, `La calavera pulsó ${evento.letter || "una tecla"}`, "error");
          if (evento.wordFailed && evento.word) {
            mostrarRevelacionPalabraVersus(
              revelacionPalabraVersusUno,
              evento.word,
              partida.me?.theme,
              "temporizadorRevelacionJugador",
            );
          }
        },
      });
    }
    mostrarAvisoAvanceVersus(
      propio ? `¡Activaste ${habilidad.nombre}!` : `El rival activó ${habilidad.nombre}.`,
      propio ? "acierto" : "error",
    );
  }
}

function finalizarPartidaOnline(partida) {
  if (demoVersus.partidaFinalizada) return;
  demoVersus.partidaFinalizada = true;
  detenerRondaVersus();
  bloquearTecladoDemoVersus();
  const ganador = !partida.winnerId
    ? "empate"
    : partida.winnerId === partida.me?.userId ? "jugador" : "rival";
  const detalle = ganador === "empate"
    ? "La partida terminó empatada."
    : ganador === "jugador" ? "¡Ganaste el duelo en línea!" : "Tu rival ganó el duelo en línea.";
  const eventoPrevio = partida.lastEvent?.type === "match_finished"
    ? partida.lastEvent.previousEvent
    : partida.lastEvent;
  const palabraEvento = eventoPrevio?.type === "word_failed" || eventoPrevio?.wordFailed
    ? eventoPrevio.word || ""
    : "";
  const palabraPerdida = ganador === "rival" ? palabraEvento : "";
  reproducirCierrePartidaVersus(ganador, detalle, palabraPerdida, {
    matchId: partida.matchId, adapter: adaptadorSalasVersus, user: adaptadorSalasVersus.obtenerUsuarioId?.(),
  });
}

function actualizarPartidaOnline(partida) {
  if (adaptadorSalasVersus.proveedor !== "supabase") return;
  if (!partida) {
    partidaOnlineVersus = null;
    partidaOnlineIniciada = false;
    actualizarIdentidadMultijugador();
    return;
  }
  const esNueva = partidaOnlineVersus?.matchId !== partida.matchId;
  partidaOnlineVersus = partida;
  desfaseServidorVersus = Date.parse(partida.serverTime) - Date.now();

  if (esNueva) {
    iniciarContextoPalabras("online", true);
    detenerRondaVersus();
    ocultarRevelacionesPalabrasVersus();
    cancelarCinematicaFinalVersus();
    limpiarAnimacionAtaqueVersus();
    demoVersus.partidaFinalizada = false;
    partidaOnlineIniciada = false;
    ultimoEventoPartidaVersus = partida.eventSequence || 0;
    const sala = adaptadorSalasVersus.obtenerSala();
    const usuarioId = adaptadorSalasVersus.obtenerUsuarioId?.();
    const propio = sala?.jugadores.find((jugador) => jugador.id === usuarioId);
    const rival = sala?.jugadores.find((jugador) => jugador.id !== usuarioId);
    if (propio?.personaje && personajesVersus[propio.personaje]) personajeJugadorVersus = propio.personaje;
    if (rival?.personaje && personajesVersus[rival.personaje]) personajeRivalVersus = rival.personaje;
    const arena = arenasVersus[partida.arenaIndex] || arenasVersus[0];
    fondoVersus.src = arena.src;
    fondoVersus.alt = arena.alt;
    resultadoRondaVersus.classList.add("oculto");
    avisoAvanceVersus.classList.add("oculto");
    configurarPersonajesCombateVersus();
  }

  renderizarPartidaOnline(partida);
  procesarEventoPartidaOnline(partida);

  if (!partidaOnlineIniciada && partida.status === "playing") {
    partidaOnlineIniciada = true;
    mostrarPantalla(pantallaVersus);
    const tiempoTranscurrido = Date.parse(partida.serverTime) - Date.parse(partida.startedAt);
    if (tiempoTranscurrido > duracionEntradaDueloVersus + 1000) {
      void iniciarEntradaDueloVersus({omitirAnimacion:true});
    } else {
      requestAnimationFrame(iniciarEntradaDueloVersus);
    }
  } else if (!partidaOnlineIniciada && partida.status === "finished") {
    partidaOnlineIniciada = true;
    mostrarPantalla(pantallaVersus);
  }
  if (partida.status === "finished") finalizarPartidaOnline(partida);
  actualizarIdentidadMultijugador();
}

function modoOnlineSeleccionado() {
  return document.querySelector('input[name="modoOnline"]:checked')?.value || 'classic';
}
function actualizarReglasModoOnline() {
  GameUI.text(document.getElementById('btnBuscarPartida'), GameUI.key(modoOnlineSeleccionado() === 'ranked' ? 'multiplayer.searchRanked' : 'multiplayer.searchClassic'));
  OnlineUI.text(document.getElementById('reglasModoOnline'), modoOnlineSeleccionado() === 'ranked'
    ? 'Victoria +3 · Empate +1 · Derrota −1 (Novato no pierde puntos). Abandonar un duelo empezado cuenta como derrota.'
    : 'Jugá sin cambiar tus puntos. Las partidas se guardan en tu historial.');
}
async function cargarRangoSala() {
  const nodo = document.getElementById('rangoSalaVersus');
  try {
    const rango = await adaptadorSalasVersus.obtenerRango();
    globalThis.PlayerAvatar?.desbloquear(null,rango.points);
    nodo.replaceChildren(GameUI.rankBadge(rango.points, true));
  } catch (_) { OnlineUI.text(nodo, 'Conectate para consultar tu rango.'); }
}
for (const input of document.querySelectorAll('input[name="modoOnline"]')) input.addEventListener('change', actualizarReglasModoOnline);
document.getElementById('catalogoRangos').replaceChildren(...VersusRanks.tiers.map(t => GameUI.rankBadge(t.min)));
actualizarReglasModoOnline();
let busquedaPublicaActiva = false;
let peticionBusqueda = null;
let temporizadorBusqueda = null;
const btnBuscarPartida = document.getElementById("btnBuscarPartida");
const btnCancelarBusqueda = document.getElementById("btnCancelarBusqueda");
const estadoBusqueda = document.getElementById("estadoBusqueda");

function mostrarBusquedaActiva(activa) {
  busquedaPublicaActiva = activa;
  for (const input of document.querySelectorAll('input[name="modoOnline"]')) input.disabled = activa;
  btnBuscarPartida.disabled = activa;
  btnCancelarBusqueda.classList.toggle("oculto", !activa);
  btnCrearSalaVersus.disabled = activa;
  btnUnirseSalaVersus.disabled = activa;
  aliasSalaVersus.disabled = activa;
}

async function consultarBusquedaPublica() {
  if (!busquedaPublicaActiva || peticionBusqueda) return;
  let encontro = false;
  try {
    peticionBusqueda = adaptadorSalasVersus.buscarPartida({ alias: aliasSalaVersus.value, modo: modoOnlineSeleccionado() });
    const resultado = await peticionBusqueda;
    encontro = Boolean(resultado?.room_id);
    if (!encontro && busquedaPublicaActiva) {
      OnlineUI.text(estadoBusqueda, modoOnlineSeleccionado() === 'ranked'
        ? (resultado?.expanded ? 'Buscando en tu rango y rangos vecinos, con puntos cercanos…' : 'Buscando un rival de tu rango y con puntos parecidos…')
        : 'Buscando rival para Clásico… Podés esperar o cancelar.');
      if (resultado?.points != null) document.getElementById('rangoSalaVersus').replaceChildren(VersusRanks.badge(resultado.points, true));
    }
    if (encontro && busquedaPublicaActiva) {
      mostrarBusquedaActiva(false);
      OnlineUI.text(estadoBusqueda, "¡Rival encontrado! Elegí tu personaje.");
      abrirSeleccionPersonajeVersus();
    }
  } catch (error) {
    mostrarBusquedaActiva(false);
    GameUI.text(estadoBusqueda, OnlineUI.error(error));
    if (error.code === 'VERSUS_MODE_MISMATCH') mostrarErrorSalaVersus(error);
  } finally {
    peticionBusqueda = null;
    if (busquedaPublicaActiva && !encontro) temporizadorBusqueda = setTimeout(consultarBusquedaPublica, 3000);
  }
}

async function cancelarBusquedaPublica() {
  if (!busquedaPublicaActiva && !peticionBusqueda) return;
  mostrarBusquedaActiva(false);
  // Keep the selected mode stable until the in-flight cancellation completes.
  for (const input of document.querySelectorAll('input[name="modoOnline"]')) input.disabled = true;
  btnBuscarPartida.disabled = true;
  btnCrearSalaVersus.disabled = true;
  btnUnirseSalaVersus.disabled = true;
  clearTimeout(temporizadorBusqueda);
  try {
    const enCurso = await peticionBusqueda;
    const resultado = await adaptadorSalasVersus.buscarPartida({ alias: aliasSalaVersus.value, cancelar: true, modo: modoOnlineSeleccionado() });
    if (resultado?.room_id || enCurso?.room_id) await adaptadorSalasVersus.salirSala();
    OnlineUI.text(estadoBusqueda, "Búsqueda cancelada.");
  } catch (_) {
    OnlineUI.text(estadoBusqueda, "Sin conexión. La búsqueda pendiente caduca automáticamente en 30 segundos.");
  } finally {
    mostrarBusquedaActiva(false);
  }
}

aliasSalaVersus.addEventListener('input', () => {
  if (aliasSalaVersus.getAttribute('aria-invalid') === 'true') {
    aliasSalaVersus.removeAttribute('aria-invalid');
    GameUI.text(estadoBusqueda, '');
  }
});
btnBuscarPartida.addEventListener("click", async () => {
  if (busquedaPublicaActiva) return;
  mostrarErrorSalaVersus('');
  // Validate locally before loading resources, authenticating or starting the queue.
  if (VersusRoom.limpiarAlias(aliasSalaVersus.value).length < 2) {
    GameUI.text(estadoBusqueda, GameUI.key('multiplayer.searchNameRequired'));
    aliasSalaVersus.setAttribute('aria-invalid', 'true');
    aliasSalaVersus.focus();
    return;
  }
  aliasSalaVersus.removeAttribute('aria-invalid');
  mostrarBusquedaActiva(true);
  OnlineUI.text(estadoBusqueda, "Conectando…");
  try {
    await prepararRecursosMultijugador();
    await asegurarConexionSalasVersus();
    if (!busquedaPublicaActiva) return;
    if (!adaptadorSalasVersus.buscarPartida) throw new Error("Necesitás conexión a internet para buscar rival.");
    OnlineUI.text(estadoBusqueda, "Buscando rival… Si todavía no hay otro jugador, podés esperar o cancelar.");
    await consultarBusquedaPublica();
  } catch (error) {
    mostrarBusquedaActiva(false);
    GameUI.text(estadoBusqueda, OnlineUI.error(error));
  }
});
btnCancelarBusqueda.addEventListener("click", cancelarBusquedaPublica);

globalThis.PlayerProfile = Object.freeze({
  comunidad: async (action,args) => {
    const adapter=await asegurarConexionSalasVersus();
    if(!adapter.comunidad)throw new Error('Sin conexión');
    return adapter.comunidad(action,args);
  },
  cargar: async () => {
    const adapter = await asegurarConexionSalasVersus();
    if (!adapter.obtenerPerfilJugador) throw new Error("Sin conexión");
    const profile = await adapter.obtenerPerfilJugador();
    // Presentation-only metadata; an actual alias named "Aventurero" remains literal.
    return { ...profile, aliasIsFallback: !profile.alias, alias: profile.alias || "Aventurero" };
  },
  cargarPublico: async (id = null, offset = 0) => {
    const adapter = await asegurarConexionSalasVersus();
    if (!adapter.obtenerPerfilPublico) throw new Error("Conectate a internet para ver los perfiles.");
    return adapter.obtenerPerfilPublico(id, offset);
  },
  guardarApariencia: async () => {
    const adapter = await asegurarConexionSalasVersus();
    if (!adapter.guardarApariencia) throw new Error("Tu apariencia se guardó en este dispositivo. Conectate para compartirla.");
    return adapter.guardarApariencia(PlayerAvatar.obtener());
  },
  nombrePersonaje: (key) => personajesVersus[key]?.nombre || "Personaje",
  imagenPersonaje: (key) => personajesVersus[key]?.base || personajesVersus.explorador.base,
});

function crearFilaRanking(fila) {
  const row=document.createElement('button');row.type='button';row.className='ranking-fila';row.classList.toggle('ranking-propio',Boolean(fila.me));
  const alias=VersusRoom.aliasVisible(fila.alias),division=VersusRanks.division(fila.points);
  const rank=GameUI.key('profile.rankDivision',{rank:GameUI.key('profile.ranks.'+division.rank.key+'.name'),division:division.number?' '+division.number:''});
  GameUI.attribute(row,'aria-label',GameUI.key('menu.rankingOpenRow',{position:fila.position,alias,points:fila.points,rank}));
  const position=document.createElement('span');position.className='ranking-puesto';position.textContent='#'+fila.position;if(Number(fila.position)===1)position.dataset.leader='true';
  const medal=document.createElement('img');medal.className='ranking-insignia';medal.src='assets/images/rangos/'+division.rank.key+'-v3.webp';medal.alt='';medal.loading='lazy';medal.decoding='async';medal.width=28;medal.height=32;
  const identity=document.createElement('span');identity.className='ranking-identidad';
  const name=document.createElement('strong');
  // Player aliases are data, including names that happen to match translation keys.
  name.textContent=alias;
  const level=document.createElement('small');GameUI.text(level,rank);identity.append(name,level);
  const points=document.createElement('span');points.className='ranking-puntos';const amount=document.createElement('strong');amount.textContent=String(fila.points);const unit=document.createElement('small');GameUI.text(unit,GameUI.key('menu.pointsShort'));points.append(amount,unit);
  const arrow=document.createElement('span');arrow.className='ranking-flecha';arrow.textContent='›';arrow.setAttribute('aria-hidden','true');
  row.append(position,medal,identity,points,arrow);row.disabled=!fila.user_id;
  if(fila.user_id)row.addEventListener('click',()=>PublicPlayerProfile.abrir(fila.user_id));
  return row;
}

async function cargarRankingPublico() {
  const lista=document.getElementById('listaRanking'),boton=document.getElementById('btnActualizarRanking'),propio=document.getElementById('miRanking');
  if(boton.disabled)return;boton.disabled=true;
  GameUI.text(lista,GameUI.key('menu.loadingRanking'));GameUI.text(propio,GameUI.key('menu.loadingPosition'));
  try{
    await asegurarConexionSalasVersus();
    if(!adaptadorSalasVersus.obtenerRanking)throw Error('Conectate a internet para ver el ranking.');
    const filas=await adaptadorSalasVersus.obtenerRanking(),me=filas.find(f=>f.me);
    propio.replaceChildren();
    if(me)propio.append(crearFilaRanking(me));
    else{const message=document.createElement('p');GameUI.text(message,GameUI.key('menu.firstRanked'));propio.append(message);}
    lista.replaceChildren();
    const visible=filas.filter(f=>f.listed!==false).slice(0,50);
    if(!visible.length)GameUI.text(lista,GameUI.key('menu.noRanking'));
    for(const fila of visible){const item=document.createElement('div');item.setAttribute('role','listitem');item.append(crearFilaRanking(fila));lista.append(item);}
  }catch(error){GameUI.text(lista,GameUI.error(error,'errors.rankingOnline'));GameUI.text(propio,GameUI.key('menu.rankingOffline'));}
  finally{boton.disabled=false;}
}

document.getElementById("btnActualizarRanking").addEventListener("click", cargarRankingPublico);
const rankingMenu = document.getElementById("rankingMenu");
function abrirRankingMenu() {
  if (!rankingMenu.open) rankingMenu.showModal();
  void cargarRankingPublico();
}
document.getElementById("btnRankingMenu").addEventListener("click", abrirRankingMenu);
document.getElementById("btnRankingSala").addEventListener("click", abrirRankingMenu);
document.getElementById("cerrarRankingMenu").addEventListener("click", () => rankingMenu.close());
document.getElementById("medallasRanking").replaceChildren(...VersusRanks.tiers.map(t => GameUI.rankBadge(t.min, true)));

async function prepararRecursosMultijugador() {
  try {
    return await GameResources.multiplayer([
      ...arenasVersus.map(arena => arena.src), ...Object.values(CharacterMusic.tracks),
    ]);
  } catch (error) {
    if (error.code === 'RESOURCE_PREPARATION_CANCELLED') {
      for (const dialogo of document.querySelectorAll('dialog[open]')) dialogo.close();
      mostrarPantalla(pantallaMenu);
    }
    throw error;
  }
}

async function abrirSalaVersus() {
  mostrarErrorSalaVersus();
  mostrarPantalla(pantallaSalaVersus);
  btnCrearSalaVersus.disabled = true;
  btnUnirseSalaVersus.disabled = true;
  btnBuscarPartida.disabled = true;

  try {
    await prepararRecursosMultijugador();
    await asegurarConexionSalasVersus();
    actualizarSalaVersus(adaptadorSalasVersus.obtenerSala());
    void cargarRangoSala();
  } catch (error) {
    if (error.code === 'RESOURCE_PREPARATION_CANCELLED') return;
    estadoCuentaVersus.textContent = error.code === "SDK_LOAD_FAILED" ? "SDK pendiente de descarga" : "No se pudo iniciar la conexión";
    mostrarErrorSalaVersus(error.message || "No pudimos conectarnos con Supabase.");
  } finally {
    btnCrearSalaVersus.disabled = false;
    btnUnirseSalaVersus.disabled = false;
    btnBuscarPartida.disabled = busquedaPublicaActiva;
  }
}

async function salirDeSalaVersus() {
  await cancelarBusquedaPublica();
  salidaSalaVersusEnCurso = true;
  try {
    await adaptadorSalasVersus.salirSala();
  } catch (error) {
    console.warn("No se pudo cerrar la sala remota.", error);
  } finally {
    salidaSalaVersusEnCurso = false;
  }
  partidaOnlineVersus = null;
  partidaOnlineIniciada = false;
  mostrarPantalla(pantallaMenu);
}

async function ejecutarAccionSalaVersus(accion) {
  mostrarErrorSalaVersus();
  btnCrearSalaVersus.disabled = true;
  btnUnirseSalaVersus.disabled = true;
  try {
    await prepararRecursosMultijugador();
    await asegurarConexionSalasVersus();
    const sala = await accion();
    actualizarSalaVersus(sala);
  } catch (error) {
    mostrarErrorSalaVersus(error.message || "No pudimos completar la acción.");
  } finally {
    btnCrearSalaVersus.disabled = false;
    btnUnirseSalaVersus.disabled = false;
  }
}

// ====================
// Eventos
// ====================
function guardarPalabraConPistas(finalizada=false) {
  if(contextoPalabrasCombate?.mode==='adventure'&&!modoPruebasActivo){
    try{globalThis.AdventureHints?.record(letrasElegidas,6-intentos,finalizada);}catch{globalThis.AdventureHints?.disable();}
  }
}
function actualizarAyudasAventura() {
  if(contextoPalabrasCombate?.mode!=='adventure')return;
  const ayuda=globalThis.AdventureHints?.snapshot();
  if(ayuda?.stage>0){textoPista.textContent='💡 '+(ayuda.description||pistaActual);textoPista.classList.remove('oculto');}
  const completa=palabraCompleta();
  const disponibles=globalThis.AdventureOnline?.handles(escenarioActual,misionActual,'word')
    ? AdventureOnline.view().mask.some(l=>!l)
    : [...motorDePalabras().obtenerClavePalabra(palabraSecreta)].some(l=>!letrasElegidas.includes(l));
  btnPista.disabled=!ayuda||ayuda.finished||intentos<=0||completa||!disponibles||ayuda.stage>=3||ayuda.balance===0||accionAventuraOnlineEnCurso||AdventureHints.busy();
  const restante=globalThis.AdventureHints?.remainingMs();
  GameUI.text(btnPista,GameUI.key('adventure.hints.button',
    {level:Math.min(3,(ayuda?.stage||0)+1),count:ayuda?.balance==null?'—':Math.min(3,Math.max(0,ayuda.balance))}));
  const recarga=document.getElementById('estadoRecargaPistas');
  if(recarga){
    recarga.hidden=!(ayuda?.balance<3&&ayuda.refillAt);
    if(!recarga.hidden)GameUI.text(recarga,GameUI.key(restante===null?'adventure.hints.checkRefill':restante<=0?'adventure.hints.confirmRefill':'adventure.hints.refill',
      {minutes:Math.max(1,Math.ceil((restante||0)/60000))}));
  }
}
let temporizadorRecargaPistas=null,secuenciaSaldoPistas=0;
async function refrescarSaldoPistasAventura(){
  const secuencia=++secuenciaSaldoPistas;
  clearTimeout(temporizadorRecargaPistas);temporizadorRecargaPistas=null;
  if(contextoPalabrasCombate?.mode!=='adventure'||modoPruebasActivo||document.hidden)return;
  try{await globalThis.AdventureHints?.sync();}catch{ /* Retry on focus or the next server check. */ }
  if(secuencia!==secuenciaSaldoPistas)return;
  actualizarAyudasAventura();
  if(contextoPalabrasCombate?.mode==='adventure'){
    const restante=globalThis.AdventureHints?.remainingMs();
    temporizadorRecargaPistas=setTimeout(()=>{void refrescarSaldoPistasAventura();},restante===null||!navigator.onLine?60000:Math.min(60000,Math.max(1000,restante+100)));
  }
}
window.addEventListener('focus',()=>{void refrescarSaldoPistasAventura();});
window.addEventListener('online',()=>{void refrescarSaldoPistasAventura();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)void refrescarSaldoPistasAventura();});
btnPista.addEventListener('click',async()=>{
  if(contextoPalabrasCombate?.mode!=='adventure'||modoPruebasActivo||btnPista.disabled||accionAventuraOnlineEnCurso)return;
  const origen=globalThis.AdventureHints?.snapshot();if(!origen)return;
  guardarPalabraConPistas();accionAventuraOnlineEnCurso=true;btnPista.disabled=true;
  try{
    const ayuda=await AdventureHints.use();
    if(!ayuda||contextoPalabrasCombate?.mode!=='adventure'||!pantallaJuego.classList.contains('activa')||AdventureHints.snapshot()?.id!==origen.id||escenarioActual!==origen.world||misionActual!==origen.mission||desafiosCompletados!==origen.phase)return;
    if(globalThis.AdventureOnline?.handles(escenarioActual,misionActual,'word')){
      const vista=await AdventureOnline.action('heartbeat');
      if(AdventureHints.snapshot()?.id!==origen.id)return;
      if(!vista)throw Error('unavailable');
      sincronizarPalabraAventuraOnline(vista);
    }else letrasElegidas=[...new Set([...letrasElegidas,...(ayuda.revealed||[])])];
    teclado.querySelectorAll('.letra').forEach(b=>{if((ayuda.revealed||[]).includes(b.textContent)){b.disabled=true;b.classList.add('correcta');}});
    mostrarReaccionExplorador('pensando');mostrarPalabra();guardarPalabraConPistas(palabraCompleta());
    if(palabraCompleta())verificarEstado();
    else if(ayuda.balance===0){GameUI.text(mensajePersonaje,GameUI.key('adventure.hints.empty'));mensajePersonaje.classList.remove('oculto');}
  }catch{
    GameUI.text(mensajePersonaje,GameUI.key('adventure.hints.connection'));mensajePersonaje.classList.remove('oculto');
  }finally{accionAventuraOnlineEnCurso=false;actualizarAyudasAventura();void refrescarSaldoPistasAventura();}
});

function continuarAventura() {
  if (globalThis.AventuraMapa?.repeticion && (AventuraMapa.repeticion.completa
      || (escenarioActual === 1 && mundoDosCompletado)
      || (escenarioActual === 2 && mundoTresCompletado)
      || (escenarioActual === 3 && mundoCuatroCompletado)
      || (escenarioActual === 4 && estadoFinalAzrak === "completo"))) {
    continuarRepeticionAventura();
    return;
  }
  btnSiguiente.classList.add("oculto");
  limpiarCinematicaSantuario();

  if (escenarioActual === 4 && estadoFinalAzrak === "completo") {
    detenerSonidos();
    mostrarPantalla(pantallaMenu);
    actualizarMenuPrincipal();
    return;
  }

  if (mundoTresCompletado && escenarioActual === 2) {
    void entrarAlMundoHielo();
    return;
  }

  if (mundoCuatroCompletado && escenarioActual === 3) {
    escenarioActual = 4;
    misionActual = 0;
    desafiosCompletados = 0;
    desafioActual = 1;
    palabrasUsadasEnMision = [];
    historiaMisionPendiente = true;
    maximoEscenarioDesbloqueado = Math.max(maximoEscenarioDesbloqueado, 4);
    guardarProgreso();
    void iniciarMisionAventura({ presentarMision: true }).then(() => mostrarHistoriaMision({ misionYaCargada: true }));
    return;
  }

  if (mundoDosCompletado && escenarioActual === 1) {
    escenarioActual = 2;
    misionActual = 0;
    desafioActual = 1;
    desafiosCompletados = 0;
    palabrasUsadasEnMision = [];
    historiaMisionPendiente = false;
    maximoEscenarioDesbloqueado = Math.max(maximoEscenarioDesbloqueado, 2);
    guardarProgreso();
    void iniciarMisionAventura().then(() => {
      mostrarHistoriaMision({ misionYaCargada: true });
    });
    return;
  }

  if (historiaMisionPendiente) {
    mostrarHistoriaMision();
    return;
  }

  void iniciarMisionAventura();
}

async function entrarAlMundoHielo() {
  escenarioActual = 3;
  misionActual = 0;
  desafioActual = 1;
  desafiosCompletados = 0;
  palabrasUsadasEnMision = [];
  historiaMisionPendiente = false;
  maximoEscenarioDesbloqueado = Math.max(maximoEscenarioDesbloqueado, 3);
  guardarProgreso();
  await precargarRecursosCriticosMision();
  await reproducirIntroduccionMundoHielo();
  await iniciarMisionAventura({ presentarMision: true });
  mostrarHistoriaMision({ misionYaCargada: true });
}

btnSiguiente.addEventListener("click", continuarAventura);

let guardandoTrajeVersus = false;
function seleccionarPersonajeVersus(personaje) {
  if(guardandoTrajeVersus)return;
  if (!personajesVersus[personaje] || !personajeDisponibleVersus(personaje)) return;
  personajeJugadorVersus = personaje;
  OnlineUI.text(document.getElementById('seleccionAleatoriaEstado'), '');
  tarjetasPersonajesVersus.forEach((tarjeta) => {
    const seleccionada = tarjeta.dataset.personaje === personaje;
    tarjeta.classList.toggle("seleccionada", seleccionada);
    tarjeta.setAttribute("aria-checked", `${seleccionada}`);
  });
  OnlineUI.text(btnConfirmarPersonajeVersus, `Luchar con ${personajesVersus[personaje].nombre}`);
  actualizarSelectorTrajeVersus();
}

function actualizarSelectorTrajeVersus() {
  document.getElementById('trajePruebaAtacante').value = trajesPruebaVersus.jugador[personajeJugadorVersus] || 'equipado';
  document.getElementById('btnPersonajeAleatorio').disabled = btnConfirmarPersonajeVersus.disabled;
  const panel = document.getElementById('selectorTrajesDuelo');
  if (!panel || !globalThis.CosmeticStore) return;
  const opciones = document.getElementById('opcionesTrajesDuelo');
  try {
    const state = CosmeticStore.read();
    const pruebaAutor = modoPruebasActivo && herramientasAutorDisponibles && (modoArcadeActivo || adaptadorSalasVersus.proveedor !== 'supabase');
    const comprados = CosmeticStore.catalog.filter(item => item.character === personajeJugadorVersus && (state.owned.includes(item.id) || pruebaAutor));
    const premios = pruebaAutor ? [] : (globalThis.TowerRewards?.catalog||[]).filter(item=>item.character===personajeJugadorVersus&&TowerRewards.owns(item.id)).map(item=>({...item,tower:true}));
    const disponibles = [...comprados,...premios];
    const elegido = pruebaAutor ? trajePersonajeVersus(personajeVersusUno, personajeJugadorVersus) : state.equipped[personajeJugadorVersus]==='aren-union'?'aren-union':globalThis.TowerRewards?.equipped(personajeJugadorVersus)||state.equipped[personajeJugadorVersus]||null;
    panel.querySelector('legend').textContent = pruebaAutor ? 'Elegí tu traje · Prueba de desarrollador' : modoArcadeActivo ? 'Elegí tu traje para la torre' : 'Elegí tu traje';
    panel.hidden = disponibles.length === 0;
    const trajes = [{id: null, name: 'Original'}, ...disponibles];
    document.getElementById('tituloElegirTraje').textContent = `Elegí el traje de ${personajesVersus[personajeJugadorVersus].nombre}`;
    document.getElementById('detalleElegirTraje').textContent = pruebaAutor ? 'Modo Pruebas: probá ambos sin gastar monedas.' : 'Elegí el original o uno de tus trajes comprados o ganados en Torre.';
    for (const contenedor of [opciones, document.getElementById('opcionesTrajesAntesDuelo')]) contenedor.replaceChildren(...trajes.map(item => {
      const button = document.createElement('button');
      button.type = 'button';
      button.disabled = btnConfirmarPersonajeVersus.disabled || guardandoTrajeVersus;
      button.dataset.costume = item.id || 'original';
      button.setAttribute('aria-pressed', String(elegido === item.id));
      const img = document.createElement('img');
      img.src = item.tower ? item.assets.base : item.id ? CosmeticStore.previewAsset(item.id) : personajesVersus[personajeJugadorVersus].base;
      img.alt = '';
      const nombre = document.createElement('span');
      nombre.textContent = item.name;
      button.append(img, nombre);
      button.addEventListener('click',()=>{void elegirTrajeSeleccionVersus(item,pruebaAutor);});
      return button;
    }));
  } catch (error) {
    panel.hidden = true;
    estadoPersonajePropioVersus.textContent = error.message;
  }
}
async function elegirTrajeSeleccionVersus(item,pruebaAutor){
  if(btnConfirmarPersonajeVersus.disabled||guardandoTrajeVersus)return;
  const character=personajeJugadorVersus,owner=CosmeticStore.read().accountId;
  const informar=texto=>{estadoPersonajePropioVersus.textContent=texto;document.getElementById('estadoElegirTraje').textContent=texto;};
  const vigente=()=>{if(owner!==CosmeticStore.read().accountId||character!==personajeJugadorVersus)throw Error('La cuenta o el personaje cambió. Volvé a elegir el traje.');};
  guardandoTrajeVersus=true;btnConfirmarPersonajeVersus.disabled=true;actualizarSelectorTrajeVersus();
  informar('Guardando traje…');
  try{
    if(pruebaAutor&&modoArcadeActivo)trajesPruebaArcade[character]=item.id;
    else if(pruebaAutor)trajesPruebaVersus.jugador[character]=item.id==='aren-union'?'union':item.id?'nuevo':'original';
    else if(item.tower){
      if(CosmeticStore.read().equipmentDirty)await GameWallet.sync();vigente();
      await TowerRewards.equip('costume',item.id,character);vigente();
    }else{
      if(!globalThis.AccountRuntimeV3?.installed&&globalThis.TowerRewards?.read().selectedCostumes[character])await TowerRewards.equip('costume',null,character);
      vigente();await CosmeticStore.equip(character,item.id);
    }
    window.dispatchEvent(new Event('costume-equipped'));
    informar('Traje seleccionado.');
  }catch(error){informar(/TOWER_UNION_ACTIVE/.test(error.message)?'Elegí primero Original para salir de Aren Unión.':/cuenta|sesión/i.test(error.message)?'No se pudo confirmar tu cuenta. Abrí Mi perfil y volvé a intentarlo.':'No se pudo guardar el traje. Revisá tu conexión y volvé a intentarlo.');}
  finally{guardandoTrajeVersus=false;if(owner===CosmeticStore.read().accountId&&character===personajeJugadorVersus)btnConfirmarPersonajeVersus.disabled=false;actualizarSelectorTrajeVersus();}
}
window.addEventListener('costume-equipped', actualizarSelectorTrajeVersus);
window.addEventListener('tower-rewards-updated',()=>{actualizarSelectorTrajeVersus();refrescarTrajesVersus();});
window.addEventListener('online',actualizarSelectorTrajeVersus);
window.addEventListener('offline',actualizarSelectorTrajeVersus);
function abrirTrajesAntesDuelo() {
  if (btnConfirmarPersonajeVersus.disabled || document.getElementById('selectorTrajesDuelo').hidden) return;
  const dialogo = document.getElementById('elegirTrajeAntesDuelo');
  if(!guardandoTrajeVersus)document.getElementById('estadoElegirTraje').textContent='';
  if (!dialogo.open) dialogo.showModal();
}
document.getElementById('confirmarTrajeAntesDuelo').addEventListener('click', () => document.getElementById('elegirTrajeAntesDuelo').close());

function cargarPersonajesDesbloqueados() {
 if(globalThis.AdventureAccountV2?.installed)return;
  try {
    const personajes = JSON.parse(
      localStorage.getItem(clavePersonajesDesbloqueados) || "[]",
    );
    guardianaDesbloqueada = Array.isArray(personajes) && personajes.includes("guardiana");
    magoDesbloqueado = Array.isArray(personajes) && personajes.includes("mago");
    dragonDesbloqueado = Array.isArray(personajes) && personajes.includes("dragon");
    nivorDesbloqueado = Array.isArray(personajes) && personajes.includes("dragon_hielo");
    azrakDesbloqueado = Array.isArray(personajes) && personajes.includes("azrak");
  } catch {
    guardianaDesbloqueada = false;
    magoDesbloqueado = false;
    dragonDesbloqueado = false;
    nivorDesbloqueado = false;
    azrakDesbloqueado = false;
  }
}

function personajeEnPruebaTorre(personaje) {
  return modoArcadeActivo && adaptadorSalasVersus === adaptadorLocalSalasVersus
    && !partidaOnlineVersus && !partidaOnlineIniciada
    && Boolean(globalThis.TowerOutfitPreview?.asset(personaje));
}

function personajeDisponibleVersus(personaje) {
 if(globalThis.AdventureAccountV2?.installed&&["guardiana","mago","dragon","dragon_hielo","azrak"].includes(personaje))return AdventureAccountV2.owns(personaje);
  if (modoPruebasActivo) return true;
  if (personajeEnPruebaTorre(personaje)) return true;
  if (globalThis.CharacterStore?.catalog.some(item=>item.id===personaje)) return CharacterStore.owns(personaje);
  if (personaje === "guardiana") return guardianaDesbloqueada;
  if (personaje === "mago") return magoDesbloqueado;
  if (personaje === "dragon") return dragonDesbloqueado;
  if (personaje === "dragon_hielo") return nivorDesbloqueado;
  if (personaje === "azrak") return azrakDesbloqueado;
  return personaje === "explorador";
}

function guardarPersonajeDesbloqueado(personaje) {
 if(globalThis.AdventureAccountV2?.installed)return;
  if (modoPruebasActivo || globalThis.AventuraMapa?.repeticion) return;
  try {
    const personajes = JSON.parse(
      localStorage.getItem(clavePersonajesDesbloqueados) || "[]",
    );
    const desbloqueados = new Set(Array.isArray(personajes) ? personajes : []);
    desbloqueados.add(personaje);
    localStorage.setItem(
      clavePersonajesDesbloqueados,
      JSON.stringify([...desbloqueados]),
    );
  } catch {
    // El personaje permanece desbloqueado durante la sesión actual.
  }
}

function guardarDesbloqueoGuardiana() {
  guardianaDesbloqueada = true;
  guardarPersonajeDesbloqueado("guardiana");
}

function guardarDesbloqueoMago() {
  magoDesbloqueado = true;
  guardarPersonajeDesbloqueado("mago");
}

function guardarDesbloqueoAzrak() {
  if (modoPruebasActivo || globalThis.AventuraMapa?.repeticion) return;
  azrakDesbloqueado = true;
  guardarPersonajeDesbloqueado("azrak");
}

function guardarDesbloqueoNivor() {
  nivorDesbloqueado = true;
  guardarPersonajeDesbloqueado("dragon_hielo");
}

function actualizarDisponibilidadPersonajesVersus({ seleccionBloqueada = false } = {}) {
  tarjetasPersonajesVersus.forEach((tarjeta) => {
    const disponible = personajeDisponibleVersus(tarjeta.dataset.personaje);
    const estado = tarjeta.querySelector(".estado-personaje-versus");
    tarjeta.classList.toggle("bloqueada", !disponible);
    tarjeta.disabled = seleccionBloqueada || !disponible;
    tarjeta.setAttribute("aria-disabled", `${seleccionBloqueada || !disponible}`);
    if (estado) {
      const mundoRequerido = tarjeta.dataset.personaje === "azrak"
        ? 5
        : tarjeta.dataset.personaje === "dragon_hielo"
        ? 4
        : tarjeta.dataset.personaje === "dragon"
          ? 3
        : tarjeta.dataset.personaje === "mago"
          ? 2
          : 1;
      const paid=globalThis.CharacterStore?.catalog.find(item=>item.id===tarjeta.dataset.personaje);
      if(personajeEnPruebaTorre(tarjeta.dataset.personaje)){estado.textContent=({es:'PRUEBA TEMPORAL',en:'TEMPORARY PLAYTEST','pt-BR':'TESTE TEMPORÁRIO'}[I18n.language]||'PRUEBA TEMPORAL');return;}
      if(paid&&!disponible){estado.textContent=({es:'TIENDA · {n} MONEDAS',en:'SHOP · {n} COINS','pt-BR':'LOJA · {n} MOEDAS'}[I18n.language]||'TIENDA · {n} MONEDAS').replace('{n}',paid.price);return;}
      OnlineUI.text(estado, disponible
        ? "DISPONIBLE"
        : `COMPLETÁ EL MUNDO ${mundoRequerido}`);
    }
  });

  if (!personajeDisponibleVersus(personajeJugadorVersus)) {
    personajeJugadorVersus = "explorador";
  }
}

window.addEventListener('characters-updated',()=>{
  if(pantallaSeleccionPersonajeVersus.classList.contains('oculto'))return;
  actualizarDisponibilidadPersonajesVersus({seleccionBloqueada:btnConfirmarPersonajeVersus.disabled});
  seleccionarPersonajeVersus(personajeJugadorVersus);
});
function abrirSeleccionPersonajeVersus() {
  if(!modoPruebasActivo&&navigator.onLine&&CosmeticStore.read().accountId)void CharacterStore.sync().catch(()=>{});
  actualizarDisponibilidadPersonajesVersus();
  seleccionarPersonajeVersus(personajeJugadorVersus);
  OnlineUI.text(etiquetaSeleccionPersonajeVersus, modoArcadeActivo
    ? "ELEGÍ A TU CAMPEÓN PARA LA TORRE"
    : "ELIGE A TU CAMPEÓN");
  OnlineUI.text(tituloSeleccionPersonajeVersus, modoArcadeActivo
    ? "Selección del modo Arcade"
    : "Selección de personaje");
  OnlineUI.text(detalleSeleccionPersonajeVersus, modoPruebasActivo
    ? "Modo Pruebas: todos los personajes están disponibles."
    : modoArcadeActivo
      ? "Tu personaje se enfrentará a ocho rivales controlados por la máquina."
      : "La Guardiana se desbloquea al completar el Mundo 1.");
  mostrarPantalla(pantallaSeleccionPersonajeVersus);
  if (modoArcadeActivo) {
    btnConfirmarPersonajeVersus.disabled = false;
    actualizarDisponibilidadPersonajesVersus();
    actualizarSelectorTrajeVersus();
    estadoPersonajePropioVersus.className = "";
    OnlineUI.text(estadoPersonajePropioVersus, "Elegí con quién subirás la torre.");
    estadoPersonajeRivalVersus.className = "listo";
    OnlineUI.text(estadoPersonajeRivalVersus, "La máquina ya preparó a tus rivales.");
  } else {
    actualizarSeleccionPersonajeRemota(adaptadorSalasVersus.obtenerSala());
  }
}

function obtenerClaveProgresoArcade() {
  return `progresoArcadeAventuraGA:${personajeJugadorVersus}`;
}

function leerProgresoArcade() {
  if(torreUsaProgresoServidor())return Math.max(0,Math.min(10,Number(progresoServidorTorre.completed[personajeJugadorVersus])||0));
  if (personajeEnPruebaTorre(personajeJugadorVersus)) return 0;
  try {
    return Math.max(0, Number.parseInt(localStorage.getItem(obtenerClaveProgresoArcade()), 10) || 0);
  } catch {
    return 0;
  }
}

function guardarProgresoArcade(pisosSuperados) {
  if(torreUsaProgresoServidor()){
    if(!torreEnCurso)return;
    progresoServidorTorre=torreAutoritativa.progress();
    pisosDesbloqueadosArcade=leerProgresoArcade();return;
  }
  pisosDesbloqueadosArcade = Math.max(pisosDesbloqueadosArcade, pisosSuperados);
  // Practice is session-only. Historical local progress is never rewritten.
}

function crearOrdenRivalesArcade() {
  const ordenBase = [
    "explorador", "mago", "guardiana", "dragon", "hombre_lobo",
    "guardian_alba", "dragon_hielo", "kalamo", "kairos", "t_shadow", "azrak",
  ].filter((personaje) => personaje !== personajeJugadorVersus);
  const jefe = ordenBase.includes("azrak") ? "azrak" : "t_shadow";
  return [...ordenBase.filter((personaje) => personaje !== jefe), jefe];
}

function obtenerDificultadArcade(indice) {
  if (indice >= rivalesTorreArcade.length - 1) return "JEFE FINAL";
  if (indice >= 5) return "ÉLITE";
  if (indice >= 2) return "GUERRERO";
  return "APRENDIZ";
}

function renderizarTorreArcade() {
  const total = rivalesTorreArcade.length;
  const torreCompletada = pisosDesbloqueadosArcade >= total;
  pisosArcade.replaceChildren();
  [...rivalesTorreArcade].reverse().forEach((personaje, indiceInvertido) => {
    const indice = total - 1 - indiceInvertido;
    const rival = personajesVersus[personaje];
    const piso = document.createElement("li");
    const disponible = indice <= pisosDesbloqueadosArcade;
    piso.className = indice < pisosDesbloqueadosArcade ? "superado" : disponible ? "" : "bloqueado";
    piso.classList.toggle("actual", indice === pisoActualArcade);
    piso.setAttribute("role", "button");
    piso.tabIndex = disponible ? 0 : -1;
    piso.setAttribute("aria-disabled", String(!disponible));
    piso.setAttribute("aria-pressed", String(indice === pisoActualArcade));
    GameUI.attribute(piso,"aria-label",GameUI.key("adventure.controls.floorLabel",{floor:indice+1,name:rival.nombre,locked:disponible?"":GameUI.key("adventure.controls.locked")}));
    const seleccionar = () => {
      if (!disponible) return;
      pisoActualArcade = indice;
      renderizarTorreArcade();
      pisosArcade.children[total - 1 - indice]?.focus({ preventScroll: true });
    };
    piso.addEventListener("click", seleccionar);
    piso.addEventListener("keydown", (evento) => {
      if (evento.key !== "Enter" && evento.key !== " ") return;
      evento.preventDefault();
      seleccionar();
    });
    piso.innerHTML = `
      <span>${indice + 1}</span>
      <img src="${rival.base}" alt="">
      <strong>${rival.nombre}</strong>
      <small>${indice < pisosDesbloqueadosArcade ? "SUPERADO" : obtenerDificultadArcade(indice)}</small>
    `;
    GameUI.text(piso.querySelector("small"),GameUI.key("adventure.controls.tiers."+(indice<pisosDesbloqueadosArcade?"cleared":indice===total-1?"boss":indice>=5?"elite":indice>=2?"warrior":"apprentice")));
    pisosArcade.appendChild(piso);
  });

  const personajeRival = rivalesTorreArcade[pisoActualArcade];
  const rival = personajesVersus[personajeRival];
  const habilidad = habilidadesVersus[personajeRival];
  GameUI.text(etiquetaPisoArcade,GameUI.key("adventure.controls.floor",{floor:pisoActualArcade+1,total}));
  imagenRivalArcade.src = rival.base;
  GameUI.attribute(imagenRivalArcade,"alt",GameUI.key("adventure.controls.rival",{name:rival.nombre,floor:pisoActualArcade+1}));
  nombreRivalArcade.textContent = rival.nombre;
  GameUI.text(habilidadRivalArcade,GameUI.key("adventure.controls.ability",{name:habilidad.nombre}));
  GameUI.text(dificultadArcade,GameUI.key("adventure.controls.tiers."+(pisoActualArcade===total-1?"boss":pisoActualArcade>=5?"elite":pisoActualArcade>=2?"warrior":"apprentice")));
  GameUI.text(estadoArcade,GameUI.key(torreCompletada?"adventure.controls.towerDone":"adventure.controls.progress",{done:pisosDesbloqueadosArcade,total}));
  GameUI.text(btnCombatirArcade,GameUI.key(pisoActualArcade<pisosDesbloqueadosArcade?"adventure.controls.fightAgain":"adventure.controls.fight"));
  requestAnimationFrame(()=>{if(pantallaArcade.classList.contains('activa'))pisosArcade.querySelector('.actual')?.scrollIntoView({block:'nearest',inline:'nearest'});});
}

function abrirTorreArcade() {
  detenerRondaVersus();
  cancelarCinematicaFinalVersus();
  resultadoRondaVersus.classList.add("oculto");
  renderizarTorreArcade();
  mostrarPantalla(pantallaArcade);
}

function iniciarModoArcade() {
  reproducirSonidoComenzarAventura();
  cancelarSecuenciaNarrativaActual();
  detenerSonidos();
  modoArcadeActivo = true;
  cancelarSuscripcionPartidaVersus?.();
  cancelarSuscripcionPartidaVersus = null;
  adaptadorSalasVersus = adaptadorLocalSalasVersus;
  partidaOnlineVersus = null;
  partidaOnlineIniciada = false;
  abrirSeleccionPersonajeVersus();
}

async function confirmarCuentaTorre() {
  if(modoPruebasActivo||globalThis.TowerOutfitPreview?.selection()||!navigator.onLine)return;
  const local=adaptadorSalasVersus===adaptadorLocalSalasVersus;
  try{
    await globalThis.AventuraShop?.connect();
    if(!CosmeticStore.read().accountId)throw Error('Tower account not ready');
  }finally{
    // Account loading must not switch the Tower's local opponent to online play.
    if(local&&modoArcadeActivo&&!partidaOnlineVersus)adaptadorSalasVersus=adaptadorLocalSalasVersus;
  }
}

let preparandoCuentaTorre=false;
async function prepararRecorridoArcade() {
  if(preparandoCuentaTorre)return;
  preparandoCuentaTorre=true;btnConfirmarPersonajeVersus.disabled=true;
  const character=personajeJugadorVersus;
  try{
    if(navigator.onLine&&!modoPruebasActivo&&!globalThis.TowerOutfitPreview?.selection())
      OnlineUI.text(estadoPersonajePropioVersus,mensajeTorre('checkingAccount'));
    await confirmarCuentaTorre();
    if(!modoArcadeActivo||character!==personajeJugadorVersus)return;
    const owner=CosmeticStore.read().accountId;
    if(torreAutoritativa&&owner&&!modoPruebasActivo&&!globalThis.TowerOutfitPreview?.selection()){
      const server=await torreAutoritativa.refresh();
      if(!modoArcadeActivo||owner!==CosmeticStore.read().accountId||character!==personajeJugadorVersus)return;
      progresoServidorTorre=server;
    }else progresoServidorTorre=null;
    rivalesTorreArcade = crearOrdenRivalesArcade();
    pisosDesbloqueadosArcade = Math.min(leerProgresoArcade(), rivalesTorreArcade.length);
    pisoActualArcade = Math.min(pisosDesbloqueadosArcade, rivalesTorreArcade.length - 1);
    ultimoResultadoArcade = "";
    abrirTorreArcade();
    informarTorre(torreUsaProgresoServidor()?'verifiedProgress':motivoPracticaTorre());
  }catch{
    if(modoArcadeActivo&&character===personajeJugadorVersus)
      OnlineUI.text(estadoPersonajePropioVersus,mensajeTorre('accountWaiting'));
  }finally{preparandoCuentaTorre=false;btnConfirmarPersonajeVersus.disabled=false;}
}

function motivoPracticaTorre(){
  return modoPruebasActivo?'testPractice':globalThis.TowerOutfitPreview?.selection()?'previewPractice':'practice';
}

function salirModoArcade() {
  torreEnCurso=false;detenerRelojTorre();torreAutoritativa?.stop();
  detenerRondaVersus();
  cancelarCinematicaFinalVersus();
  modoArcadeActivo = false;
  ultimoResultadoArcade = "";
  mostrarPantalla(pantallaMenu);
}

const claveTutorialVersusVisto = "tutorialVersusVistoAventuraGA";
const tutorialCombateVersus = {
  activo: false, ocupado: false, completado: false, explicando: false, letras: [],
  sesion: 0, temporizadores: new Set(), respaldo: null,
};
const pasosTutorialVersus = [
  { titulo: "Completá la palabra", descripcion: "Jugás con la Guardiana. G, T y O ya están descubiertas y sumaron 3 de carga. Cada palabra terminada le quita un corazón al rival.", accion: "Tocá la A en el teclado de combate.", letras: ["A"] },
  { titulo: "Cuidá tus intentos", descripcion: "Ahora buscás PERRO. Una letra incorrecta consume un intento, pero todavía conservás tu corazón.", accion: "Probá la X y mirá tus intentos.", letras: ["X"] },
  { titulo: "Cuando se agotan los intentos", descripcion: "Quedan cinco intentos. Probá las letras marcadas: al agotarlos perdés un corazón y se agrega una palabra aleatoria de la misma temática.", accion: "Probá B, C, D, F y H, de a una.", letras: ["B", "C", "D", "F", "H"] },
  { titulo: "Cargá tu habilidad", descripcion: "Buscá LORO. Cada letra descubierta suma carga; la O aparece dos veces. Con esta palabra vas a llegar a 8/8.", accion: "Tocá L, O y R para llenar la barra.", letras: ["L", "O", "R"] },
  { titulo: "Lanzá tu habilidad", descripcion: "Enredo de raíces está listo. Usalo y mirá la animación y la ventana del teclado rival: sus teclas quedan atrapadas.", accion: "Tocá Enredo de raíces en el combate.", habilidad: true },
  { titulo: "Ahora la recibís vos", descripcion: "Zafir va a lanzar Caos arcano. Mirá cómo viaja su habilidad y cambia de lugar las teclas de tu pantalla.", accion: "El rival espera hasta que estés listo.", rival: true },
  { titulo: "Jugá con el efecto recibido", descripcion: "Pausamos el efecto para que puedas observarlo. Las teclas cambiaron de lugar, pero mantienen sus letras. En una partida el efecto dura 5 segundos.", accion: "Encontrá y tocá la O en el teclado desordenado.", letras: ["O"] },
  { titulo: "Ganemos el combate", descripcion: "Adelantamos la práctica al último corazón del rival. Completá TIGRE para ver el ataque final y la cinemática de victoria de la Guardiana.", accion: "Tocá la E para ganar.", letras: ["E"] },
];

function tutorialVersusYaVisto() {
  try { return localStorage.getItem(claveTutorialVersusVisto) === "1"; } catch { return false; }
}
function guardarTutorialVersusVisto() {
  try { localStorage.setItem(claveTutorialVersusVisto, "1"); } catch { /* Práctica sin persistencia. */ }
}
function programarTutorialVersus(accion, demora) {
  const sesion = tutorialCombateVersus.sesion;
  const id = setTimeout(() => {
    tutorialCombateVersus.temporizadores.delete(id);
    if (tutorialCombateVersus.activo && sesion === tutorialCombateVersus.sesion) accion();
  }, demora);
  tutorialCombateVersus.temporizadores.add(id);
}
function actualizarControlesTutorialVersus() {
  if (!tutorialCombateVersus.activo) return;
  const esperando = !tutorialCombateVersus.explicando && !tutorialCombateVersus.ocupado && !tutorialCombateVersus.completado;
  tecladoVersus.querySelectorAll("button").forEach((boton) => {
    const habilitada = esperando && boton.textContent === tutorialCombateVersus.letras[0];
    boton.disabled = !habilitada;
    boton.classList.toggle("objetivo-tutorial", habilitada);
  });
  const habilidad = esperando && Boolean(pasosTutorialVersus[pasoActualTutorialVersus].habilidad);
  btnHabilidadVersus.disabled = !habilidad;
  btnHabilidadVersus.classList.toggle("objetivo-tutorial", habilidad);
}
function pausarCombateTutorialVersus() {
  pantallaVersus.classList.add("tutorial-pausado");
  // Conservar la muestra del efecto hasta que el usuario continúe.
  if (temporizadorVistaImpactoRivalVersus) clearTimeout(temporizadorVistaImpactoRivalVersus);
  temporizadorVistaImpactoRivalVersus = null;
  if (demoVersus.temporizadorEfectoHabilidad) clearTimeout(demoVersus.temporizadorEfectoHabilidad);
  demoVersus.temporizadorEfectoHabilidad = null;
  detenerCaosContinuoTecladoVersus();
}
function mostrarCartelTutorialVersus(visible) {
  tutorialCombateVersus.explicando = visible;
  modalTutorialVersus.classList.toggle("oculto", !visible);
  modalTutorialVersus.setAttribute("aria-modal", String(visible));
  pantallaVersus.inert = visible;
}
function completarAccionPasoTutorialVersus() {
  tutorialCombateVersus.ocupado = false;
  tutorialCombateVersus.completado = true;
  mostrarCartelTutorialVersus(true);
  btnSiguienteTutorialVersus.textContent = pasoActualTutorialVersus === 7 ? "Terminar tutorial" : "Continuar";
  pausarCombateTutorialVersus();
  btnSiguienteTutorialVersus.disabled = false;
  accionPasoTutorialVersus.textContent = pasoActualTutorialVersus === 7
    ? "¡Ganaste! Ya probaste letras, ataques y habilidades en ambos sentidos."
    : "Combate en pausa. Mirá el resultado y continuá cuando quieras.";
  accionPasoTutorialVersus.classList.add("completada");
  actualizarControlesTutorialVersus();
  btnSiguienteTutorialVersus.focus({ preventScroll: true });
}
function renderizarPasoTutorialVersus() {
  const paso = pasosTutorialVersus[pasoActualTutorialVersus];
  tutorialCombateVersus.letras = [...PuzzleLessons.tutorial[contextoPalabrasCombate.language].actions[pasoActualTutorialVersus]];
  tutorialCombateVersus.ocupado = false;
  tutorialCombateVersus.completado = false;
  progresoTutorialVersus.textContent = "PRÁCTICA · A TU RITMO";
  numeroPasoTutorialVersus.textContent = `PASO ${pasoActualTutorialVersus + 1} DE ${pasosTutorialVersus.length}`;
  GameUI.text(tituloPasoTutorialVersus, GameUI.key(`adventure.lessons.tutorial.steps.s${pasoActualTutorialVersus}.title`));
  GameUI.text(descripcionPasoTutorialVersus, GameUI.key(`adventure.lessons.tutorial.steps.s${pasoActualTutorialVersus}.description`));
  GameUI.text(accionPasoTutorialVersus, GameUI.key(`adventure.lessons.tutorial.steps.s${pasoActualTutorialVersus}.action`));
  accionPasoTutorialVersus.classList.remove("completada");
  mostrarCartelTutorialVersus(true);
  btnSiguienteTutorialVersus.disabled = false;
  btnSiguienteTutorialVersus.textContent = "Continuar";
  if (pasoActualTutorialVersus !== 6) {
    limpiarEfectoVisualHabilidadVersus();
    ocultarVistaImpactoRivalVersus();
  }
  if (pasoActualTutorialVersus === 7) {
    const palabraFinal = PuzzleLessons.tutorial[contextoPalabrasCombate.language].words[4];
    demoVersus.palabrasJugador[demoVersus.indiceJugador] = palabraFinal;
    demoVersus.letrasJugador = new Set(["T", "I", "G", "R"]);
    demoVersus.vidasRival = 1;
    actualizarVidasVersus();
    actualizarProgresosVersus();
  }
  pausarCombateTutorialVersus();
  actualizarControlesTutorialVersus();
  btnSiguienteTutorialVersus.focus({ preventScroll: true });
}
function comenzarTutorialVersus() {
  if (tutorialCombateVersus.activo) return;
  tutorialCombateVersus.respaldo = {
    jugador: personajeJugadorVersus, rival: personajeRivalVersus,
    arcade: modoArcadeActivo, tema: tematicaVersus.value,
    palabras: palabrasSecretasVersus, contexto: contextoPalabrasCombate,
    demo: Object.fromEntries(Object.entries(demoVersus).map(([clave, valor]) =>
      [clave, valor instanceof Set ? new Set(valor) : Array.isArray(valor) ? [...valor] : valor])),
    pantalla: document.querySelector(".pantalla.activa"),
  };
  finalizarContextoPalabras();
  tutorialCombateVersus.activo = true;
  tutorialCombateVersus.sesion += 1;
  modoArcadeActivo = false;
  personajeJugadorVersus = "guardiana";
  personajeRivalVersus = "mago";
  const idiomaLeccion = obtenerBancosVersusIdioma(I18n.language) ? I18n.language : 'es';
  const leccion = PuzzleLessons.tutorial[idiomaLeccion];
  palabrasSecretasVersus = [...leccion.words];
  tematicaVersus.value = "animales";
  crearTecladoVersus();
  prepararDueloVersus({ comenzarRonda: false });
  demoVersus.tematicaParaJugador = "animales";
  demoVersus.palabrasJugador = [...palabrasSecretasVersus];
  demoVersus.letrasJugador = new Set(leccion.initial);
  demoVersus.cargaHabilidadJugador = leccion.initial.length;
  actualizarPanelHabilidadVersus(leccion.initial.length);
  actualizarProgresosVersus();
  document.querySelector(".versus-jugador-uno .versus-etiqueta").textContent = "VOS · GUARDIANA";
  document.querySelector(".versus-jugador-dos .versus-etiqueta").textContent = "RIVAL · ZAFIR";
  mostrarEstadoProgresoVersus(document.getElementById("estadoProgresoDos"), "Rival en pausa");
  document.body.classList.add("tutorial-combate-real");
  modalTutorialVersus.classList.add("guia-en-arena");
  modalTutorialVersus.setAttribute("aria-modal", "false");
  modalTutorialVersus.setAttribute("aria-labelledby", "tituloPasoTutorialVersus");
  bienvenidaTutorialVersus.classList.add("oculto");
  pasoTutorialVersus.classList.remove("oculto");
  mostrarPantalla(pantallaVersus);
  pasoActualTutorialVersus = 0;
  renderizarPasoTutorialVersus();
}
function abrirTutorialVersus({ mostrarBienvenida = false, alCerrar = null } = {}) {
  if (tutorialCombateVersus.activo) return;
  accionPosteriorTutorialVersus = alCerrar;
  document.body.appendChild(modalTutorialVersus);
  modalTutorialVersus.classList.remove("oculto");
  modalTutorialVersus.setAttribute("aria-modal", "true");
  modalTutorialVersus.setAttribute("aria-labelledby", "tituloTutorialVersus");
  bienvenidaTutorialVersus.classList.toggle("oculto", !mostrarBienvenida);
  pasoTutorialVersus.classList.toggle("oculto", mostrarBienvenida);
  if (!mostrarBienvenida) comenzarTutorialVersus();
  else btnComenzarTutorialVersus.focus();
}
function cerrarTutorialVersus({ recordar = false } = {}) {
  if (recordar) guardarTutorialVersusVisto();
  const respaldo = tutorialCombateVersus.respaldo;
  mostrarCartelTutorialVersus(false);
  tutorialCombateVersus.activo = false;
  tutorialCombateVersus.sesion += 1;
  tutorialCombateVersus.temporizadores.forEach(clearTimeout);
  tutorialCombateVersus.temporizadores.clear();
  if (respaldo) {
    const resolverFinal = demoVersus.resolverCinematica;
    const resolverAnuncio = demoVersus.resolverAnuncioFin;
    cancelarCinematicaFinalVersus();
    resolverFinal?.();
    resolverAnuncio?.();
    detenerRondaVersus();
    ocultarRevelacionesPalabrasVersus();
    ocultarVistaImpactoRivalVersus();
    resultadoRondaVersus.classList.add("oculto");
    avisoAvanceVersus.classList.add("oculto");
    personajeJugadorVersus = respaldo.jugador;
    personajeRivalVersus = respaldo.rival;
    modoArcadeActivo = respaldo.arcade;
    palabrasSecretasVersus = respaldo.palabras;
    tematicaVersus.value = respaldo.tema;
    finalizarContextoPalabras();
    if (respaldo.contexto) {
      contextoPalabrasCombate = respaldo.contexto;
      motorPalabrasCombate = VersusEngine.paraIdioma(respaldo.contexto.language);
      filasTeclado = respaldo.contexto.rules.rows;
      liberarIdiomaCombate = I18n.lockLanguage();
      tecladoVersus.replaceChildren();miniTecladoRivalVersus.replaceChildren();
      crearTecladoVersus();crearMiniTecladoRivalVersus();
      tecladoVersus.dataset.alfabeto = filasTeclado.flat().join('');
    }
    Object.assign(demoVersus, respaldo.demo);
    configurarPersonajesCombateVersus();
    tutorialCombateVersus.respaldo = null;
  }
  pantallaVersus.classList.remove("tutorial-pausado");
  tecladoVersus.querySelectorAll(".objetivo-tutorial").forEach(b => b.classList.remove("objetivo-tutorial"));
  btnHabilidadVersus.classList.remove("objetivo-tutorial");
  document.body.classList.remove("tutorial-combate-real");
  modalTutorialVersus.classList.remove("guia-en-arena");
  modalTutorialVersus.classList.add("oculto");
  const continuar = accionPosteriorTutorialVersus;
  accionPosteriorTutorialVersus = null;
  if (respaldo) mostrarPantalla(respaldo.pantalla || pantallaMenu);
  if (continuar) continuar();
  else if (pantallaSalaVersus.classList.contains('activa')) btnTutorialVersus.focus();
  else btnVersus.focus();
}
function jugarLetraTutorialVersus(letra, boton) {
  if (tutorialCombateVersus.explicando || boton.disabled || tutorialCombateVersus.ocupado || tutorialCombateVersus.completado || letra !== tutorialCombateVersus.letras[0]) return;
  tutorialCombateVersus.letras.shift();
  pantallaVersus.classList.remove("tutorial-pausado");
  jugarLetraDemoVersus(letra, boton);
  if (pasoActualTutorialVersus === 7) return;
  if (!tutorialCombateVersus.letras.length) {
    tutorialCombateVersus.ocupado = true;
    accionPasoTutorialVersus.textContent = "Mirá lo que pasa en la arena…";
    programarTutorialVersus(completarAccionPasoTutorialVersus, [0, 2, 3].includes(pasoActualTutorialVersus) ? 2300 : 500);
  } else {
    accionPasoTutorialVersus.textContent = `Ahora tocá la ${tutorialCombateVersus.letras[0]}.`;
  }
  actualizarControlesTutorialVersus();
}
function lanzarHabilidadTutorialVersus(desdeRival = false) {
  if (tutorialCombateVersus.explicando || tutorialCombateVersus.ocupado || tutorialCombateVersus.completado) return;
  tutorialCombateVersus.ocupado = true;
  pantallaVersus.classList.remove("tutorial-pausado");
  btnSiguienteTutorialVersus.disabled = true;
  accionPasoTutorialVersus.textContent = "Mirá el lanzamiento y el efecto en el teclado…";
  if (desdeRival) {
    demoVersus.cargaHabilidadRival = letrasParaHabilidadVersus;
    activarHabilidadRivalLocalVersus();
  } else activarHabilidadLocalVersus();
  actualizarControlesTutorialVersus();
  programarTutorialVersus(() => {
    completarAccionPasoTutorialVersus();
    btnSiguienteTutorialVersus.textContent = "Continuar";
  }, 1600);
}
function avanzarTutorialRealVersus() {
  if (btnSiguienteTutorialVersus.disabled || tutorialCombateVersus.ocupado) return;
  if (!tutorialCombateVersus.completado) {
    if (!tutorialCombateVersus.explicando) return;
    mostrarCartelTutorialVersus(false);
    btnSiguienteTutorialVersus.disabled = true;
    actualizarControlesTutorialVersus();
    if (pasoActualTutorialVersus === 5) lanzarHabilidadTutorialVersus(true);
    else (pasoActualTutorialVersus === 4 ? btnHabilidadVersus : tecladoVersus.querySelector("button:not(:disabled)"))?.focus({ preventScroll: true });
    return;
  }
  if (pasoActualTutorialVersus === pasosTutorialVersus.length - 1) {
    cerrarTutorialVersus({ recordar: true });
    return;
  }
  pasoActualTutorialVersus += 1;
  renderizarPasoTutorialVersus();
}

async function mostrarVictoriaTutorialVersus() {
  const sesion = tutorialCombateVersus.sesion;
  tutorialCombateVersus.ocupado = true;
  actualizarControlesTutorialVersus();
  await mostrarAnuncioFinVersus();
  if (!tutorialCombateVersus.activo || sesion !== tutorialCombateVersus.sesion) return;
  await obtenerReproductorFinalVersus("guardiana", "mago")();
  if (!tutorialCombateVersus.activo || sesion !== tutorialCombateVersus.sesion) return;
  completarAccionPasoTutorialVersus();
}

function entrarAlModoVersus() {
  document.querySelector(".versus-jugador-uno .versus-etiqueta").textContent = "JUGADOR 1";
  document.querySelector(".versus-jugador-dos .versus-etiqueta").textContent = "JUGADOR 2";
  reproducirSonidoComenzarAventura();
  cancelarSecuenciaNarrativaActual();
  detenerSonidos();
  if (modoPruebasActivo) {
    iniciarPruebaVersusLocal();
    return;
  }
  if (globalThis.VersusPreparationGuide?.offer(() => abrirSalaVersus())) return;
  abrirSalaVersus();
}

const selectorModosJuego = document.getElementById("selectorModosJuego");
const tiendaMenu = document.getElementById("tiendaMenu");
document.getElementById("btnModosJuego").addEventListener("click", () => selectorModosJuego.showModal());
document.getElementById("cerrarModosJuego").addEventListener("click", () => selectorModosJuego.close());
document.getElementById("btnTienda").addEventListener("click", () => tiendaMenu.showModal());
document.getElementById("cerrarTiendaMenu").addEventListener("click", () => tiendaMenu.close());
document.getElementById("tiendaIrPerfil").addEventListener("click", () => {
  tiendaMenu.close();
  document.getElementById("btnMiAvatar").click();
});
for (const boton of [btnJugar, btnArcade]) {
  boton.addEventListener("click", () => selectorModosJuego.close());
}

btnVersus.addEventListener("click", () => {
  modoArcadeActivo = false;
  entrarAlModoVersus();
});

btnArcade.addEventListener("click", iniciarModoArcade);
btnSalirArcade.addEventListener("click", salirModoArcade);
btnSalirArcadeVertical.addEventListener("click", salirModoArcade);

btnTutorialVersus.addEventListener("click", () => abrirTutorialVersus());
btnComenzarTutorialVersus.addEventListener("click", comenzarTutorialVersus);
btnOmitirTutorialVersus.addEventListener("click", () => cerrarTutorialVersus({ recordar: true }));
btnCerrarTutorialVersus.addEventListener("click", () => cerrarTutorialVersus({ recordar: true }));

btnSiguienteTutorialVersus.addEventListener("click", avanzarTutorialRealVersus);
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && (tutorialCombateVersus.activo || !modalTutorialVersus.classList.contains("oculto"))) {
    cerrarTutorialVersus();
  }
});

function iniciarPruebaVersusLocal() {
  cancelarSuscripcionSalasVersus?.();
  cancelarSuscripcionPartidaVersus?.();
  cancelarSuscripcionPartidaVersus = null;
  adaptadorSalasVersus = adaptadorLocalSalasVersus;
  cancelarSuscripcionSalasVersus = adaptadorSalasVersus.suscribir(
    actualizarEstadoMultijugador,
  );
  partidaOnlineVersus = null;
  partidaOnlineIniciada = false;
  adaptadorSalasVersus.crearSala({ alias: "Jugador 1" });
  adaptadorSalasVersus.agregarRivalDePrueba("Rival de prueba");
  abrirSeleccionPersonajeVersus();
}

btnGuardarCuentaVersus.hidden=globalThis.AVENTURA_PILOT_CONFIG?.emailRegistrationEnabled!==true;
btnGuardarCuentaVersus.addEventListener("click", () => {
  if(globalThis.AVENTURA_PILOT_CONFIG?.emailRegistrationEnabled!==true)return;
  return ejecutarAccionAmigosVersus(
    () => adaptadorSalasVersus.vincularCorreo(correoCuentaVersus.value),
    "Te enviamos una confirmación. Abrila desde tu correo para guardar el jugador.",
  );
});

btnEntrarCuentaVersus.hidden=globalThis.AVENTURA_PILOT_CONFIG?.emailRegistrationEnabled!==true;
btnEntrarCuentaVersus.addEventListener("click", () => {
  if(globalThis.AVENTURA_PILOT_CONFIG?.emailRegistrationEnabled!==true)return;
  return ejecutarAccionAmigosVersus(
    () => adaptadorSalasVersus.entrarConCorreo(correoCuentaVersus.value),
    "Te enviamos un enlace para entrar a tu cuenta.",
  );
});

// Google is disabled in Supabase. Keep the translated control for later activation.
btnGoogleCuentaVersus.addEventListener("click", () => {
  if (btnGoogleCuentaVersus.hidden || btnGoogleCuentaVersus.disabled) return;
  return ejecutarAccionAmigosVersus(
    () => adaptadorSalasVersus.vincularGoogle(),
    "Abriendo Google…",
  );
});

btnGuardarPerfilVersus.addEventListener("click", () => ejecutarAccionAmigosVersus(
  async () => {
    await adaptadorSalasVersus.guardarPerfil(aliasPerfilVersus.value);
    aliasSalaVersus.value = aliasPerfilVersus.value.trim();
  },
  "Perfil creado. Ya podés agregar amigos.",
));

formAgregarAmigoVersus.addEventListener("submit", (evento) => {
  evento.preventDefault();
  void ejecutarAccionAmigosVersus(async () => {
    await adaptadorSalasVersus.enviarSolicitudAmistad(codigoNuevoAmigoVersus.value);
    codigoNuevoAmigoVersus.value = "";
  }, "Solicitud enviada.");
});

codigoNuevoAmigoVersus.addEventListener("input", () => {
  codigoNuevoAmigoVersus.value = codigoNuevoAmigoVersus.value
    .toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
});

btnCopiarCodigoAmigoVersus.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(codigoAmigoVersus.textContent);
    OnlineUI.text(btnCopiarCodigoAmigoVersus, "Copiado");
    setTimeout(() => { OnlineUI.text(btnCopiarCodigoAmigoVersus, "Copiar"); }, 1300);
  } catch (error) {
    mostrarMensajeAmigosVersus(`Tu código es ${codigoAmigoVersus.textContent}`);
  }
});

btnCrearSalaVersus.addEventListener("click", () => ejecutarAccionSalaVersus(() => (
  adaptadorSalasVersus.crearSala({ alias: aliasSalaVersus.value })
)));

btnUnirseSalaVersus.addEventListener("click", () => ejecutarAccionSalaVersus(() => (
  adaptadorSalasVersus.unirseSala({
    alias: aliasSalaVersus.value,
    codigo: codigoSalaVersus.value,
  })
)));

codigoSalaVersus.addEventListener("input", () => {
  codigoSalaVersus.value = VersusRoom.limpiarCodigo(codigoSalaVersus.value);
});

btnCopiarCodigoVersus.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(codigoCreadoVersus.textContent);
    OnlineUI.text(btnCopiarCodigoVersus, "Copiado");
    setTimeout(() => { OnlineUI.text(btnCopiarCodigoVersus, "Copiar"); }, 1300);
  } catch (error) {
    OnlineUI.text(estadoSalaVersus, `Código: ${codigoCreadoVersus.textContent}`);
  }
});

btnRivalPruebaVersus.addEventListener("click", () => ejecutarAccionSalaVersus(() => (
  adaptadorSalasVersus.agregarRivalDePrueba?.()
)));

btnContinuarSalaVersus.addEventListener("click", abrirSeleccionPersonajeVersus);
btnSalirSalaVersus.addEventListener("click", salirDeSalaVersus);
btnSalirSalaVersusVertical.addEventListener("click", salirDeSalaVersus);

document.getElementById('btnPersonajeAleatorio').addEventListener('click', () => {
  if (btnConfirmarPersonajeVersus.disabled) return;
  const disponibles = tarjetasPersonajesVersus
    .filter(tarjeta => !tarjeta.disabled && personajeDisponibleVersus(tarjeta.dataset.personaje))
    .map(tarjeta => tarjeta.dataset.personaje);
  if (!disponibles.length) return;
  const personaje = disponibles[Math.floor(Math.random() * disponibles.length)];
  reproducirSonidoSeleccionPersonaje();
  seleccionarPersonajeVersus(personaje);
  abrirTrajesAntesDuelo();
  document.getElementById('seleccionAleatoriaEstado').textContent = `Salió ${personajesVersus[personaje].nombre}. Podés confirmar o cambiar tu elección.`;
});

tarjetasPersonajesVersus.forEach((tarjeta) => {
  tarjeta.addEventListener("click", () => {
    reproducirSonidoSeleccionPersonaje();
    seleccionarPersonajeVersus(tarjeta.dataset.personaje);
    abrirTrajesAntesDuelo();
  });
});

btnConfirmarPersonajeVersus.addEventListener("click", async () => {
  if(globalThis.AccountRuntimeV3?.installed&&AccountRuntimeV3.read()?.confirmed&&AccountRuntimeV3.state()?.enabled&&!modoPruebasActivo){try{await AccountRuntimeV3.wait();if(AccountRuntimeV3.state().preferences.selectedCharacter!==personajeJugadorVersus)await AccountRuntimeV3.preferences({selectedCharacter:personajeJugadorVersus});}catch{estadoPersonajePropioVersus.textContent=AccountRuntimeV3.read()?.message||'No se pudo confirmar la selección.';return;}}
  if (!personajeDisponibleVersus(personajeJugadorVersus)) return;
  reproducirSonidoComenzarAventura();
  if (modoArcadeActivo) {
    prepararRecorridoArcade();
    return;
  }
  if (adaptadorSalasVersus.proveedor !== "supabase") {
    abrirPreparacionVersus();
    return;
  }

  btnConfirmarPersonajeVersus.disabled = true;
  tarjetasPersonajesVersus.forEach((tarjeta) => { tarjeta.disabled = true; });
  actualizarSelectorTrajeVersus();
  estadoPersonajePropioVersus.className = "";
  OnlineUI.text(estadoPersonajePropioVersus, "Guardando tu elección…");
  try {
    const sala = await adaptadorSalasVersus.actualizarPersonaje({
      personaje: personajeJugadorVersus,
      listo: true,
    });
    actualizarEstadoMultijugador(sala);
  } catch (error) {
    estadoPersonajePropioVersus.className = "error";
    OnlineUI.text(estadoPersonajePropioVersus, error.message || "No pudimos guardar tu personaje.");
    btnConfirmarPersonajeVersus.disabled = false;
    actualizarDisponibilidadPersonajesVersus();
    actualizarSelectorTrajeVersus();
  }
});

async function volverASalaDesdeSeleccionVersus() {
  if (modoArcadeActivo) {
    salirModoArcade();
    return;
  }
  const sala = adaptadorSalasVersus.obtenerSala();
  const usuarioId = adaptadorSalasVersus.obtenerUsuarioId?.();
  const jugadorPropio = sala?.jugadores.find((jugador) => jugador.id === usuarioId);
  if (adaptadorSalasVersus.proveedor === "supabase" && jugadorPropio) {
    try {
      if (jugadorPropio.preparacionLista) await adaptadorSalasVersus.cancelarDesafio();
      if (jugadorPropio.listo) {
        await adaptadorSalasVersus.actualizarPersonaje({
          personaje: jugadorPropio.personaje || personajeJugadorVersus,
          listo: false,
        });
      }
    } catch (error) {
      estadoPersonajePropioVersus.className = "error";
      estadoPersonajePropioVersus.textContent = error.message;
      return;
    }
  }
  await abrirSalaVersus();
}

btnSalirSeleccionPersonajeVersus.addEventListener("click", volverASalaDesdeSeleccionVersus);
btnSalirSeleccionPersonajeVersusVertical.addEventListener("click", volverASalaDesdeSeleccionVersus);

async function volverAlMenuDesdePreparacionVersus() {
  if (transicionCombateVersus) clearTimeout(transicionCombateVersus);
  transicionCombateVersus = null;
  esperaRivalVersus.classList.add("oculto");
  const sala = adaptadorSalasVersus.obtenerSala();
  if (adaptadorSalasVersus.proveedor === "supabase" && sala) {
    try {
      const usuarioId = adaptadorSalasVersus.obtenerUsuarioId?.();
      const jugadorPropio = sala.jugadores.find((jugador) => jugador.id === usuarioId);
      if (jugadorPropio?.preparacionLista) await adaptadorSalasVersus.cancelarDesafio();
      await adaptadorSalasVersus.actualizarPersonaje({
        personaje: personajeJugadorVersus,
        listo: false,
      });
    } catch (error) {
      console.warn("No se pudo cancelar la preparación remota.", error);
    }
  }
  mostrarPantalla(pantallaSeleccionPersonajeVersus);
  actualizarSeleccionPersonajeRemota(adaptadorSalasVersus.obtenerSala());
}

btnSalirPreparacionVersus.addEventListener("click", volverAlMenuDesdePreparacionVersus);
btnSalirPreparacionVersusVertical.addEventListener("click", volverAlMenuDesdePreparacionVersus);

let palabrasSecretasVersus = [];
let transicionCombateVersus = null;
const ultimasPalabrasAleatoriasVersus = new Map();

function fijarPalabraVersus(indice, fijada) {
  const boton = btnsFijarPalabrasVersus[indice];
  if (!boton) return;
  const activa = Boolean(fijada && inputsPalabrasVersus[indice]?.value);
  boton.setAttribute("aria-pressed", String(activa));
  GameUI.attribute(boton, 'title', GameUI.key(activa ? 'common.duelPreparation.unpin' : 'common.duelPreparation.pin'));
}

function habilitarFijadoresPalabrasVersus(habilitados = true) {
  btnsFijarPalabrasVersus.forEach((boton, indice) => {
    boton.disabled = !habilitados || !inputsPalabrasVersus[indice].value;
  });
}

function limpiarPalabraParaVersus(valor) {
  return motorDePalabras().normalizarPalabra(valor, maximoLetrasPalabraVersus);
}

function obtenerClavePalabraVersus(valor) {
  return motorDePalabras().obtenerClavePalabra(valor);
}

function validarPreparacionVersus(mostrarErrores = false) {
  const valores = inputsPalabrasVersus.map((input) => input.value);
  const claves = valores.map(obtenerClavePalabraVersus);
  const clavesDiccionario = new Set((obtenerBancosPalabrasVersus()[tematicaVersus.value] || []).map(obtenerClavePalabraVersus));
  let formularioValido = true;

  inputsPalabrasVersus.forEach((input, indice) => {
    const campo = input.closest(".campo-palabra-secreta");
    const contador = campo.querySelector(".contador-palabra-versus");
    const error = campo.querySelector(".error-palabra-versus");
    const valor = valores[indice];
    const repetida = valor.length >= minimoLetrasPalabraVersus && claves.some(
      (otra, otroIndice) => otroIndice !== indice && otra === claves[indice],
    );
    const figuraEnDiccionario = motorDePalabras().reglas.validate(valor) && clavesDiccionario.has(claves[indice]);
    let mensaje = "";

    GameUI.text(contador, GameUI.key(valor.length === 1 ? 'common.duelPreparation.letter' : 'common.duelPreparation.letters', {count: valor.length}));
    if (valor.length > 0 && valor.length < minimoLetrasPalabraVersus) {
      mensaje = GameUI.key('common.duelPreparation.minimum', {count: minimoLetrasPalabraVersus});
    }
    if (valor.length > maximoLetrasPalabraVersus) {
      mensaje = GameUI.key('common.duelPreparation.maximum', {count: maximoLetrasPalabraVersus});
    }
    if (
      valor.length >= minimoLetrasPalabraVersus &&
      valor.length <= maximoLetrasPalabraVersus &&
      !figuraEnDiccionario
    ) {
      mensaje = GameUI.key('common.duelPreparation.dictionary', {topic: CombatUI.value(obtenerNombreTemaVersus(tematicaVersus.value))});
    }
    if (repetida) mensaje = GameUI.key('common.duelPreparation.repeated');

    const valida =
      valor.length >= minimoLetrasPalabraVersus &&
      valor.length <= maximoLetrasPalabraVersus &&
      figuraEnDiccionario &&
      !repetida;
    formularioValido = formularioValido && valida;
    input.classList.toggle("invalida", mostrarErrores && !valida);
    GameUI.text(error, mostrarErrores ? mensaje : "");
  });

  btnConfirmarPalabrasVersus.disabled = !formularioValido;
  return formularioValido;
}

function abrirPreparacionVersus() {
  const opcionInvertebrados = tematicaVersus.querySelector('[value="invertebrados"]');
  if(opcionInvertebrados){opcionInvertebrados.hidden=opcionInvertebrados.disabled=!usarBancoRevisado();if(opcionInvertebrados.disabled&&tematicaVersus.value==='invertebrados')tematicaVersus.value='animales';}
  if (transicionCombateVersus) clearTimeout(transicionCombateVersus);
  transicionCombateVersus = null;
  palabrasSecretasVersus = [];
  formPreparacionVersus.reset();
  esperaRivalVersus.classList.add("oculto");
  GameUI.text(tituloEsperaRivalVersus, GameUI.key('common.duelPreparation.ready'));
  GameUI.text(textoEsperaRivalVersus, GameUI.key('common.duelPreparation.waiting'));
  estadoPreparacionRivalVersus.className = "estado-preparacion-rival-versus";
  GameUI.text(estadoPreparacionRivalVersus, GameUI.key('common.duelPreparation.preparing'));
  inputsPalabrasVersus.forEach((input) => {
    input.disabled = false;
    input.classList.remove("invalida");
  });
  btnsFijarPalabrasVersus.forEach((boton, indice) => {
    fijarPalabraVersus(indice, false);
    boton.disabled = true;
  });
  tematicaVersus.disabled = false;
  btnPalabrasAleatoriasVersus.disabled = false;
  validarPreparacionVersus();
  mostrarPantalla(pantallaPreparacionVersus);
  iniciarContextoPalabras('versus', adaptadorSalasVersus !== adaptadorLocalSalasVersus);
  validarPreparacionVersus();
  actualizarPreparacionRemota(adaptadorSalasVersus.obtenerSala());
}

inputsPalabrasVersus.forEach((input) => {
  input.addEventListener("input", () => {
    input.value = motorDePalabras().reglas.clean(input.value, maximoLetrasPalabraVersus);
    habilitarFijadoresPalabrasVersus();
    validarPreparacionVersus(true);
    guardarBorradorPreparacionVersus();
  });
});

btnsFijarPalabrasVersus.forEach((boton, indice) => {
  boton.addEventListener("click", (evento) => {
    evento.preventDefault();
    evento.stopPropagation();
    fijarPalabraVersus(indice, boton.getAttribute("aria-pressed") !== "true");
  });
});

tematicaVersus.addEventListener("change", () => {
  btnsFijarPalabrasVersus.forEach((boton, indice) => fijarPalabraVersus(indice, false));
  validarPreparacionVersus(true);
  guardarBorradorPreparacionVersus();
});

function completarPalabrasAleatoriasVersus() {
  const banco = obtenerBancosPalabrasVersus()[tematicaVersus.value] || [];
  const clavesFijadas = new Set(inputsPalabrasVersus.flatMap((input, indice) => (
    btnsFijarPalabrasVersus[indice]?.getAttribute("aria-pressed") === "true"
      ? [obtenerClavePalabraVersus(input.value)]
      : []
  )));
  const clavesAnteriores = ultimasPalabrasAleatoriasVersus.get(contextoPalabrasCombate.language + ':' + tematicaVersus.value) || new Set();
  let seleccion = mezclarPalabrasVersus(banco.filter((palabra) => {
    const clave = obtenerClavePalabraVersus(palabra);
    return !clavesFijadas.has(clave) && !clavesAnteriores.has(clave);
  }));
  const cantidadNecesaria = maximoPalabrasVersus - clavesFijadas.size;
  if (seleccion.length < cantidadNecesaria) {
    seleccion = mezclarPalabrasVersus(banco.filter(
      (palabra) => !clavesFijadas.has(obtenerClavePalabraVersus(palabra)),
    ));
  }
  let indiceSeleccion = 0;
  inputsPalabrasVersus.forEach((input, indice) => {
    if (btnsFijarPalabrasVersus[indice]?.getAttribute("aria-pressed") === "true") return;
    input.value = seleccion[indiceSeleccion] || "";
    indiceSeleccion += 1;
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  ultimasPalabrasAleatoriasVersus.set(
    contextoPalabrasCombate.language + ':' + tematicaVersus.value,
    new Set(inputsPalabrasVersus.map((input) => obtenerClavePalabraVersus(input.value))),
  );
  btnConfirmarPalabrasVersus.focus();
}

btnPalabrasAleatoriasVersus.addEventListener("click", completarPalabrasAleatoriasVersus);

formPreparacionVersus.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  if (btnConfirmarPalabrasVersus.disabled) return;
  if (!validarPreparacionVersus(true)) return;

  palabrasSecretasVersus = inputsPalabrasVersus.map((input) => input.value);
  inputsPalabrasVersus.forEach((input) => { input.disabled = true; });
  habilitarFijadoresPalabrasVersus(false);
  tematicaVersus.disabled = true;
  btnPalabrasAleatoriasVersus.disabled = true;
  btnConfirmarPalabrasVersus.disabled = true;
  esperaRivalVersus.classList.remove("oculto");

  if (adaptadorSalasVersus.proveedor === "supabase") {
    tituloEsperaRivalVersus.textContent = "Protegiendo tus palabras…";
    textoEsperaRivalVersus.textContent = "Guardando el desafío de forma segura.";
    try {
      tituloEsperaRivalVersus.textContent = "Preparando los recursos del combate…";
      await prepararImagenesCombate([personajeJugadorVersus, personajeRivalVersus].filter(Boolean));
      const sala = await adaptadorSalasVersus.guardarDesafio({
        tematica: tematicaVersus.value,
        palabras: palabrasSecretasVersus,
      });
      actualizarEstadoMultijugador(sala);
    } catch (error) {
      esperaRivalVersus.classList.add("oculto");
      inputsPalabrasVersus.forEach((input) => { input.disabled = false; });
      habilitarFijadoresPalabrasVersus();
      tematicaVersus.disabled = false;
      btnPalabrasAleatoriasVersus.disabled = false;
      estadoPreparacionRivalVersus.className = "estado-preparacion-rival-versus error";
      estadoPreparacionRivalVersus.textContent = error.message || "No pudimos guardar el desafío.";
      validarPreparacionVersus(true);
    }
    return;
  }

  transicionCombateVersus = setTimeout(() => {
    transicionCombateVersus = null;
    prepararDueloVersus({ comenzarRonda: false });
    mostrarPantalla(pantallaVersus);
    requestAnimationFrame(iniciarEntradaDueloVersus);
  }, modoPruebasActivo ? 150 : 1100);
});

btnCompletarPalabrasPruebasVersus.addEventListener("click", () => {
  if (!modoPruebasActivo) return;
  completarPalabrasAleatoriasVersus();
});

async function volverAlMenuDesdeVersus() {
  if (tutorialCombateVersus.activo) {
    cerrarTutorialVersus();
    return;
  }
  if (modoArcadeActivo) {
    salirModoArcade();
    return;
  }
  cancelarCinematicaFinalVersus();
  detenerRondaVersus();
  salidaSalaVersusEnCurso = true;
  try {
    await adaptadorSalasVersus.salirSala();
  } catch (error) {
    console.warn("No se pudo cerrar la sala remota.", error);
  } finally {
    salidaSalaVersusEnCurso = false;
  }
  partidaOnlineVersus = null;
  partidaOnlineIniciada = false;
  mostrarPantalla(pantallaMenu);
}

btnSalirVersus.addEventListener("click", () => {
  if (dueloAventuraActivo) abandonarDueloAventura();
  else if (modoArcadeActivo) abrirTorreArcade();
  else void volverAlMenuDesdeVersus();
});
btnSalirVersusVertical.addEventListener("click", () => {
  if (dueloAventuraActivo) abandonarDueloAventura();
  else if (modoArcadeActivo) abrirTorreArcade();
  else void volverAlMenuDesdeVersus();
});
btnMenuResultadoVersus.addEventListener("click", () => {
  if (dueloAventuraActivo) abandonarDueloAventura();
  else void volverAlMenuDesdeVersus();
});

btnSaltarNarrativa.addEventListener("click", solicitarSaltoNarrativo);

btnContinuarHistoria.addEventListener("click", async () => {
  if (btnContinuarHistoria.disabled || transicionEscenaActiva) return;

  const secuenciaNarrativa = secuenciaHistoriaActiva;

  secuenciaPresentacionMision += 1;
  btnContinuarHistoria.disabled = true;
  transicionEscenaActiva = true;
  modalHistoria.classList.remove("abriendo");
  modalHistoria.classList.add("cerrando");

  try {
    await esperarMovimiento(duracionCierrePresentacionMision);

    modalHistoria.classList.add("oculto");
    modalHistoria.classList.remove("cerrando");
    protegerTransicionTrasCartel(secuenciaNarrativa);

    if (presentacionMisionYaCargada) {
      const debeMostrarLlegadaDesierto =
        escenarioActual === 1 &&
        misionActual === 0 &&
        desafiosCompletados === 0;
      presentacionMisionYaCargada = false;
      historiaMisionPendiente = false;
      reproducirEntradaNarrativaMision();
      if (debeMostrarLlegadaDesierto) {
        requestAnimationFrame(activarLlegadaDesiertoMision);
      }
      await ejecutarLlegadaBosqueInicial();
      activarEmergenciaDevoradunas();
      await presentarConversacionNimbus();
      return;
    }

    if (debeCruzarPuenteEnTransicion()) {
      console.log("[transicion] Empieza el cruce del puente");
      await ejecutarCrucePuente();
    } else {
      console.log("[transicion] Empieza la caminata");
      personajeImagen.classList.remove("caminando");
      void personajeImagen.offsetWidth;
      personajeImagen.classList.add("caminando");
      iniciarCicloCaminata();
      console.log("[transicion] Clase caminando agregada", {
        aplicada: personajeImagen.classList.contains("caminando"),
        clases: personajeImagen.className,
      });
      await esperarMovimiento(duracionCaminataExplorador);
    }

    detenerCicloCaminata();
    personajeImagen.classList.remove(
      "caminando",
      "explorador-cruzando-puente",
    );
    console.log("[transicion] Termina la caminata");
    personajeImagen.classList.add("oculto-transicion");

    await cambiarEscenarioConTransicion();

    personajeImagen.classList.remove("oculto-transicion");
    activarEmergenciaDevoradunas();

    historiaMisionPendiente = false;

    reproducirEntradaNarrativaMision();

    if (
      escenarioActual === 1 &&
      misionActual === 0 &&
      desafiosCompletados === 0
    ) {
      activarLlegadaDesiertoMision();
    }

    await esperarFadeEscenarioEntrada();
    await ejecutarLlegadaBosqueInicial();
    await presentarConversacionNimbus();
  } finally {
    contenedorEscenario.classList.remove(
      "cambiando-escena",
      "apareciendo-escena",
    );
    detenerCicloCaminata();
    personajeImagen.classList.remove(
      "caminando",
      "explorador-cruzando-puente",
      "oculto-transicion",
    );
    btnContinuarHistoria.disabled = false;
    transicionEscenaActiva = false;
    navegacionDevPendiente = false;
    finalizarSecuenciaNarrativa(secuenciaNarrativa);

    if (secuenciaHistoriaActiva === secuenciaNarrativa) {
      secuenciaHistoriaActiva = null;
    }
  }
});

btnJugar.addEventListener("click", abrirMapaAventura);

async function continuarDesdeMapa() {
 if(!await AdventureAccountV2.prepare())return;
  document.getElementById("mapaAventura").close();
  if (modoPruebasActivo) actualizarModoPruebas(false);
  cargarProgreso();
  reproducirSonidoComenzarAventura();
  solicitarOrientacion("portrait");

  if (!leerProgresoAventuraV2()) {
    reiniciarEstadoAventura();
    mostrarPrologo();
    return;
  }

  if ((escenarioActual === 1 && mundoDosCompletado) || (escenarioActual === 2 && mundoTresCompletado) || (escenarioActual === 3 && mundoCuatroCompletado)) {
    continuarAventura();
    return;
  }
  const debePresentarMision = desafiosCompletados === 0;
  await iniciarMisionAventura({ presentarMision: debePresentarMision });

  if (debePresentarMision) {
    mostrarHistoriaMision({ misionYaCargada: true });
  }
}

btnComenzarPrologo.addEventListener("click", async () => {
  if (btnComenzarPrologo.disabled || transicionPrologoActiva) return;

  window.PrologueCinematic.stop();
  const secuenciaNarrativa = secuenciaPrologoActiva;

  reproducirSonidoComenzarAventura();
  btnComenzarPrologo.disabled = true;
  transicionPrologoActiva = true;
  modalPrologo.classList.remove("abriendo");
  modalPrologo.classList.add("cerrando");

  try {
    await Promise.all([
      esperarTransicionHistoria(),
      desvanecerMusicaPrologo(1000),
      precargarRecursosCriticosMision(),
    ]);

    modalPrologo.classList.add("oculto");
    modalPrologo.classList.remove("cerrando");

    await iniciarMisionAventura({ presentarMision: true });
    mostrarHistoriaMision({ misionYaCargada: true });
    guardarProgreso();
  } finally {
    modalPrologo.classList.remove("abriendo", "cerrando");
    btnComenzarPrologo.disabled = false;
    transicionPrologoActiva = false;
    finalizarSecuenciaNarrativa(secuenciaNarrativa);

    if (secuenciaPrologoActiva === secuenciaNarrativa) {
      secuenciaPrologoActiva = null;
    }
  }
});

btnComenzarMundo2.addEventListener("click", async () => {
  if (
    btnComenzarMundo2.disabled ||
    transicionIntroduccionMundo2Activa
  ) {
    return;
  }

  const secuenciaNarrativa = secuenciaIntroduccionMundoActiva;

  btnComenzarMundo2.disabled = true;
  transicionIntroduccionMundo2Activa = true;
  modalIntroduccionMundo2.classList.remove("abriendo");
  modalIntroduccionMundo2.classList.add("cerrando");

  try {
    await desvanecerSonido("comienzaMundo2", 2000);
    modalIntroduccionMundo2.classList.add("oculto");
    modalIntroduccionMundo2.classList.remove("cerrando");
  } finally {
    sonidos.comienzaMundo2.loop = false;
    sonidos.comienzaMundo2.volume = 1;
    btnComenzarMundo2.disabled = false;
    transicionIntroduccionMundo2Activa = false;

    const resolver = resolverIntroduccionMundo2;
    resolverIntroduccionMundo2 = null;
    resolver?.();
    finalizarSecuenciaNarrativa(secuenciaNarrativa);

    if (secuenciaIntroduccionMundoActiva === secuenciaNarrativa) {
      secuenciaIntroduccionMundoActiva = null;
    }
  }
});

btnSalirJuego.addEventListener("click", () => {
  cancelarSecuenciaNarrativaActual();
  ocultarMensajeDesafioSuperado();
  detenerSonidos();
  mostrarPantalla(pantallaMenu);
});

btnMisionAnterior.addEventListener("click", () => {
  if (!modoPruebasActivo) return;
  navegarMisionDev(-1);
});

btnMisionSiguiente.addEventListener("click", () => {
  if (!modoPruebasActivo) return;
  navegarMisionDev(1);
});

btnProbarMuralSantuario.addEventListener("click", async () => {
  if (!modoPruebasActivo || rompecabezasMuralActivo) return;
  const completado = await abrirRompecabezasMuralSantuario();
  if (completado) await probarDespertarDragonSantuario();
});

btnProbarPruebaBosque.addEventListener("click", () => {
  if (!modoPruebasActivo || pruebaEspecialBosqueActiva) return;
  const tipo = obtenerTipoPruebaEspecial(escenarioActual, misionActual);
  if (!tipo) return;
  pruebaBosqueEnModoDemo = true;
  abrirPruebaEspecialBosque(tipo);
});

btnProbarEscenaPersonaje.addEventListener("click", () => {
  if (!modoPruebasActivo) return;
  if (escenarioActual === 4 && [7, 8].includes(misionActual)) {
    void AzrakWorld.playCinematic(misionActual === 7 ? "traicion" : "final", { reduced: prefiereReducirMovimiento.matches });
  }
  if (escenarioActual === 0 && misionActual === 5) void ejecutarEncuentroHombreLoboMision();
  if (escenarioActual === 0 && misionActual === 9) void presentarDesbloqueoGuardianaBosque();
  if (escenarioActual === 2 && [8, 9].includes(misionActual)) void reproducirCinematicaFinalCumbres();
});

btnAyudaMuralSantuario.addEventListener("click", mostrarAyudaMuralSantuario);
btnRetirarPiezaMural.addEventListener("click", retirarPiezaMuralSantuario);
btnSalirMuralSantuario.addEventListener("click", () => {
  cerrarRompecabezasMuralSantuario(false);
  detenerSonidos();
  mostrarPantalla(pantallaMenu);
});

btnRepetirPruebaBosque.addEventListener("click", async () => {
  const kind=globalThis.AdventureOnline?.view()?.kind;
  if(globalThis.AdventureOnline?.handles(escenarioActual,misionActual,kind))await AdventureOnline.action(kind==='memory:wolves'?'puzzle':'reset_puzzle',kind==='memory:wolves'?{op:'replay'}:{});
  if (pruebaEspecialBosqueActiva?.endsWith("-azrak")) {
    iniciarPuzzleAzrak(pruebaEspecialBosqueActiva);
    return;
  }
  if (pruebaEspecialBosqueActiva === "ramas") {
    iniciarPuzzleRamasDeslizante();
  } else if (pruebaEspecialBosqueActiva === "lobos") {
    void mostrarSecuenciaMemoriaLobos();
  } else if (pruebaEspecialBosqueActiva === "vientos") {
    iniciarPuzzleVientosDesierto();
  } else if (pruebaEspecialBosqueActiva === "oasis") {
    iniciarPuzzleOasisDesierto();
  } else if (pruebaEspecialBosqueActiva === "espejos") {
    iniciarPuzzleEspejosDesierto();
  } else if (["sopa-celeste", "campanas-celestes", "sellos-aeralis"].includes(pruebaEspecialBosqueActiva)) {
    iniciarPuzzleCumbres(pruebaEspecialBosqueActiva);
  } else if (["corrientes-hielo", "laberinto-hielo", "corazon-termico"].includes(pruebaEspecialBosqueActiva)) {
    iniciarPuzzleCumbres(pruebaEspecialBosqueActiva);
  }
});

botonesMemoriaLobos.forEach((boton) => {
  boton.addEventListener("click", () => elegirLoboMemoria(Number(boton.dataset.lobo)));
});

botonesOasisDesierto.forEach((boton) => {
  boton.addEventListener("click", () =>
    elegirOasisDesierto(Number(boton.dataset.oasis)),
  );
});

botonesEspejosDesierto.forEach((boton) => {
  boton.addEventListener("click", () =>
    girarEspejoDesierto(Number(boton.dataset.espejo)),
  );
});

btnSalirPruebaBosque.addEventListener("click", () => {
  cerrarPruebaEspecialBosque();
  detenerSonidos();
  mostrarPantalla(pantallaMenu);
});

modoPruebas.addEventListener("change", () => {
  actualizarModoPruebas(modoPruebas.checked);
});

document.getElementById("btnAbrirPruebasMenu").addEventListener("click", () => {
  abrirConfiguracion();
  modoPruebas.scrollIntoView({ block: "center" });
  modoPruebas.focus();
});

selectorMundoPruebas.addEventListener("change", () => {
  actualizarSelectorMisionesPruebas();
});

btnIniciarMisionPruebas.addEventListener("click", () => {
  cerrarConfiguracion();
  iniciarMisionSeleccionadaPruebas();
});

btnReintentar.addEventListener("click", () => {
  btnReintentar.classList.add("oculto");
  sonidoNarrativoPendiente = "";
  historiaMisionPendiente = false;

  void iniciarMisionAventura();
});

btnNuevaAventura.addEventListener("click", () => {
  const confirmar = confirm(
    GameUI.resolve(GameUI.key("common.newAdventureConfirm")),
  );

  if (!confirmar) return;

  document.getElementById("mapaAventura").close();
  if (modoPruebasActivo) actualizarModoPruebas(false);
  cerrarConfiguracion();
  reproducirSonidoComenzarAventura();
  globalThis.AdventureHints?.abandon();
  globalThis.PlayerXP?.preserveHistorical();
  localStorage.removeItem("progresoAventuraGA");
  localStorage.removeItem("mapaMundoVistoGA");
  reiniciarEstadoAventura();
  actualizarMenuPrincipal();
  mostrarPrologo();
});

// ====================
// Funciones principales
// ====================

function mostrarPalabra() {
  palabraOculta.innerHTML = "";

  if (globalThis.AdventureOnline?.handles(escenarioActual,misionActual,'word')) {
    AdventureOnline.view().mask.forEach(letra=>{const casilla=document.createElement('span');casilla.classList.add('casilla');if(letra){casilla.textContent=letra;casilla.classList.add('revelada');}palabraOculta.appendChild(casilla);});
    return;
  }

  palabraSecreta.split("").forEach((letra) => {
    const casilla = document.createElement("span");
    casilla.classList.add("casilla");

    if (letrasElegidas.includes(motorDePalabras().reglas.letter(letra))) {
      casilla.textContent = letra;
      casilla.classList.add("revelada");
    } else {
      casilla.textContent = "";
    }

    palabraOculta.appendChild(casilla);
  });
}

function crearTeclado() {
  filasTeclado.forEach((fila) => {
    const filaTeclado = document.createElement("div");
    filaTeclado.classList.add("fila-teclado");

    fila.forEach((letra) => {
      const botonLetra = document.createElement("button");
      botonLetra.textContent = letra;
      botonLetra.classList.add("letra");

      botonLetra.addEventListener("click", () => {
        elegirLetra(letra, botonLetra);
      });

      filaTeclado.appendChild(botonLetra);
    });

    teclado.appendChild(filaTeclado);
  });
}

let accionAventuraOnlineEnCurso = false;
function letraVisibleAventuraOnline(vista, letra) {
  return vista.mask.some(valor => valor && motorDePalabras().reglas.letter(valor) === letra);
}
function sincronizarPalabraAventuraOnline(vista) {
  palabraSecreta = vista.mask.map(letra => letra || '_').join('');
  const visibles = vista.mask.map(letra => motorDePalabras().reglas.letter(letra)).filter(Boolean);
  letrasElegidas = [...new Set([...vista.letters, ...visibles])];
  intentos = 6 - vista.errors;
  teclado.querySelectorAll('.letra').forEach(boton => {
    const elegida = letrasElegidas.includes(boton.textContent);
    const correcta = elegida && letraVisibleAventuraOnline(vista, boton.textContent);
    boton.disabled = elegida || vista.phaseDone || intentos === 0;
    boton.classList.toggle('correcta', correcta);
    boton.classList.toggle('incorrecta', elegida && !correcta);
  });
  actualizarVidas();
}
async function elegirLetra(letra, boton) {
  letra = motorDePalabras().reglas.letter(letra);
  if (!letra || boton.disabled || letrasElegidas.includes(letra) || accionAventuraOnlineEnCurso || globalThis.AdventureHints?.busy()) return;
  let vistaOnline = null;
  if (globalThis.AdventureOnline?.handles(escenarioActual,misionActual,'word')) {
    const mundoAccion=escenarioActual,misionAccion=misionActual,desafioAccion=desafiosCompletados;
    const intentoAccion=AdventureOnline.view().attemptId, palabraAccion=globalThis.AdventureHints?.snapshot()?.id;
    accionAventuraOnlineEnCurso=true;boton.disabled=true;
    const vista=await AdventureOnline.action('letter',{letter:letra});
    accionAventuraOnlineEnCurso=false;
    if(mundoAccion!==escenarioActual||misionAccion!==misionActual||desafioAccion!==desafiosCompletados)return;
    if(palabraAccion!==globalThis.AdventureHints?.snapshot()?.id || (AdventureOnline.view()&&AdventureOnline.view().attemptId!==intentoAccion))return;
    if(!vista){continuarPalabraAventuraSinConexion();return;}
    vistaOnline=vista;
    sincronizarPalabraAventuraOnline(vista);
    // An older ignored reply does not acknowledge this key. Leave it available to retry.
    if (!vista.letters.includes(letra) && !letraVisibleAventuraOnline(vista, letra)) return;
  }
  boton.disabled = true;
  if (!vistaOnline) letrasElegidas.push(letra);

  if (vistaOnline ? letraVisibleAventuraOnline(vistaOnline, letra) : motorDePalabras().obtenerClavePalabra(palabraSecreta).includes(letra)) {
    boton.classList.add("correcta");
    personaje.textContent = "😁";
    mostrarReaccionExplorador("acierto", "reaccion-acierto");
    GameUI.text(mensajePersonaje, GameUI.key("adventure.combat.adventureCorrect"));

    if (!palabraCompleta()) {
      reproducirSonido("acertar");
    }
  } else {
    boton.classList.add("incorrecta");
    if (!vistaOnline) intentos--;

    if (intentos > 0) {
      reproducirSonido("error");
    }

    actualizarVidas();

    personaje.textContent = intentos <= 2 ? "😨" : "😕";
    if (escenarioActual === 2 || escenarioActual === 3) {
      cancelarRetornoEstadoBaseExplorador();
      personajeImagen.classList.remove(...clasesAnimacionExplorador);
    } else {
      mostrarReaccionExplorador("desanimado", "reaccion-error");
    }
    GameUI.text(mensajePersonaje, GameUI.key("adventure.combat.adventureMiss"));
    if (window.ForestRootTrap.message() || window.DesertSandTrap.message() || window.WorldWordHazards.message()) {
      mensajePersonaje.textContent = window.ForestRootTrap.message() || window.DesertSandTrap.message() || window.WorldWordHazards.message();
    }
  }

  mostrarPalabra();
  guardarPalabraConPistas(palabraCompleta()||intentos===0);
  actualizarAyudasAventura();
  verificarEstado();
}

function verificarEstado() {
  const gano = palabraCompleta();

  if (gano) {
    window.ForestRootTrap.release();
    window.DesertSandTrap.release();
    window.WorldWordHazards.release();
    personaje.textContent = "🥳";
    cancelarRetornoEstadoBaseExplorador();
    cambiarPersonaje("celebrando");
    mensajePersonaje.textContent = "";
    mensajePersonaje.classList.add("oculto");
    const mensajeSuperadoTerminado = mostrarMensajeDesafioSuperado();
    experiencia += 20;

    actualizarJugador();

    const completaSantuarioPorPrimeraVez =
      escenarioActual === 0 &&
      misionActual === 8 &&
      desafiosCompletados === desafiosPorMision - 1 &&
      (cristalesObtenidos === 0 || globalThis.AdventureOnline?.handles(0,8,'word'));

    if (completaSantuarioPorPrimeraVez) {
      reproducirSecuenciaSonidos(["acertar", "victoria"]);
      guardarProgreso();
      bloquearTeclado();
      void mensajeSuperadoTerminado.then((mensajeCompleto) => {
        if (mensajeCompleto) {
          mensajePersonaje.classList.remove("oculto");
          void completarSantuarioConMural();
        }
      });
      return;
    }

    const completaPortalDeLosMundos =
      escenarioActual === 0 &&
      misionActual === 9 &&
      desafiosCompletados === desafiosPorMision - 1;

    if (completaPortalDeLosMundos) {
      portalAbierto = true;
      reproducirSecuenciaSonidos(["acertar", "victoria"]);
      bloquearTeclado();
      btnPista.disabled = true;
      btnSiguiente.classList.add("oculto");
      guardarProgreso();
      void mensajeSuperadoTerminado.then((mensajeCompleto) => {
        if (mensajeCompleto) {
          mensajePersonaje.classList.remove("oculto");
          void completarAperturaPortal();
        }
      });
      return;
    }

    const completaMundoDos =
      escenarioActual === 1 &&
      misionActual === 9 &&
      desafiosCompletados === desafiosPorMision - 1;

    if (completaMundoDos) {
      desafiosCompletados = desafiosPorMision;
      cristalesObtenidos = Math.max(cristalesObtenidos, 2);
      mundoDosCompletado = true;
      historiaMisionPendiente = false;
      actualizarJugador();
      reproducirSecuenciaSonidos(["acertar", "victoria"]);
      bloquearTeclado();
      btnPista.disabled = true;
      GameUI.text(btnSiguiente,GameUI.key("adventure.controls.completed"));
      btnSiguiente.classList.add("oculto");
      contenedorEscenario.classList.add("final-desierto-activo");
      guardarProgreso();
      void mensajeSuperadoTerminado.then((mensajeCompleto) => {
        if (!mensajeCompleto) return;
        mensajePersonaje.classList.remove("oculto");
        mensajePersonaje.textContent =
          "✨ ¡Recuperaste el Cristal Dorado! El camino al tercer mundo comienza a revelarse.";
        btnSiguiente.classList.remove("oculto");
      });
      return;
    }

    const encendidoPortal = escenarioActual === 4 && misionActual === 7
      ? AzrakWorld.ignitePortal(contenedorEscenario, desafiosCompletados, prefiereReducirMovimiento.matches)
      : Promise.resolve();
    sonidoNarrativoPendiente = avanzarMision();
    btnSiguiente.textContent = historiaMisionPendiente
      ? "➡️ Siguiente misión"
      : "➡️ Siguiente desafío";

    if (
      escenarioActual === 0 &&
      misionActual === 0 &&
      desafiosCompletados === 1
    ) {
      cambiarFondoMisionConFundido("bosque-1.png");
    }

    reproducirSecuenciaSonidos(["acertar", "victoria"]);
    guardarProgreso();
    bloquearTeclado();
    btnSiguiente.classList.add("oculto");
    void Promise.all([mensajeSuperadoTerminado, encendidoPortal]).then(([mensajeCompleto]) => {
      if (mensajeCompleto) continuarAventura();
    });
  }

  if (intentos === 0) {
    personaje.textContent = "😵";
    cancelarRetornoEstadoBaseExplorador();
    if (escenarioActual !== 2 && escenarioActual !== 3) {
      cambiarPersonaje("triste");
      animarPersonajeTemporal("reaccion-derrota");
    }
    GameUI.text(mensajePersonaje,GameUI.key("adventure.controls.defeat"));
    if (window.ForestRootTrap.message() || window.DesertSandTrap.message() || window.WorldWordHazards.message()) {
      mensajePersonaje.textContent = window.ForestRootTrap.message() || window.DesertSandTrap.message() || window.WorldWordHazards.message();
    }
    reproducirSecuenciaSonidos(["error", "derrota"]);
    bloquearTeclado();
    btnReintentar.classList.remove("oculto");
  }
}

// ====================
// Utilidades
// ====================

function solicitarOrientacion(orientacion = null) {
  const controladorOrientacion = globalThis.screen?.orientation;

  if (!controladorOrientacion) return;

  try {
    if (!orientacion) {
      controladorOrientacion.unlock?.();
      return;
    }

    const solicitudBloqueo = controladorOrientacion.lock?.(orientacion);
    solicitudBloqueo?.catch(() => {});
  } catch {
    // El navegador puede rechazar el bloqueo fuera de una PWA instalada.
  }
}

function actualizarOrientacionPantalla(pantallaSeleccionada) {
  if (
    pantallaSeleccionada === pantallaMenu
    || pantallaSeleccionada === pantallaJuego
  ) {
    solicitarOrientacion("portrait");
    return;
  }

  if (
    pantallaSeleccionada === pantallaSalaVersus
    || pantallaSeleccionada === pantallaSeleccionPersonajeVersus
    || pantallaSeleccionada === pantallaPreparacionVersus
    || pantallaSeleccionada === pantallaVersus
    || pantallaSeleccionada === pantallaArcade
  ) {
    solicitarOrientacion("landscape");
    return;
  }

  solicitarOrientacion();
}

function mostrarPantalla(pantallaSeleccionada) {
  if (pantallaSeleccionada !== pantallaJuego && pantallaSeleccionada !== pantallaVersus && pantallaSeleccionada !== pantallaPreparacionVersus) finalizarContextoPalabras();
  if (pantallaSeleccionada === pantallaMenu && globalThis.AventuraMapa?.repeticion) {
    finalizarRepeticionAventura();
    queueMicrotask(abrirMapaAventura);
  }
  document.querySelectorAll(".pantalla").forEach((pantalla) => {
    pantalla.classList.remove("activa");
  });

  pantallaSeleccionada.classList.add("activa");
  WorldMusic.sync();
  CharacterMusic.sync();
  actualizarIdentidadMultijugador();
  actualizarOrientacionPantalla(pantallaSeleccionada);

  if (pantallaSeleccionada === pantallaMenu) {
    reproducirMusicaMenu();
  } else {
    pausarMusicaMenu();
  }
}

function crearTecladoVersus() {
  if (tecladoVersus.children.length > 0) return;

  let indiceTecla = 0;
  filasTeclado.forEach((fila) => {
    const filaTeclado = document.createElement("div");
    filaTeclado.className = "fila-teclado-versus";

    fila.forEach((letra) => {
      const botonLetra = document.createElement("button");
      botonLetra.type = "button";
      botonLetra.textContent = letra;
      botonLetra.className = "letra-versus";
      CombatUI.attribute(botonLetra, "aria-label", `Letra ${letra}`);
      botonLetra.style.setProperty("--demora-agujero", `${indiceTecla * 30}ms`);
      botonLetra.style.setProperty("--giro-agujero", `${(indiceTecla % 2 ? -1 : 1) * (180 + (indiceTecla % 5) * 36)}deg`);
      botonLetra.addEventListener("click", () => jugarLetraVersus(letra, botonLetra));
      filaTeclado.appendChild(botonLetra);
      indiceTecla += 1;
    });

    tecladoVersus.appendChild(filaTeclado);
  });
  const vorticeInterior = document.createElement("span");
  vorticeInterior.className = "vortice-interior-agujero-versus";
  vorticeInterior.setAttribute("aria-hidden", "true");
  for (let indice = 0; indice < 6; indice += 1) vorticeInterior.appendChild(document.createElement("i"));
  tecladoVersus.appendChild(vorticeInterior);
}

function crearMiniTecladoRivalVersus() {
  if (miniTecladoRivalVersus.children.length > 0) return;
  filasTeclado.forEach((fila) => {
    const filaMiniatura = document.createElement("div");
    filaMiniatura.className = "fila-mini-teclado-rival-versus";
    fila.forEach((letra) => {
      const tecla = document.createElement("i");
      tecla.textContent = letra;
      tecla.dataset.letra = letra;
      filaMiniatura.appendChild(tecla);
    });
    miniTecladoRivalVersus.appendChild(filaMiniatura);
  });
  for (let capa = 1; capa <= 3; capa += 1) {
    const hielo = document.createElement("span");
    hielo.className = `mini-hielo-nivor mini-hielo-nivor-${capa}`;
    miniTecladoRivalVersus.appendChild(hielo);
  }
}

function prepararMiniaturaHabilidadRival(efecto) {
  const teclas = [...miniTecladoRivalVersus.querySelectorAll("i")];
  teclas.forEach((tecla) => {
    tecla.classList.remove("tecla-mini-robada-kalamo");
    for (const propiedad of [
      "--mini-caos-x",
      "--mini-caos-y",
      "--mini-caos-giro",
      "--mini-rebote-x",
      "--mini-rebote-y",
      "--mini-rebote-giro",
      "--mini-demora",
    ]) tecla.style.removeProperty(propiedad);
  });

  if (efecto === "shuffle") {
    const posiciones = teclas.map((tecla) => tecla.getBoundingClientRect());
    const salto = 7;
    teclas.forEach((tecla, indice) => {
      const origen = posiciones[indice];
      const destino = posiciones[(indice + salto) % posiciones.length];
      tecla.style.setProperty("--mini-caos-x", `${destino.left - origen.left}px`);
      tecla.style.setProperty("--mini-caos-y", `${destino.top - origen.top}px`);
      tecla.style.setProperty("--mini-caos-giro", `${indice % 2 ? -14 : 14}deg`);
      tecla.style.setProperty("--mini-demora", `${-(indice % 6) * 90}ms`);
    });
  }

  if (efecto === "key_bounce") {
    teclas.forEach((tecla, indice) => {
      const direccion = (indice % 7) - 3;
      tecla.style.setProperty("--mini-rebote-x", `${direccion * 3}px`);
      tecla.style.setProperty("--mini-rebote-y", `${-(9 + (indice % 5) * 2)}px`);
      tecla.style.setProperty("--mini-rebote-giro", `${direccion * 7}deg`);
      tecla.style.setProperty("--mini-demora", `${-(indice % 8) * 105}ms`);
    });
  }
  if (efecto === "key_theft") {
    teclas.forEach((tecla) => tecla.classList.add("tecla-mini-robada-kalamo"));
  }
}

function ocultarVistaImpactoRivalVersus() {
  if (temporizadorVistaImpactoRivalVersus) clearTimeout(temporizadorVistaImpactoRivalVersus);
  temporizadorVistaImpactoRivalVersus = null;
  miniTecladoRivalVersus.classList.remove("efecto-descarga-union");
  vistaImpactoRivalVersus.classList.remove("visible", "descarga-union");
  vistaImpactoRivalVersus.setAttribute("aria-hidden", "true");
}

function mostrarVistaImpactoRivalVersus(personaje, letraForzada = "", descargaUnion = false) {
  const habilidad = habilidadesVersus[personaje] || habilidadesVersus.explorador;
  if (habilidad.efecto === "hint" && !descargaUnion) return;
  crearMiniTecladoRivalVersus();
  ocultarVistaImpactoRivalVersus();

  const detallesPorEfecto = {
    roots: "Teclado bloqueado durante 5 segundos.",
    roar: "El teclado rival tiembla durante 5 segundos.",
    shuffle: "Las teclas cambian de lugar durante 5 segundos.",
    invert: "La pantalla rival queda invertida durante 5 segundos.",
    black_hole: "El teclado queda atrapado durante 5 segundos.",
    key_bounce: "Las teclas salen despedidas durante 5 segundos.",
    ice_screen: "La pantalla rival queda congelada durante 5 segundos.",
      key_theft: "La mirada de la Bestia oculta la palabra mientras destruye el teclado durante 5 segundos.",
    forced_miss: letraForzada
      ? `La calavera pulsó la ${letraForzada}: error forzado.`
      : "La calavera obligó al rival a cometer un error.",
    time_steal: "El rival pierde 20 segundos y su teclado se detiene durante 2 segundos.",
  };
  CombatUI.text(nombreImpactoRivalVersus, descargaUnion ? "💎 Destello de Sabiduría" : `${habilidad.icono} ${habilidad.nombre}`);
  CombatUI.text(detalleImpactoRivalVersus, descargaUnion ? "Teclado electrificado y bloqueado durante 2 segundos." : detallesPorEfecto[habilidad.efecto]
    || "El rival recibió tu ataque.");
  miniTecladoRivalVersus.className = descargaUnion ? "mini-teclado-rival-versus efecto-descarga-union" : `mini-teclado-rival-versus efecto-${habilidad.efecto}`;
  prepararMiniaturaHabilidadRival(habilidad.efecto);
  miniTecladoRivalVersus.querySelectorAll("i").forEach((tecla) => {
    tecla.classList.toggle("tecla-forzada", Boolean(letraForzada) && tecla.dataset.letra === letraForzada);
  });
  vistaImpactoRivalVersus.classList.toggle("descarga-union", descargaUnion);
  vistaImpactoRivalVersus.classList.add("visible");
  vistaImpactoRivalVersus.setAttribute("aria-hidden", "false");
  temporizadorVistaImpactoRivalVersus = setTimeout(
    ocultarVistaImpactoRivalVersus,
    descargaUnion ? 2000 : window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1800 : 3000,
  );
}

function animarCambioOrdenTecladoVersus(reordenar) {
  const botones = [...tecladoVersus.querySelectorAll("button")];
  const posicionesIniciales = new Map(
    botones.map((boton) => [boton, boton.getBoundingClientRect()]),
  );
  reordenar();
  tecladoVersus.classList.add("reordenando-caos");
  botones.forEach((boton) => {
    const inicio = posicionesIniciales.get(boton);
    const destino = boton.getBoundingClientRect();
    boton.style.transition = "none";
    boton.style.transform = `translate(${inicio.left - destino.left}px, ${inicio.top - destino.top}px)`;
  });
  requestAnimationFrame(() => requestAnimationFrame(() => {
    botones.forEach((boton) => {
      boton.style.transition = "transform 680ms cubic-bezier(0.2, 0.78, 0.18, 1)";
      boton.style.transform = "translate(0, 0)";
    });
  }));
  setTimeout(() => {
    tecladoVersus.classList.remove("reordenando-caos");
    botones.forEach((boton) => {
      boton.style.removeProperty("transition");
      boton.style.removeProperty("transform");
    });
  }, 720);
}

function obtenerFilasTecladoRenderizadoVersus() {
  // Menu cleanup can run after the combat context has been released.
  const firma = tecladoVersus.dataset.alfabeto;
  return firma ? WordGameplay.rules(firma.includes('Ñ') ? 'es' : 'en').rows : filasTeclado;
}

function restaurarOrdenTecladoVersus(animar = false) {
  const filas = obtenerFilasTecladoRenderizadoVersus();
  const botones = new Map(
    [...tecladoVersus.querySelectorAll("button")].map((boton) => [boton.textContent, boton]),
  );
  const restaurar = () => {
    [...tecladoVersus.querySelectorAll(".fila-teclado-versus")].forEach((fila, indice) => {
      filas[indice].forEach((letra) => fila.appendChild(botones.get(letra)));
    });
  };
  if (animar) animarCambioOrdenTecladoVersus(restaurar);
  else restaurar();
}

function desordenarTecladoVersus(animar = true) {
  const filas = obtenerFilasTecladoRenderizadoVersus();
  const botones = mezclarPalabrasVersus([...tecladoVersus.querySelectorAll("button")]);
  const desordenar = () => {
    let desplazamiento = 0;
    [...tecladoVersus.querySelectorAll(".fila-teclado-versus")].forEach((fila, indice) => {
      const cantidad = filas[indice].length;
      botones.slice(desplazamiento, desplazamiento + cantidad).forEach((boton) => fila.appendChild(boton));
      desplazamiento += cantidad;
    });
  };
  if (animar) animarCambioOrdenTecladoVersus(desordenar);
  else desordenar();
}

function detenerCaosContinuoTecladoVersus() {
  if (demoVersus.intervaloCaosHabilidad) clearInterval(demoVersus.intervaloCaosHabilidad);
  demoVersus.intervaloCaosHabilidad = null;
}

function iniciarCaosContinuoTecladoVersus() {
  desordenarTecladoVersus(true);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  demoVersus.intervaloCaosHabilidad = setInterval(() => {
    desordenarTecladoVersus(true);
  }, 760);
}

function actualizarPistaLupaVersus(letra = "") {
  tecladoVersus.querySelectorAll("button").forEach((boton) => {
    boton.classList.toggle("pista-lupa", Boolean(letra) && boton.textContent === letra);
  });
}

let destelloUnionVersus = null;
function limpiarDestelloUnionVersus() {
  if (!destelloUnionVersus) return;
  cancelAnimationFrame(destelloUnionVersus.frame);
  destelloUnionVersus.svg.remove();
  destelloUnionVersus.actor.classList.remove('destello-union-apuntando');
  destelloUnionVersus = null;
}
function iniciarDestelloUnionVersus(actor, desdeRival, pista, reducido) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.classList.add('destello-union-rayo');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const paths = ['halo', 'nucleo'].map(tipo => {
    const path = document.createElementNS(ns, 'path');
    path.classList.add(`destello-union-${tipo}`);svg.append(path);return path;
  });
  document.body.append(svg);
  actor.classList.add('destello-union-apuntando');
  const state = {svg, actor, frame: null, start: performance.now()};
  destelloUnionVersus = state;
  function pintar(time) {
    if (destelloUnionVersus !== state) return;
    const transcurrido = time - state.start;
    const letra = pista || demoVersus.pistaLupaJugador;
    const tecla = [...tecladoVersus.querySelectorAll('button')].find(b => b.textContent === letra);
    const rivalVisible = vistaImpactoRivalVersus.classList.contains('visible');
    const destino = !desdeRival && transcurrido >= 600 && rivalVisible
      ? miniTecladoRivalVersus : !desdeRival && tecla ? tecla : tecladoVersus;
    const a = actor.getBoundingClientRect(), b = destino.getBoundingClientRect();
    const ratio = (actor.naturalWidth || 1152) / (actor.naturalHeight || 1536);
    const h = Math.min(a.height, a.width / ratio), w = h * ratio;
    // Finger coordinates in the transparent ability sprite; rival pose is mirrored.
    const x = a.left + (a.width - w) / 2 + w * (desdeRival ? .033 : .967);
    const y = a.bottom - h + h * .395;
    const ex = b.left + b.width / 2, ey = b.top + b.height / 2;
    const dx = ex - x, dy = ey - y, length = Math.hypot(dx, dy) || 1;
    const progress = reducido ? 1 : Math.min(1, Math.max(0, (transcurrido - 100) / 350));
    const points = Array.from({length: 13}, (_, i) => {
      const t = i / 12 * progress;
      const jitter = i === 0 || i === 12 ? 0 : Math.sin(i * 9.3 + (reducido ? 0 : Math.floor(time / 65))) * 4;
      return `${x + dx * t - dy / length * jitter},${y + dy * t + dx / length * jitter}`;
    });
    paths.forEach(path => path.setAttribute('d', 'M' + points.join(' L')));
    svg.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`);
    svg.style.visibility = actor.hasAttribute('data-cambiando-pose') || !b.width ? 'hidden' : 'visible';
    state.frame = requestAnimationFrame(pintar);
  }
  state.frame = requestAnimationFrame(pintar);
}
function limpiarAnimacionHabilidadVersus({ conservarImpactos = false } = {}) {
  limpiarDestelloUnionVersus();
  if (!conservarImpactos) {
    demoVersus.temporizadoresImpactoHabilidad.forEach(clearTimeout);
    demoVersus.temporizadoresImpactoHabilidad = [];
  }
  demoVersus.temporizadoresHabilidad.forEach(clearTimeout);
  demoVersus.temporizadoresHabilidad = [];
  animacionHabilidadVersus.className = "animacion-habilidad-versus";
  herramientasHabilidadesPruebasVersus.classList.remove("ataque-en-curso");
  [personajeVersusUno, personajeVersusDos].forEach((personaje) => {
    personaje.classList.remove("usando-habilidad", "nivor-en-vuelo");
  });
  if (personajesVersus[personajeJugadorVersus]) {
    establecerPoseCombateVersus(personajeVersusUno, "habilidad", null);
  }
  if (personajesVersus[personajeRivalVersus]) {
    establecerPoseCombateVersus(personajeVersusDos, "habilidad", null);
  }
}

function programarPasoHabilidadVersus(accion, demora) {
  const temporizador = setTimeout(accion, demora);
  demoVersus.temporizadoresHabilidad.push(temporizador);
}

function prepararTrayectoriaTintaKalamo(atacante) {
  const chorro = animacionHabilidadVersus.querySelector(".chorro-tinta-codigo-kalamo");
  if (!chorro || !atacante) return;
  const lienzo = animacionHabilidadVersus.getBoundingClientRect();
  const origen = atacante.getBoundingClientRect();
  const limitesTeclas = [...tecladoVersus.querySelectorAll("button")]
    .map((boton) => boton.getBoundingClientRect());
  const teclado = limitesTeclas.length
    ? {
        left: Math.min(...limitesTeclas.map((limite) => limite.left)),
        right: Math.max(...limitesTeclas.map((limite) => limite.right)),
        top: Math.min(...limitesTeclas.map((limite) => limite.top)),
        bottom: Math.max(...limitesTeclas.map((limite) => limite.bottom)),
      }
    : tecladoVersus.getBoundingClientRect();
  teclado.width = teclado.right - teclado.left;
  teclado.height = teclado.bottom - teclado.top;
  const desdeRival = animacionHabilidadVersus.classList.contains("desde-rival");
  const inicioX = origen.left - lienzo.left + origen.width * (desdeRival ? 0.34 : 0.68);
  const inicioY = origen.top - lienzo.top + origen.height * 0.48;
  const destinoX = teclado.left - lienzo.left + teclado.width * 0.08;
  const destinoY = teclado.top - lienzo.top + teclado.height * 0.55;
  const recorridoX = destinoX - inicioX;
  const recorridoY = destinoY - inicioY;
  chorro.style.setProperty("--tinta-inicio-x", `${inicioX}px`);
  chorro.style.setProperty("--tinta-inicio-y", `${inicioY}px`);
  chorro.style.setProperty("--tinta-recorrido-x", `${recorridoX}px`);
  chorro.style.setProperty("--tinta-recorrido-y", `${recorridoY}px`);
  chorro.style.setProperty("--tinta-mitad-x", `${recorridoX * 0.53}px`);
  chorro.style.setProperty("--tinta-mitad-y", `${recorridoY * 0.36 - Math.min(54, lienzo.height * 0.07)}px`);
  chorro.style.setProperty("--tinta-impacto-x", `${destinoX}px`);
  chorro.style.setProperty("--tinta-impacto-y", `${destinoY}px`);
}

function reproducirAnimacionHabilidadVersus(
  personaje,
  { desdeRival = false, alImpactar = () => {}, pista = "" } = {},
) {
  limpiarAnimacionHabilidadVersus({ conservarImpactos: true });
  herramientasHabilidadesPruebasVersus.classList.add("ataque-en-curso");
  const movimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const atacante = desdeRival ? personajeVersusDos : personajeVersusUno;
  const pose = {
    explorador: srcExploradorLupaVersus,
    mago: srcMagoAtaqueVersus,
    guardiana: srcGuardianaAtaqueVersus,
    dragon: srcDragonAtaqueVersus,
    hombre_lobo: srcHombreLoboSaltoVersus,
    t_shadow: srcShadowAtaqueVersus,
    guardian_alba: srcGuardianAlbaHabilidadVersus,
    dragon_hielo: srcDragonHieloVueloVersus,
    azrak: srcAzrakAtaqueVersus,
    kalamo: srcKalamoHabilidadVersus,
    kairos: srcKairosAtaqueVersus,
  }[personaje];
  if (pose) establecerPoseCombateVersus(atacante, "habilidad", pose);
  atacante.classList.add("usando-habilidad");
  if (personaje === "dragon_hielo" && !movimientoReducido) {
    atacante.classList.add("nivor-en-vuelo");
  }

  animacionHabilidadVersus.className = [
    "animacion-habilidad-versus",
    `habilidad-${personaje}`,
    desdeRival ? "desde-rival" : "desde-jugador",
  ].join(" ");
  if (personaje === "kalamo") prepararTrayectoriaTintaKalamo(atacante);
  void animacionHabilidadVersus.offsetWidth;
  animacionHabilidadVersus.classList.add("activa");
  if (personaje === "explorador" && usaUnionVersus(desdeRival)) {
    animacionHabilidadVersus.classList.add("habilidad-union");
    iniciarDestelloUnionVersus(atacante, desdeRival, pista, movimientoReducido);
  }
  reproducirSonidoVersus(desdeRival ? "versusAtaqueDos" : "versusAtaqueUno", 0.5);

  const demoraImpacto = personaje === "dragon_hielo" ? 140 : personaje === "azrak" ? 620 : personaje === "kalamo" ? 720 : personaje === "kairos" ? 700 : 560;
  const demoraLimpieza = personaje === "dragon_hielo" ? 1900 : personaje === "azrak" ? 1380 : personaje === "kalamo" ? 1480 : personaje === "kairos" ? 1550 : 1120;
  // A rival's visual animation must not cancel an ability already launched.
  const impacto = setTimeout(() => {
    demoVersus.temporizadoresImpactoHabilidad = demoVersus.temporizadoresImpactoHabilidad.filter(id => id !== impacto);
    if (!demoVersus.partidaFinalizada) alImpactar();
  }, movimientoReducido ? 80 : demoraImpacto);
  demoVersus.temporizadoresImpactoHabilidad.push(impacto);
  programarPasoHabilidadVersus(() => limpiarAnimacionHabilidadVersus({ conservarImpactos: true }), movimientoReducido ? 180 : demoraLimpieza);
}

let temporizadorDescargaUnion = null;
function limpiarDescargaUnionVersus() {
  clearTimeout(temporizadorDescargaUnion);temporizadorDescargaUnion=null;
  tecladoVersus.classList.remove('efecto-descarga-union');sincronizarTecladoDemoVersus();
}
function aplicarDescargaUnionVersus(desdeRival=false) {
  if(desdeRival){
    clearTimeout(temporizadorDescargaUnion);tecladoVersus.classList.add('efecto-descarga-union');sincronizarTecladoDemoVersus();
    temporizadorDescargaUnion=setTimeout(limpiarDescargaUnionVersus,2000);
  }else{
    demoVersus.efectoRival='roots';demoVersus.efectoRivalHasta=Math.max(demoVersus.efectoRivalHasta||0,Date.now()+2000);
    mostrarVistaImpactoRivalVersus('explorador', '', true);
    mostrarAvisoAvanceVersus('¡Destello de Sabiduría! Letra revelada y teclado rival bloqueado por 2 segundos.','acierto');
  }
}
function usaUnionVersus(desdeRival=false){
  const personaje = desdeRival ? personajeRivalVersus : personajeJugadorVersus;
  return personaje === 'explorador' && trajePersonajeVersus(desdeRival?personajeVersusDos:personajeVersusUno,personaje)==='aren-union';
}
function descripcionHabilidadVersus(personaje, desdeRival = false) {
  return personaje === 'explorador' && usaUnionVersus(desdeRival)
    ? { ...habilidadesVersus.explorador, nombre: 'Destello de Sabiduría', icono: '💎' }
    : habilidadesVersus[personaje] || habilidadesVersus.explorador;
}
function sincronizarTecladoDemoVersus() {
  if (modoArcadeActivo&&torreEnCurso) return sincronizarTecladoDueloAventura();
  if (autoridadDueloAventura?.active()) return sincronizarTecladoDueloAventura();
  const bloqueado = demoVersus.finalizadoJugador
    || demoVersus.partidaFinalizada
    || tecladoVersus.classList.contains("efecto-raices")
    || tecladoVersus.classList.contains("efecto-agujero-negro")
    || tecladoVersus.classList.contains("efecto-teclas-rotas")
    || tecladoVersus.classList.contains("efecto-congelado")
    || tecladoVersus.classList.contains("efecto-calavera-azrak") || tecladoVersus.classList.contains("efecto-descarga-union") || tecladoVersus.classList.contains("efecto-reloj-kairos");
  tecladoVersus.querySelectorAll("button").forEach((boton) => {
    boton.disabled = bloqueado
      || demoVersus.teclasRobadasJugador.has(boton.textContent)
      || demoVersus.letrasJugador.has(boton.textContent);
  });
  actualizarControlesTutorialVersus();
}

function limpiarEfectoVisualHabilidadVersus() {
  limpiarDescargaUnionVersus();
  if (demoVersus.temporizadorEfectoHabilidad) clearTimeout(demoVersus.temporizadorEfectoHabilidad);
  demoVersus.temporizadorEfectoHabilidad = null;
  detenerCaosContinuoTecladoVersus();
  tecladoVersus.classList.remove("efecto-raices", "efecto-rugido", "efecto-caos", "efecto-agujero-negro", "efecto-teclas-rotas", "efecto-congelado", "efecto-hurto-teclas");
  tecladoVersus.style.removeProperty("--duracion-agujero-negro");
  desafioJugadorVersus.classList.remove(
    "efecto-raices-desafio",
    "efecto-rugido-desafio",
    "efecto-caos-desafio",
    "efecto-agujero-negro-desafio",
    "efecto-ruptura-desafio",
    "efecto-tinta-bestia-desafio",
  );
  desafioJugadorVersus.style.removeProperty("--duracion-agujero-negro");
  marcoVersus.classList.remove("efecto-inversion-lunar");
  marcoVersus.classList.remove("efecto-invierno-absoluto");
  marcoVersus.style.removeProperty("--duracion-invierno-absoluto");
  congelacionNivorVersus.classList.remove("activa", "desde-rival");
  teclasRotasVersus.classList.remove("activa");
  teclasRotasVersus.replaceChildren();
  hurtoTeclasKalamoVersus.classList.remove("activa", "desde-rival");
  hurtoTeclasKalamoVersus.replaceChildren();
  demoVersus.teclasRobadasJugador.clear();
  tecladoVersus.querySelectorAll("button").forEach((boton) => {
    const regresaba = boton.classList.contains("tecla-robada-kalamo");
    boton.classList.remove("tecla-robada-kalamo");
    boton.style.removeProperty("--succion-x");
    boton.style.removeProperty("--succion-y");
    boton.style.removeProperty("--tinta-demora");
    boton.style.removeProperty("--bestia-vuelo-x");
    boton.style.removeProperty("--bestia-vuelo-y");
    boton.style.removeProperty("--bestia-giro");
    if (regresaba) {
      boton.classList.add("tecla-regresando-kalamo");
      setTimeout(() => boton.classList.remove("tecla-regresando-kalamo"), 520);
    }
  });
  restaurarOrdenTecladoVersus();
}

function elegirTeclasRobadasKalamo() {
  return filasTeclado.flat();
}

function prepararHurtoTeclasKalamoVersus() {
  hurtoTeclasKalamoVersus.replaceChildren();
  demoVersus.teclasRobadasJugador = new Set(elegirTeclasRobadasKalamo());
  const marco = marcoVersus.getBoundingClientRect();
  const teclado = tecladoVersus.getBoundingClientRect();
  const limitesTeclas = [...tecladoVersus.querySelectorAll("button")]
    .map((boton) => boton.getBoundingClientRect());
  const izquierdaTeclas = limitesTeclas.length
    ? Math.min(...limitesTeclas.map((limite) => limite.left))
    : teclado.left;
  const derechaTeclas = limitesTeclas.length
    ? Math.max(...limitesTeclas.map((limite) => limite.right))
    : teclado.right;
  const fondoTeclas = limitesTeclas.length
    ? Math.max(...limitesTeclas.map((limite) => limite.bottom))
    : teclado.bottom;
  const techoTeclas = limitesTeclas.length
    ? Math.min(...limitesTeclas.map((limite) => limite.top))
    : teclado.top;
  const desdeRival = animacionHabilidadVersus.classList.contains("desde-rival");
  hurtoTeclasKalamoVersus.classList.toggle("desde-rival", desdeRival);
  const anchoTeclado = derechaTeclas - izquierdaTeclas;
  const altoTeclado = fondoTeclas - techoTeclas;
  const altoEscena = Math.max(96, altoTeclado * 1.9);
  const esPantallaCelularHorizontal = window.matchMedia("(orientation: landscape) and (max-height: 600px)").matches;
  const elevacionEscena = esPantallaCelularHorizontal ? 0.5 : 0.56;
  const escena = document.createElement("div");
  escena.className = "embestida-bestia-tintero-kalamo";
  escena.setAttribute("aria-hidden", "true");
  escena.style.left = `${izquierdaTeclas - marco.left}px`;
  escena.style.top = `${techoTeclas - marco.top - altoEscena * elevacionEscena}px`;
  escena.style.width = `${anchoTeclado}px`;
  escena.style.height = `${altoEscena}px`;

  const charco = document.createElement("i");
  charco.className = "charco-bestia-tintero-kalamo";
  const bestia = document.createElement("img");
  bestia.className = "bestia-tintero-kalamo";
  bestia.src = "assets/images/personajes/versus/bestia-tintero-kalamo.png";
  bestia.alt = "";
  bestia.setAttribute("aria-hidden", "true");
  const impacto = document.createElement("b");
  impacto.className = "impacto-bestia-tintero-kalamo";
  escena.append(charco, bestia, impacto);
  hurtoTeclasKalamoVersus.appendChild(escena);

  tecladoVersus.querySelectorAll("button").forEach((boton, indice) => {
    const robada = demoVersus.teclasRobadasJugador.has(boton.textContent);
    boton.classList.toggle("tecla-robada-kalamo", robada);
    if (!robada) return;
    const origen = boton.getBoundingClientRect();
    const avanceHorizontal = Math.min(1, Math.max(0,
      (origen.left + origen.width / 2 - izquierdaTeclas) / Math.max(1, anchoTeclado),
    ));
    const demoraChoque = Math.round(1200 + avanceHorizontal * 900 + (indice % 3) * 28);
    const vueloX = 58 + (indice % 6) * 13;
    const vueloY = (indice % 2 === 0 ? -1 : 1) * (42 + (indice % 5) * 12);
    const giro = (indice % 2 === 0 ? -1 : 1) * (38 + (indice % 7) * 17);
    boton.style.setProperty("--tinta-demora", `${demoraChoque}ms`);
    boton.style.setProperty("--bestia-vuelo-x", `${vueloX}px`);
    boton.style.setProperty("--bestia-vuelo-y", `${vueloY}px`);
    boton.style.setProperty("--bestia-giro", `${giro}deg`);

    const fragmento = document.createElement("div");
    fragmento.className = "fragmento-tecla-bestia-kalamo";
    fragmento.textContent = boton.textContent;
    fragmento.setAttribute("aria-hidden", "true");
    fragmento.style.left = `${origen.left - marco.left}px`;
    fragmento.style.top = `${origen.top - marco.top}px`;
    fragmento.style.width = `${origen.width}px`;
    fragmento.style.height = `${origen.height}px`;
    fragmento.style.setProperty("--tinta-demora", `${demoraChoque}ms`);
    fragmento.style.setProperty("--bestia-vuelo-x", `${vueloX}px`);
    fragmento.style.setProperty("--bestia-vuelo-y", `${vueloY}px`);
    fragmento.style.setProperty("--bestia-giro", `${giro}deg`);
    hurtoTeclasKalamoVersus.appendChild(fragmento);
  });
  hurtoTeclasKalamoVersus.classList.add("activa");
}

function prepararAgujeroNegroTecladoVersus() {
  const teclado = tecladoVersus.getBoundingClientRect();
  const centroX = teclado.left + teclado.width / 2;
  const centroY = teclado.top + teclado.height / 2;
  tecladoVersus.querySelectorAll("button").forEach((boton) => {
    const tecla = boton.getBoundingClientRect();
    boton.style.setProperty("--absorcion-x", `${centroX - tecla.left - tecla.width / 2}px`);
    boton.style.setProperty("--absorcion-y", `${centroY - tecla.top - tecla.height / 2}px`);
  });
}

function prepararTeclasRotasVersus() {
  teclasRotasVersus.replaceChildren();
  const marco = marcoVersus.getBoundingClientRect();
  const teclado = tecladoVersus.getBoundingClientRect();
  const anchoUtil = Math.max(120, marco.width - 52);
  const altoUtil = Math.max(90, marco.height - 48);
  teclasRotasVersus.style.setProperty("--explosion-x", `${teclado.left - marco.left + teclado.width / 2}px`);
  teclasRotasVersus.style.setProperty("--explosion-y", `${teclado.top - marco.top + teclado.height / 2}px`);
  [...tecladoVersus.querySelectorAll("button")].forEach((boton, indice) => {
    const origen = boton.getBoundingClientRect();
    const tecla = document.createElement("span");
    const inicioX = origen.left - marco.left;
    const inicioY = origen.top - marco.top;
    const destino = (salto, factor) => ((indice * factor + salto) % 97) / 96;
    tecla.textContent = boton.textContent;
    tecla.style.left = `${inicioX}px`;
    tecla.style.top = `${inicioY}px`;
    tecla.style.setProperty("--rotura-x1", `${24 + destino(11, 37) * anchoUtil - inicioX}px`);
    tecla.style.setProperty("--rotura-y1", `${20 + destino(29, 53) * altoUtil - inicioY}px`);
    tecla.style.setProperty("--rotura-x2", `${24 + destino(47, 71) * anchoUtil - inicioX}px`);
    tecla.style.setProperty("--rotura-y2", `${20 + destino(67, 41) * altoUtil - inicioY}px`);
    tecla.style.setProperty("--rotura-x3", `${24 + destino(83, 29) * anchoUtil - inicioX}px`);
    tecla.style.setProperty("--rotura-y3", `${20 + destino(5, 79) * altoUtil - inicioY}px`);
    tecla.style.setProperty("--giro-rotura", `${(indice % 2 ? -1 : 1) * (260 + (indice % 7) * 38)}deg`);
    tecla.style.setProperty("--demora-rotura", `${460 + (indice % 9) * 16}ms`);
    tecla.style.setProperty("--duracion-rotura", `${1550 + (indice % 6) * 120}ms`);
    teclasRotasVersus.appendChild(tecla);
  });
  teclasRotasVersus.classList.add("activa");
}

function prepararBarridoHieloNivorVersus(milisegundos) {
  const fuentes = [
    "assets/images/elementos/hielo-pantalla-nivor-1.png",
    "assets/images/elementos/hielo-pantalla-nivor-2.png",
    "assets/images/elementos/hielo-pantalla-nivor-3.png",
  ];
  const fragmento = document.createDocumentFragment();
  congelacionNivorVersus.classList.toggle(
    "desde-rival",
    animacionHabilidadVersus.classList.contains("desde-rival"),
  );

  fuentes.forEach((fuente, indice) => {
    const capa = document.createElement("i");
    capa.className = `barrido-hielo-nivor barrido-hielo-nivor-${indice + 1}`;
    capa.setAttribute("aria-hidden", "true");
    capa.style.backgroundImage = `url("${fuente}")`;
    capa.style.setProperty("--opacidad-hielo", indice === 0 ? ".97" : indice === 1 ? ".2" : ".13");
    capa.style.setProperty("--retraso-barrido", "0ms");
    capa.style.setProperty("--duracion-barrido", `${milisegundos}ms`);
    fragmento.appendChild(capa);
  });

  const frenteEscarcha = document.createElement("img");
  frenteEscarcha.className = "frente-escarcha-nivor";
  frenteEscarcha.src = "assets/images/elementos/estela-escarcha-nivor.png";
  frenteEscarcha.alt = "";
  frenteEscarcha.setAttribute("aria-hidden", "true");
  fragmento.appendChild(frenteEscarcha);

  const grietas = document.createElement("b");
  grietas.setAttribute("aria-hidden", "true");
  congelacionNivorVersus.replaceChildren(fragmento, grietas);
}

function aplicarEfectoVisualHabilidadVersus(efecto, milisegundos, alTerminar = null) {
  limpiarEfectoVisualHabilidadVersus();
  if (!efecto || milisegundos <= 0) {
    if (adaptadorSalasVersus.proveedor === "supabase" && partidaOnlineVersus) {
      actualizarTecladoPartidaOnline(partidaOnlineVersus);
    } else {
      sincronizarTecladoDemoVersus();
    }
    return;
  }

  if (efecto === "roots") {
    if(partidaOnlineVersus && usaUnionVersus(true))tecladoVersus.classList.add('efecto-descarga-union');
    else {
      tecladoVersus.classList.add("efecto-raices");
      desafioJugadorVersus.classList.add("efecto-raices-desafio");
    }
  }
  if (efecto === "roar") {
    tecladoVersus.classList.add("efecto-rugido");
    desafioJugadorVersus.classList.add("efecto-rugido-desafio");
  }
  if (efecto === "shuffle") {
    tecladoVersus.classList.add("efecto-caos");
    desafioJugadorVersus.classList.add("efecto-caos-desafio");
    iniciarCaosContinuoTecladoVersus();
  }
  if (efecto === "invert") {
    marcoVersus.style.setProperty("--duracion-inversion-lunar", `${milisegundos}ms`);
    marcoVersus.classList.add("efecto-inversion-lunar");
  }
  if (efecto === "black_hole") {
    prepararAgujeroNegroTecladoVersus();
    tecladoVersus.style.setProperty("--duracion-agujero-negro", `${milisegundos}ms`);
    tecladoVersus.classList.add("efecto-agujero-negro");
    desafioJugadorVersus.style.setProperty("--duracion-agujero-negro", `${milisegundos}ms`);
    desafioJugadorVersus.classList.add("efecto-agujero-negro-desafio");
  }
  if (efecto === "key_bounce") {
    prepararTeclasRotasVersus();
    tecladoVersus.classList.add("efecto-teclas-rotas");
    desafioJugadorVersus.classList.add("efecto-ruptura-desafio");
  }
  if (efecto === "ice_screen") {
    prepararBarridoHieloNivorVersus(milisegundos);
    marcoVersus.style.setProperty("--duracion-invierno-absoluto", `${milisegundos}ms`);
    marcoVersus.classList.add("efecto-invierno-absoluto");
    tecladoVersus.classList.add("efecto-congelado");
    congelacionNivorVersus.classList.add("activa");
  }
  if (efecto === "key_theft") {
    prepararHurtoTeclasKalamoVersus();
    tecladoVersus.classList.add("efecto-hurto-teclas");
    desafioJugadorVersus.classList.add("efecto-tinta-bestia-desafio");
  }
  if (["roots", "black_hole", "key_bounce", "ice_screen", "key_theft"].includes(efecto)) tecladoVersus.querySelectorAll("button").forEach((boton) => { boton.disabled = true; });

  demoVersus.temporizadorEfectoHabilidad = setTimeout(() => {
    demoVersus.temporizadorEfectoHabilidad = null;
    const restaurarConAnimacion = tecladoVersus.classList.contains("efecto-caos");
    detenerCaosContinuoTecladoVersus();
    tecladoVersus.classList.remove('efecto-descarga-union');
    tecladoVersus.classList.remove("efecto-raices", "efecto-rugido", "efecto-caos", "efecto-agujero-negro", "efecto-teclas-rotas", "efecto-congelado", "efecto-hurto-teclas");
    tecladoVersus.style.removeProperty("--duracion-agujero-negro");
    desafioJugadorVersus.classList.remove(
      "efecto-raices-desafio",
      "efecto-rugido-desafio",
      "efecto-caos-desafio",
      "efecto-agujero-negro-desafio",
      "efecto-ruptura-desafio",
      "efecto-tinta-bestia-desafio",
    );
    desafioJugadorVersus.style.removeProperty("--duracion-agujero-negro");
    teclasRotasVersus.classList.remove("activa");
    teclasRotasVersus.replaceChildren();
    hurtoTeclasKalamoVersus.classList.remove("activa", "desde-rival");
    hurtoTeclasKalamoVersus.replaceChildren();
    demoVersus.teclasRobadasJugador.clear();
    tecladoVersus.querySelectorAll("button").forEach((boton) => {
      if (!boton.classList.contains("tecla-robada-kalamo")) return;
      boton.classList.remove("tecla-robada-kalamo");
      boton.style.removeProperty("--succion-x");
      boton.style.removeProperty("--succion-y");
      boton.style.removeProperty("--tinta-demora");
      boton.style.removeProperty("--bestia-vuelo-x");
      boton.style.removeProperty("--bestia-vuelo-y");
      boton.style.removeProperty("--bestia-giro");
      boton.classList.add("tecla-regresando-kalamo");
      setTimeout(() => boton.classList.remove("tecla-regresando-kalamo"), 520);
    });
    marcoVersus.classList.remove("efecto-inversion-lunar");
    marcoVersus.style.removeProperty("--duracion-inversion-lunar");
    marcoVersus.classList.remove("efecto-invierno-absoluto");
    marcoVersus.style.removeProperty("--duracion-invierno-absoluto");
    congelacionNivorVersus.classList.remove("activa");
    restaurarOrdenTecladoVersus(restaurarConAnimacion);
    if (adaptadorSalasVersus.proveedor === "supabase" && partidaOnlineVersus) {
      actualizarTecladoPartidaOnline(partidaOnlineVersus);
    } else {
      sincronizarTecladoDemoVersus();
    }
    if (alTerminar) alTerminar();
  }, milisegundos);
}

function obtenerPistaLupaVersus(palabra, letrasUsadas) {
  const pendientes = [...new Set([...motorDePalabras().obtenerClavePalabra(palabra)])]
    .filter((letra) => !letrasUsadas.has(letra));
  return pendientes[Math.floor(Math.random() * pendientes.length)] || "";
}

function obtenerLetraIncorrectaDisponibleVersus(palabra, letrasUsadas) {
  const clave = obtenerClavePalabraVersus(palabra);
  const opciones = filasTeclado.flat().filter(
    (letra) => !clave.includes(letra) && !letrasUsadas.has(letra),
  );
  return opciones[Math.floor(Math.random() * opciones.length)] || "";
}

let temporizadorCalaveraTeclado = null;

function limpiarQuemaduraTecladoVersus() {
  limpiarCalaveraTecladoVersus();
  tecladoVersus.querySelectorAll("button").forEach((boton) => {
    boton.classList.remove("tecla-carbonizada", "tecla-calavera-ignea", "impacto-recibido");
  });
}

function limpiarCalaveraTecladoVersus() {
  clearTimeout(temporizadorCalaveraTeclado);
  temporizadorCalaveraTeclado = null;
  tecladoVersus.classList.remove('efecto-calavera-azrak');
}

function mostrarCalaveraTecladoVersus(alTerminar, milisegundos = 2000) {
  limpiarCalaveraTecladoVersus();
  void tecladoVersus.offsetWidth;
  tecladoVersus.classList.add('efecto-calavera-azrak');
  bloquearTecladoDemoVersus();
  temporizadorCalaveraTeclado = setTimeout(() => {
    limpiarCalaveraTecladoVersus();
    if (demoVersus.partidaFinalizada || demoVersus.finalizadoJugador) return;
    alTerminar();
    if (adaptadorSalasVersus.proveedor === 'supabase' && partidaOnlineVersus) {
      actualizarTecladoPartidaOnline(partidaOnlineVersus);
    } else {
      sincronizarTecladoDemoVersus();
    }
  }, milisegundos);
}

function animarTeclaCalaveraIgneaVersus(letra, recibida = false, presentar = true) {
  if (recibida && presentar) {
    mostrarCalaveraTecladoVersus(() => animarTeclaCalaveraIgneaVersus(letra, true, false));
    return;
  }
  const tecla = [...tecladoVersus.querySelectorAll("button")]
    .find((boton) => boton.textContent === letra);
  if (!tecla) return;
  tecla.classList.remove("tecla-calavera-ignea", "impacto-recibido");
  void tecla.offsetWidth;
  tecla.classList.add("tecla-calavera-ignea");
  tecla.classList.add('tecla-carbonizada');
  if (recibida) tecla.classList.add("impacto-recibido");
  setTimeout(() => tecla.classList.remove("tecla-calavera-ignea", "impacto-recibido"), 2600);
}

function aplicarFalloForzadoRivalLocalVersus() {
  const palabra = obtenerPalabraActualRivalVersus();
  const letra = obtenerLetraIncorrectaDisponibleVersus(palabra, demoVersus.letrasRival);
  if (!letra) return "";
  const turno = motorDePalabras().evaluarLetra({
    palabra,
    letras: [...demoVersus.letrasRival],
    errores: demoVersus.erroresRival,
    letra,
  });
  demoVersus.letrasRival = new Set(turno.letras);
  demoVersus.erroresRival = turno.errores;
  actualizarIntentosVersus(document.getElementById("intentosVersusDos"), turno.errores, "El rival");
  mostrarEstadoProgresoVersus(document.getElementById("estadoProgresoDos"), `Azrak forzó la ${letra}`, "error");
  actualizarProgresosVersus();
  if (turno.sinIntentos) avanzarPalabraRivalVersus(false);
  return letra;
}

function aplicarFalloForzadoJugadorLocalVersus(presentar = true) {
  if (presentar) {
    const palabraActual = obtenerPalabraActualJugadorVersus();
    mostrarCalaveraTecladoVersus(() => {
      if (obtenerPalabraActualJugadorVersus() === palabraActual) aplicarFalloForzadoJugadorLocalVersus(false);
    });
    return;
  }
  const palabra = obtenerPalabraActualJugadorVersus();
  const letra = obtenerLetraIncorrectaDisponibleVersus(palabra, demoVersus.letrasJugador);
  if (!letra) return;
  const turno = motorDePalabras().evaluarLetra({
    palabra,
    letras: [...demoVersus.letrasJugador],
    errores: demoVersus.erroresJugador,
    letra,
  });
  demoVersus.letrasJugador = new Set(turno.letras);
  demoVersus.erroresJugador = turno.errores;
  animarTeclaCalaveraIgneaVersus(letra, true, false);
  vibrarImpactoVersus();
  reproducirSonidoVersus("error", 0.58);
  actualizarIntentosVersus(document.getElementById("intentosVersusUno"), turno.errores, "Jugador 1");
  mostrarEstadoProgresoVersus(document.getElementById("estadoProgresoUno"), `La calavera pulsó ${letra}`, "error");
  actualizarProgresosVersus();
  sincronizarTecladoDemoVersus();
  if (turno.sinIntentos) avanzarPalabraJugadorVersus(false);
}

function actualizarPanelHabilidadVersus(carga = demoVersus.cargaHabilidadJugador, pista = "") {
  const habilidad = descripcionHabilidadVersus(personajeJugadorVersus);
  const lista = carga >= letrasParaHabilidadVersus;
  CombatUI.text(iconoHabilidadVersus, habilidad.icono);
  CombatUI.text(nombreHabilidadVersus, habilidad.nombre);
  CombatUI.text(cargaHabilidadVersus, lista ? "¡Lista para usar!" : `${carga}/${letrasParaHabilidadVersus} letras`);
  progresoHabilidadVersus.style.width = `${Math.min(100, (carga / letrasParaHabilidadVersus) * 100)}%`;
  btnHabilidadVersus.classList.toggle("lista", lista);
  btnHabilidadVersus.disabled = !lista || demoVersus.partidaFinalizada || jugadaOnlineEnCurso;
  CombatUI.attribute(btnHabilidadVersus, "aria-label", lista ? `${habilidad.nombre}: lista para usar` : `${habilidad.nombre}: ${carga} de ${letrasParaHabilidadVersus} letras`,);
  actualizarPistaLupaVersus(pista);
}

let temporizadorRelojKairos = null;
let bloqueoRivalKairosHasta = 0;

function limpiarRelojKairosVersus() {
  clearTimeout(temporizadorRelojKairos);
  temporizadorRelojKairos = null;
  bloqueoRivalKairosHasta = 0;
  tecladoVersus.querySelector(".arena-reloj-kairos")?.remove();
  tecladoVersus.classList.remove("efecto-reloj-kairos");
  CombatUI.attribute(tecladoVersus, "aria-label", "Teclado de combate");
}

function mostrarRelojKairosVersus(milisegundos = 2000) {
  clearTimeout(temporizadorRelojKairos);
  tecladoVersus.querySelector(".arena-reloj-kairos")?.remove();
  tecladoVersus.classList.remove("efecto-reloj-kairos");
  void tecladoVersus.offsetWidth;
  tecladoVersus.classList.add("efecto-reloj-kairos");
  const arena = document.createElement("span");
  arena.className = "arena-reloj-kairos";
  arena.setAttribute("aria-hidden", "true");
  tecladoVersus.append(arena);
  CombatUI.attribute(tecladoVersus, "aria-label", "Kairós envejeció el teclado: teclas bloqueadas durante 2 segundos");
  bloquearTecladoDemoVersus();
  temporizadorRelojKairos = setTimeout(() => {
    temporizadorRelojKairos = null;
    tecladoVersus.querySelector(".arena-reloj-kairos")?.remove();
    tecladoVersus.classList.remove("efecto-reloj-kairos");
    CombatUI.attribute(tecladoVersus, "aria-label", "Teclado de combate");
    if (adaptadorSalasVersus.proveedor === "supabase" && partidaOnlineVersus) {
      actualizarTecladoPartidaOnline(partidaOnlineVersus);
    } else {
      sincronizarTecladoDemoVersus();
    }
  }, milisegundos);
}

function animarRoboTiempoKairosVersus(desdeRival = false, segundos = 20) {
  if (desdeRival && !demoVersus.partidaFinalizada && !demoVersus.finalizadoJugador) mostrarRelojKairosVersus();
  const panel = desdeRival ? tiempoVersusUno : tiempoVersusDos;
  panel.style.setProperty("--segundos-robados", `"-${segundos} s"`);
  panel.classList.remove("tiempo-robado-kairos");
  void panel.offsetWidth;
  panel.classList.add("tiempo-robado-kairos");
  setTimeout(() => panel.classList.remove("tiempo-robado-kairos"), 1100);
}

function aplicarRoboTiempoLocalVersus(desdeRival = false, segundos = 20) {
  if (desdeRival) {
    demoVersus.tiempoJugador = Math.max(0, demoVersus.tiempoJugador - segundos);
    animarRoboTiempoKairosVersus(true, segundos);
    if (demoVersus.tiempoJugador === 0) agotarTiempoJugadorVersus();
  } else {
    demoVersus.tiempoRival = Math.max(0, demoVersus.tiempoRival - segundos);
    bloqueoRivalKairosHasta = Date.now() + 2000;
    animarRoboTiempoKairosVersus(false, segundos);
    if (demoVersus.tiempoRival === 0) agotarTiempoRivalVersus();
  }
  actualizarTiemposVersus();
}

function activarHabilidadLocalVersus() {
  if (demoVersus.cargaHabilidadJugador < letrasParaHabilidadVersus || demoVersus.partidaFinalizada) return;
  const habilidad = habilidadesVersus[personajeJugadorVersus];
  demoVersus.cargaHabilidadJugador = 0;
  if (habilidad.efecto === "hint") {
    const pista = obtenerPistaLupaVersus(
      obtenerPalabraActualJugadorVersus(),
      demoVersus.letrasJugador,
    );
    demoVersus.pistaLupaJugador = pista;
    actualizarPanelHabilidadVersus(0);
    reproducirAnimacionHabilidadVersus(personajeJugadorVersus, {
      pista,
      alImpactar: () => {
        actualizarPanelHabilidadVersus(0, pista);
        mostrarAvisoAvanceVersus(usaUnionVersus() ? `El destello reveló la letra ${pista}.` : `La lupa señaló la letra ${pista}.`, "acierto");
        if (usaUnionVersus()) aplicarDescargaUnionVersus(false);
      },
    });
  } else if (habilidad.efecto === "time_steal") {
    reproducirAnimacionHabilidadVersus(personajeJugadorVersus, {
      alImpactar: () => {
        aplicarRoboTiempoLocalVersus(false, habilidad.segundos);
        mostrarVistaImpactoRivalVersus(personajeJugadorVersus);
        mostrarAvisoAvanceVersus(`¡${habilidad.nombre} restó ${habilidad.segundos} segundos!`, "acierto");
      },
    });
  } else if (habilidad.efecto === "forced_miss") {
    reproducirAnimacionHabilidadVersus(personajeJugadorVersus, {
      alImpactar: () => {
        const letraForzada = aplicarFalloForzadoRivalLocalVersus();
        mostrarVistaImpactoRivalVersus(personajeJugadorVersus, letraForzada);
        mostrarAvisoAvanceVersus("¡Calavera Ígnea obligó al rival a fallar!", "acierto");
      },
    });
  } else {
    reproducirAnimacionHabilidadVersus(personajeJugadorVersus, {
      alImpactar: () => {
        demoVersus.efectoRival = habilidad.efecto;
        demoVersus.efectoRivalHasta = Date.now() + habilidad.duracion;
        if (habilidad.efecto === "key_theft") {
          demoVersus.teclasRobadasRival = new Set(elegirTeclasRobadasKalamo());
        }
        mostrarVistaImpactoRivalVersus(personajeJugadorVersus);
        mostrarAvisoAvanceVersus(`¡${habilidad.nombre} afectó al rival!`, "acierto");
      },
    });
  }
  actualizarPanelHabilidadVersus(0);
}

function esNyborRivalTorre() {
  return modoArcadeActivo && !dueloAventuraActivo && !partidaOnlineVersus
    && !tutorialCombateVersus.activo && contextoPalabrasCombate?.mode === 'tower'
    && personajeRivalVersus === 'dragon_hielo';
}

function activarHabilidadRivalLocalVersus() {
  if (demoVersus.cargaHabilidadRival < letrasParaHabilidadVersus || demoVersus.partidaFinalizada) return;
  const habilidad = habilidadesVersus[personajeRivalVersus] || habilidadesVersus.mago;
  const recuperacionHielo = esNyborRivalTorre() ? demoVersus.recuperacionHieloTorre : null;
  // Reserve before scheduling impact: repeated AI calls cannot queue extra freezes.
  if (recuperacionHielo && !recuperacionHielo.reserve(Date.now())) return;
  if (habilidad.efecto === "hint") {
    const pista = obtenerPistaLupaVersus(
      obtenerPalabraActualRivalVersus(),
      demoVersus.letrasRival,
    );
    if (!pista) return;
    demoVersus.pistaLupaRival = pista;
    reproducirAnimacionHabilidadVersus(personajeRivalVersus, { desdeRival: true, alImpactar: () => { if (usaUnionVersus(true)) aplicarDescargaUnionVersus(true); } });
  } else if (habilidad.efecto === "time_steal") {
    reproducirAnimacionHabilidadVersus(personajeRivalVersus, {
      desdeRival: true,
      alImpactar: () => aplicarRoboTiempoLocalVersus(true, habilidad.segundos),
    });
  } else if (habilidad.efecto === "forced_miss") {
    reproducirAnimacionHabilidadVersus(personajeRivalVersus, {
      desdeRival: true,
      alImpactar: aplicarFalloForzadoJugadorLocalVersus,
    });
  } else {
    reproducirAnimacionHabilidadVersus(personajeRivalVersus, {
      desdeRival: true,
      alImpactar: () => aplicarEfectoVisualHabilidadVersus(
        habilidad.efecto,
        habilidad.duracion,
        recuperacionHielo ? () => recuperacionHielo.finish(Date.now()) : null,
      ),
    });
  }
  demoVersus.cargaHabilidadRival = 0;
  mostrarAvisoAvanceVersus(`El rival activó ${descripcionHabilidadVersus(personajeRivalVersus, true).nombre}.`, "error");
}

async function activarHabilidadVersus() {
  if (btnHabilidadVersus.disabled) return;
  if (tutorialCombateVersus.activo) {
    if (pasoActualTutorialVersus === 4) lanzarHabilidadTutorialVersus();
    return;
  }
  if (modoArcadeActivo&&torreEnCurso) {btnHabilidadVersus.disabled=true;await torreAutoritativa.send('ability');return;}
  if (autoridadDueloAventura?.active()) {
    btnHabilidadVersus.disabled = true;
    await autoridadDueloAventura.send({op:'ability'});
    return;
  }
  if (adaptadorSalasVersus.proveedor !== "supabase") {
    activarHabilidadLocalVersus();
    return;
  }
  jugadaOnlineEnCurso = true;
  actualizarPanelHabilidadVersus(partidaOnlineVersus?.me?.abilityCharge || 0, partidaOnlineVersus?.me?.abilityHint || "");
  try {
    await adaptadorSalasVersus.activarHabilidad();
  } catch (error) {
    mostrarAvisoAvanceVersus(error.message || "No pudimos activar la habilidad.", "error");
  } finally {
    jugadaOnlineEnCurso = false;
    if (partidaOnlineVersus) renderizarPartidaOnline(partidaOnlineVersus);
  }
}

btnHabilidadVersus.addEventListener("click", activarHabilidadVersus);

// Duelo local de cinco rondas. En línea, las palabras y jugadas del rival
// llegan desde el otro dispositivo en lugar de esta simulación.
const bancosPalabrasVersus = SpanishWordBanks.versus;
function usarBancoRevisado(mode = contextoPalabrasCombate?.mode || 'versus') {
  if (mode === 'tutorial') return false;
  const sala = adaptadorSalasVersus?.proveedor === 'supabase' && !modoArcadeActivo && !dueloAventuraActivo ? adaptadorSalasVersus.obtenerSala() : null;
  return !sala?.id || (sala.versionPalabras || partidaOnlineVersus?.wordBankVersion) === 'reviewed-v2';
}
function obtenerBancosVersusIdioma(idioma, mode = contextoPalabrasCombate?.mode || 'versus') {
  if (usarBancoRevisado(mode) && globalThis.ReviewedWordBanks?.banks[idioma]) return ReviewedWordBanks.banks[idioma];
  if (idioma === 'es') return bancosPalabrasVersus;
  const proveedor = mode === 'versus' || mode === 'online' ? globalThis.ExpandedVersusWordBanks : globalThis.LocalVersusWordBanks;
  const bancos = proveedor?.banks[idioma];
  return bancos && Object.keys(bancosPalabrasVersus).every(tema => Array.isArray(bancos[tema]) && bancos[tema].length >= 40) ? bancos : null;
}

function obtenerBancosPalabrasVersus() {
  const idioma = contextoPalabrasCombate?.language || 'es';
  return obtenerBancosVersusIdioma(idioma) || bancosPalabrasVersus;
}
const nombresTematicasVersus = {
  paises: "Países",
  frutas: "Frutas",
  animales: "Animales",
  invertebrados: "Insectos y otros invertebrados",
  comidas: "Comidas",
  profesiones: "Profesiones",
  deportes: "Deportes",
  transportes: "Transportes",
  objetos: "Objetos",
  naturaleza: "Naturaleza",
  nombres: "Nombres",
};
const arenasVersus = [
  { src: "assets/images/fondos/desierto-1.png", alt: "Ruinas antiguas de combate" },
  { src: "assets/images/fondos/bosque-1.png", alt: "Sendero del bosque encantado" },
  { src: "assets/images/fondos/bosque-6.png", alt: "Bosque misterioso de combate" },
];
const duracionPartidaVersus = VersusEngine.CONFIG.duracionSegundos;
const maximoPalabrasVersus = VersusEngine.CONFIG.maximoPalabras;
const vidasInicialesVersus = VersusEngine.CONFIG.vidasIniciales;
const minimoLetrasPalabraVersus = 3;
const maximoLetrasPalabraVersus = 12;
const maximoErroresVersus = 6;
const intervaloJugadaRivalVersus = 3000;
const probabilidadAciertoRivalVersus = 0.56;
const duracionEntradaDueloVersus = 3200;

function obtenerIntervaloJugadaRivalVersus() {
  if (dueloAventuraActivo) {
    return dueloAventuraActivo.intervaloRival || intervaloJugadaRivalVersus;
  }
  if (!modoArcadeActivo) return modoPruebasActivo
    ? intervaloJugadaRivalVersus * 4
    : intervaloJugadaRivalVersus;
  const rival = personajeRivalVersus === 'dragon_hielo' && !esNyborRivalTorre() ? null : personajeRivalVersus;
  return ArcadeRules.rivalInterval(pisoCombateArcade, rival);
}

function obtenerProbabilidadAciertoRivalVersus() {
  if (dueloAventuraActivo) {
    return dueloAventuraActivo.probabilidadRival || probabilidadAciertoRivalVersus;
  }
  if (!modoArcadeActivo) return probabilidadAciertoRivalVersus;
  const precisionBase = Math.min(.82, .43 + pisoCombateArcade * .055);
  return esNyborRivalTorre() ? ArcadeRules.rivalAccuracy(precisionBase, personajeRivalVersus) : precisionBase;
}
const srcExploradorBaseVersus = "assets/images/personajes/versus/explorador-base.png";
const srcExploradorLupaVersus = "assets/images/personajes/versus/explorador-lupa.png";
const srcExploradorPreparaBumeran = "assets/images/personajes/versus/explorador-bumeran-preparacion.png";
const srcExploradorLanzaBumeran = "assets/images/personajes/versus/explorador-bumeran-lanzamiento.png";
const srcMagoBaseVersus = "assets/images/personajes/versus/mago-base.png";
const srcMagoAtaqueVersus = "assets/images/personajes/versus/mago-ataque.png";
const srcGuardianaBaseVersus = "assets/images/personajes/coleccion/guardiana-bosque-base.png";
const srcGuardianaAtaqueVersus = "assets/images/personajes/coleccion/guardiana-bosque-ataque-raices.png";
const srcDragonBaseVersus = "assets/images/personajes/versus/dragon-base.png";
const srcDragonAtaqueVersus = "assets/images/personajes/versus/dragon-ataque.png";
const srcHombreLoboBaseVersus = "assets/images/personajes/versus/hombre-lobo-base.png";
const srcHombreLoboHumanoVersus = "assets/images/personajes/versus/hombre-lobo-humano.png";
const srcHombreLoboTransformacionVersus = "assets/images/personajes/versus/hombre-lobo-transformacion.png";
const srcHombreLoboAullidoVersus = "assets/images/personajes/versus/hombre-lobo-aullido.png";
const srcHombreLoboZarpazoVersus = "assets/images/personajes/versus/hombre-lobo-zarpazo.png";
const srcHombreLoboSaltoVersus = "assets/images/personajes/versus/hombre-lobo-salto-lunar.png";
const srcHombreLoboImpactoVersus = "assets/images/personajes/versus/hombre-lobo-impacto-v3.webp";
const srcShadowBaseVersus = "assets/images/personajes/versus/t-shadow-base.png";
const srcShadowAtaqueVersus = "assets/images/personajes/versus/t-shadow-ataque.png";
const srcShadowImpactoVersus = "assets/images/personajes/versus/t-shadow-impacto.png";
const srcShadowVictoriaVersus = "assets/images/personajes/versus/t-shadow-victoria.png";
const srcGuardianAlbaBaseVersus = "assets/images/personajes/versus/guardian-alba-base.png";
const srcGuardianAlbaAtaqueVersus = "assets/images/personajes/versus/guardian-alba-ataque.png";
const srcGuardianAlbaHabilidadVersus = "assets/images/personajes/versus/guardian-alba-habilidad.png";
const srcGuardianAlbaImpactoVersus = "assets/images/personajes/versus/guardian-alba-impacto.png";
const srcGuardianAlbaFinalCargaVersus = "assets/images/personajes/versus/guardian-alba-final-carga-sin-rayo.png";
const srcGuardianAlbaVictoriaVersus = "assets/images/personajes/versus/guardian-alba-victoria.png";
const srcDragonHieloBaseVersus = "assets/images/personajes/versus/dragon-hielo-base.png";
const srcDragonHieloAtaqueVersus = "assets/images/personajes/versus/dragon-hielo-ataque-v2.png";
const srcDragonHieloVueloVersus = "assets/images/personajes/versus/dragon-hielo-vuelo.png";
const srcDragonHieloAleteoAltoVersus = "assets/images/personajes/versus/dragon-hielo-aleteo-alto.png";
const srcDragonHieloAleteoBajoVersus = "assets/images/personajes/versus/dragon-hielo-aleteo-bajo.png";
const srcDragonHieloDescensoAltoVersus = "assets/images/personajes/versus/dragon-hielo-aterrizaje-alto-v2.png";
const srcDragonHieloDescensoBajoVersus = "assets/images/personajes/versus/dragon-hielo-aterrizaje-bajo-v2.png";
const srcDragonHieloImpactoVersus = "assets/images/personajes/versus/dragon-hielo-impacto.png";
const srcAzrakBaseVersus = "assets/images/personajes/versus/azrak-base.png";
const srcAzrakAtaqueVersus = "assets/images/personajes/versus/azrak-ataque.png";
const srcAzrakImpactoVersus = "assets/images/personajes/versus/azrak-impacto.png";
const srcKalamoBaseVersus = "assets/images/personajes/versus/kalamo-base.png";
const srcKalamoAtaqueVersus = "assets/images/personajes/versus/kalamo-ataque.png";
const srcKalamoHabilidadVersus = "assets/images/personajes/versus/kalamo-habilidad.png";
const srcKalamoImpactoVersus = "assets/images/personajes/versus/kalamo-impacto.png";
const srcKairosSeleccionVersus = "assets/images/personajes/versus/kairos-seleccion-v2.png";
const srcKairosBaseVersus = "assets/images/personajes/versus/kairos-combate-v1.png";
const srcKairosImpactoVersus = "assets/images/personajes/versus/kairos-impacto-duelo-v1.png";
const srcKairosAtaqueVersus = "assets/images/personajes/versus/kairos-ataque-v2.png";
const srcExploradorEnvejecidoKairosVersus = "assets/images/personajes/versus/explorador-envejecido-kairos-v2.png";
const srcExploradorAncianoKairosVersus = "assets/images/personajes/versus/explorador-anciano-kairos-v2.png";
const imagenesEdadKairosVersus = Object.freeze({
  kairos: Object.freeze({ intermedia: "assets/images/personajes/versus/kairos-envejecido-kairos-v1.png", anciana: "assets/images/personajes/versus/kairos-anciano-kairos-v1.png" }),
  explorador: Object.freeze({ intermedia: srcExploradorEnvejecidoKairosVersus, anciana: srcExploradorAncianoKairosVersus }),
  mago: Object.freeze({ intermedia: "assets/images/personajes/versus/mago-envejecido-kairos-v1.png", anciana: "assets/images/personajes/versus/mago-anciano-kairos-v1.png" }),
  guardiana: Object.freeze({ intermedia: "assets/images/personajes/versus/guardiana-envejecida-kairos-v1.png", anciana: "assets/images/personajes/versus/guardiana-anciana-kairos-v1.png" }),
  dragon: Object.freeze({ intermedia: "assets/images/personajes/versus/dragon-adulto-kairos-v1.png", anciana: "assets/images/personajes/versus/dragon-anciano-kairos-v1.png" }),
  hombre_lobo: Object.freeze({ intermedia: "assets/images/personajes/versus/hombre-lobo-envejecido-kairos-v1.png", anciana: "assets/images/personajes/versus/hombre-lobo-anciano-kairos-v1.png" }),
  t_shadow: Object.freeze({ intermedia: "assets/images/personajes/versus/t-shadow-envejecido-kairos-v1.png", anciana: "assets/images/personajes/versus/t-shadow-anciano-kairos-v1.png" }),
  guardian_alba: Object.freeze({ intermedia: "assets/images/personajes/versus/guardian-alba-envejecido-kairos-v1.png", anciana: "assets/images/personajes/versus/guardian-alba-anciano-kairos-v1.png" }),
  dragon_hielo: Object.freeze({ intermedia: "assets/images/personajes/versus/dragon-hielo-envejecido-kairos-v1.png", anciana: "assets/images/personajes/versus/dragon-hielo-anciano-kairos-v1.png" }),
  azrak: Object.freeze({ intermedia: "assets/images/personajes/versus/azrak-envejecido-kairos-v1.png", anciana: "assets/images/personajes/versus/azrak-anciano-kairos-v1.png" }),
  kalamo: Object.freeze({ intermedia: "assets/images/personajes/versus/kalamo-envejecido-kairos-v1.png", anciana: "assets/images/personajes/versus/kalamo-anciano-kairos-v1.png" }),
});
const imagenesFinalKairosVersus = Object.freeze({
  kairos: "assets/images/personajes/versus/kairos-final-kairos-v1.png",
  explorador: "assets/images/personajes/versus/kairos-final-explorador-concepto-v1.png",
  mago: "assets/images/personajes/versus/kairos-final-mago-v1.png",
  guardiana: "assets/images/personajes/versus/kairos-final-guardiana-v1.png",
  dragon: "assets/images/personajes/versus/kairos-final-dragon-v1.png",
  hombre_lobo: "assets/images/personajes/versus/kairos-final-hombre-lobo-v1.png",
  t_shadow: "assets/images/personajes/versus/kairos-final-t-shadow-v1.png",
  guardian_alba: "assets/images/personajes/versus/kairos-final-guardian-alba-v1.png",
  dragon_hielo: "assets/images/personajes/versus/kairos-final-dragon-hielo-v1.png",
  azrak: "assets/images/personajes/versus/kairos-final-azrak-v1.png",
  kalamo: "assets/images/personajes/versus/kairos-final-kalamo-v1.png",
});
const personajesVersus = {
  explorador: {
    nombre: "Aren",
    base: srcExploradorBaseVersus,
    ataque: "bumeran",
    final: "trampa-selvatica",
  },
  mago: {
    nombre: "Zafir",
    base: srcMagoBaseVersus,
    ataque: "magia",
    final: "eclipse-violeta",
  },
  guardiana: {
    nombre: "Guardiana",
    base: srcGuardianaBaseVersus,
    ataque: "raices",
    final: "prision-esmeralda",
  },
  dragon: {
    nombre: "Nimbus",
    base: srcDragonBaseVersus,
    ataque: "rugido-dragon",
    final: "llamado-matriarca",
  },
  hombre_lobo: {
    nombre: "Hombre Lobo",
    base: srcHombreLoboBaseVersus,
    ataque: "zarpazo-feral",
    final: "caceria-luna-llena",
  },
  t_shadow: {
    nombre: "T. Shadow",
    base: srcShadowBaseVersus,
    ataque: "corte-sombrio",
    final: "legion-umbria",
  },
  guardian_alba: {
    nombre: "A. Lumen",
    base: srcGuardianAlbaBaseVersus,
    ataque: "corte-solar",
    final: "juicio-amanecer",
  },
  dragon_hielo: {
    nombre: "Nivor",
    base: srcDragonHieloBaseVersus,
    ataque: "aliento-glacial",
    final: "cero-absoluto",
  },
  azrak: {
    nombre: "Azrak",
    base: srcAzrakBaseVersus,
    ataque: "corte-infernal",
    final: "eclipse-infernal",
  },
  kalamo: {
    nombre: "Kálamo",
    base: srcKalamoBaseVersus,
    ataque: "latigazo-tinta",
    final: "libro-palabras-perdidas",
  },
  kairos: {
    nombre: "Kairós",
    base: srcKairosBaseVersus,
    ataque: "aguja-tiempo",
    final: "siglos-en-un-segundo",
  },
};
const clasesVictimasKairosVersus = Object.freeze(
  Object.keys(personajesVersus).map((personaje) => `kairos-victima-${personaje}`),
);
const habilidadesVersus = Object.freeze({
  explorador: { nombre: "Lupa", icono: "🔍", efecto: "hint", duracion: 0 },
  guardiana: { nombre: "Enredo de raíces", icono: "🌿", efecto: "roots", duracion: 5000 },
  dragon: { nombre: "Rugido", icono: "🐉", efecto: "roar", duracion: 5000 },
  mago: { nombre: "Caos arcano", icono: "🔮", efecto: "shuffle", duracion: 5000 },
  hombre_lobo: { nombre: "Inversión lunar", icono: "🌕", efecto: "invert", duracion: 5000 },
  t_shadow: { nombre: "Vacío devorador", icono: "🌑", efecto: "black_hole", duracion: 5000 },
  guardian_alba: { nombre: "Ruptura celeste", icono: "☀️", efecto: "key_bounce", duracion: 5000 },
  dragon_hielo: { nombre: "Invierno absoluto", icono: "❄️", efecto: "ice_screen", duracion: 5000 },
  azrak: { nombre: "Calavera Ígnea", icono: "💀", efecto: "forced_miss", duracion: 0 },
  kalamo: { nombre: "Bestia del Tintero", icono: "🦏", efecto: "key_theft", duracion: 5000 },
  kairos: { nombre: "Robo de instantes", icono: "⏳", efecto: "time_steal", duracion: 0, segundos: 20 },
});
const letrasParaHabilidadVersus = VersusEngine.CONFIG.letrasParaHabilidad;
let personajeJugadorVersus = "explorador";
let personajeRivalVersus = "mago";

const configuracionesDuelosAventura = Object.freeze({
  calamo_desierto: {
    escenario: 1, mision: 5, rival: "kalamo",
    etiqueta: "EL LADRÓN DE PALABRAS · CÁLAMO",
    arena: "assets/images/fondos/desierto-6.png",
    altArena: "Caravana enterrada del Desierto Perdido",
    intervaloRival: 3000, probabilidadRival: 0.54,
  },
  kairos_bosque: {
    escenario: 0, mision: 1, rival: "kairos",
    etiqueta: "EL DESAFÍO DEL TIEMPO · KAIRÓS",
    arena: "assets/images/fondos/bosque-2.png",
    altArena: "Sendero del Bosque Encantado ante Kairós",
    intervaloRival: 3200, probabilidadRival: 0.48,
  },
  shadow_final: {
    escenario: 4, mision: 9, rival: "t_shadow",
    etiqueta: "ÚLTIMO CENTINELA · SHADOW",
    arena: "assets/images/fondos/reino-azrak/trono-v1.png",
    altArena: "Umbral del trono de Azrak", intervaloRival: 2300, probabilidadRival: 0.69,
  },
  shadow_primero: {
    escenario: 4, mision: 2, rival: "t_shadow",
    etiqueta: "LA SOMBRA DEL CENTINELA · SHADOW",
    arena: "assets/images/fondos/reino-azrak/torre-centinela-v1.png",
    altArena: "Primer encuentro con Shadow frente a la torre",
    intervaloRival: 2700, probabilidadRival: 0.59,
  },
  azrak_final: {
    escenario: 4, mision: 9, rival: "azrak",
    etiqueta: "BATALLA FINAL · AZRAK",
    arena: "assets/images/fondos/reino-azrak/trono-v1.png",
    altArena: "Trono del Quinto Sello", intervaloRival: 2100, probabilidadRival: 0.73,
  },
  hombre_lobo: {
    escenario: 0,
    mision: 5,
    rival: "hombre_lobo",
    etiqueta: "PRUEBA DEL GUARDIÁN DE LA LUNA",
    arena: "assets/images/fondos/bosque-6.png",
    altArena: "Claro lunar del Bosque Encantado",
  },
  guardiana: {
    escenario: 0,
    mision: 9,
    rival: "guardiana",
    etiqueta: "PRUEBA DE LA GUARDIANA",
    arena: "assets/images/fondos/bosque-10-apagado.png",
    altArena: "Portal dormido del Bosque Encantado",
  },
  mago_desierto: {
    escenario: 1,
    mision: 9,
    rival: "mago",
    etiqueta: "PRUEBA FINAL DEL CRISTAL DORADO",
    arena: "assets/images/fondos/desierto-10.png",
    altArena: "Santuario del Cristal Dorado en el Desierto Perdido",
  },
  nimbus_cumbres: {
    escenario: 2,
    mision: 9,
    rival: "dragon",
    etiqueta: "JURAMENTO DEL PEQUEÑO GUARDIÁN",
    arena: "assets/images/fondos/cumbres-10.png",
    altArena: "Arena celeste del juramento de Nimbus",
  },
  nivor_glacial: {
    escenario: 3,
    mision: 5,
    rival: "dragon_hielo",
    etiqueta: "PRIMER DUELO CONTRA NIVOR",
    arena: "assets/images/fondos/hielo-6.png",
    altArena: "Arena glacial ante la fortaleza de Nivor",
    intervaloRival: 2700,
    probabilidadRival: 0.62,
  },
  nivor_cero_absoluto: {
    escenario: 3,
    mision: 9,
    rival: "dragon_hielo",
    etiqueta: "BATALLA FINAL · CERO ABSOLUTO",
    arena: "assets/images/fondos/hielo-10.png",
    altArena: "Cumbre del Cero Absoluto bajo la aurora",
    intervaloRival: 1900,
    probabilidadRival: 0.76,
  },
});

function sincronizarTecladoDueloAventura() {
  const estado = estadoCombateAutoritativo();
  if (!estado?.player) return;
  const jugador = estado.player;
  const bloqueado = (modoArcadeActivo&&torreEnCurso&&(!torreAutoritativa.active()||torreAutoritativa.paused()||!navigator.onLine)) || !estado.started || estado.finished || jugador.finished
    || ['roots','black_hole','key_bounce','ice_screen','key_theft','time_steal','forced_miss'].includes(jugador.effect);
  tecladoVersus.querySelectorAll('button').forEach(boton => {
    const usada = jugador.letters.includes(boton.textContent);
    const pendiente = letrasPendientesDueloAventura.has(jugador.index + ':' + boton.textContent);
    boton.disabled = bloqueado || usada || pendiente;
    boton.dataset.entradaDuelo = usada ? 'confirmada' : pendiente ? 'pendiente' : '';
    boton.setAttribute('aria-busy', pendiente ? 'true' : 'false');
  });
}

function mostrarProgresoDueloAventura(estado) {
  if (!estado?.player) return;
  for (const [actor, numero] of [['player','Uno'],['npc','Dos']]) {
    const jugador = estado[actor];
    const elemento = document.getElementById('palabraVersus' + numero);
    const progreso = jugador.finished
      ? GameUI.key('adventure.combat.words',{count:jugador.completed})
      : jugador.mask.map(letra => letra || '_').join(' ');
    GameUI.text(elemento, progreso);
    GameUI.attribute(elemento,'aria-label',GameUI.key('adventure.combat.progress',{progress:progreso}));
    ajustarPalabraLargaVersus(elemento,jugador.mask.length);
    CombatUI.text(numero === 'Uno' ? tituloProgresoUno : tituloProgresoDos,
      `${numero === 'Uno' ? 'TU DESAFÍO' : 'RIVAL'} · ${(nombresTematicasVersus[jugador.theme] || jugador.theme).toUpperCase()} ${VersusEngine.obtenerEtiquetaRonda(jugador.index)}`);
  }
  CombatUI.text(tituloVersus,`J1 ${estado.player.completed}/${maximoPalabrasVersus} · J2 ${estado.npc.completed}/${maximoPalabrasVersus}`);
}

function letrasCalaveraDueloAutoritativo(estado) {
  const events=estado.events||[];
  const wordBoundary=Math.max(0,...events.filter(e=>e.type==='word'&&e.actor==='player').map(e=>e.seq));
  const burned=[];
  for(let i=1;i<events.length;i++){
    const impact=events[i],letter=events[i-1];
    // The forced-letter impact follows the actual player letter event. NPC
    // letters are private, and must never be guessed from the ability animation.
    if(impact.type==='impact'&&impact.actor==='npc'&&impact.target==='player'&&impact.effect==='forced_letter'
      &&letter.type==='letter'&&letter.actor==='player'&&letter.correct===false
      &&letter.seq>wordBoundary&&estado.player.letters.includes(letter.letter))
      burned.push({letter:letter.letter,seq:impact.seq});
  }
  return burned;
}

function renderizarDueloAventuraAutoritativo(estado) {
  if ((!dueloAventuraActivo&&!(modoArcadeActivo&&torreEnCurso)) || !estado?.player) return;
  const previousEvent=ultimoEventoDueloAventura;
  if(demoVersus.indiceJugador!==estado.player.index)limpiarQuemaduraTecladoVersus();
  for (const [actor, sufijo] of [['player','Jugador'],['npc','Rival']]) {
    const jugador = estado[actor];
    demoVersus['vidas'+sufijo] = jugador.lives;
    demoVersus['errores'+sufijo] = jugador.errors;
    demoVersus['letras'+sufijo] = new Set(jugador.letters);
    demoVersus['indice'+sufijo] = jugador.index;
    demoVersus['palabrasCompletadas'+sufijo] = jugador.completed;
    demoVersus['finalizado'+sufijo] = jugador.finished;
    demoVersus['tiempo'+sufijo] = jugador.remaining;
    demoVersus['cargaHabilidad'+sufijo] = jugador.charge;
  }
  mostrarProgresoDueloAventura(estado);
  actualizarVidasVersus();
  actualizarIntentosVersus(document.getElementById('intentosVersusUno'),estado.player.errors,'Jugador 1');
  actualizarIntentosVersus(document.getElementById('intentosVersusDos'),estado.npc.errors,'Jugador 2');
  actualizarTiemposVersus();
  actualizarPanelHabilidadVersus(estado.player.charge,estado.player.hint);
  if (!estado.started || estado.finished || estado.player.finished) btnHabilidadVersus.disabled = true;
  for (const evento of estado.events || []) {
    if (evento.seq <= ultimoEventoDueloAventura) continue;
    ultimoEventoDueloAventura = evento.seq;
    if (evento.type === 'word') {
      // Word failure damages its own actor; success damages the opponent.
      // These callbacks only present the server result, never apply damage.
      const atacaJugador = evento.correct ? evento.actor === 'player' : evento.actor === 'npc';
      if (atacaJugador) reproducirAtaqueJugadorVersus();
      else reproducirAtaqueRivalVersus();
    }
    if(modoArcadeActivo&&torreEnCurso&&evento.type==='word'&&!evento.correct&&evento.reveal){
      const player=evento.actor==='player';
      mostrarRevelacionPalabraVersus(player?revelacionPalabraVersusUno:revelacionPalabraVersusDos,evento.reveal,estado[evento.actor].theme,player?'temporizadorRevelacionJugador':'temporizadorRevelacionRival');
    }
    if (evento.type === 'ability') {
      const propio = evento.actor === 'player';
      const personaje = propio ? (estado.playerCharacter || 'explorador') : estado.character;
      const descargaUnion = propio && personaje === 'explorador' && usaUnionVersus();
      reproducirAnimacionHabilidadVersus(personaje, {
        desdeRival: !propio,
        pista: propio ? estado.player.hint || '' : '',
        // Present the confirmed ability without applying its gameplay effect again.
        alImpactar: () => {
          if (propio) mostrarVistaImpactoRivalVersus(personaje, evento.letter || '', descargaUnion);
        },
      });
    }
    if (evento.type === 'letter' && evento.actor === 'npc') reproducirPulsacionTeclaVersus('rival');
  }
  const firma = estado.player.effect + ':' + estado.player.effect_until;
  if (firma !== efectoDueloAventura) {
    efectoDueloAventura = firma;
    limpiarEfectoVisualHabilidadVersus();
    limpiarCalaveraTecladoVersus();
    limpiarRelojKairosVersus();
    // These callbacks only animate. The authoritative input path owns errors, time and damage.
    if (estado.player.effect === 'forced_miss') mostrarCalaveraTecladoVersus(()=>{},estado.player.effectRemaining);
    else if (estado.player.effect === 'time_steal') mostrarRelojKairosVersus(estado.player.effectRemaining);
    else aplicarEfectoVisualHabilidadVersus(estado.player.effect,estado.player.effectRemaining);
  }
  const burned=letrasCalaveraDueloAutoritativo(estado);
  tecladoVersus.querySelectorAll('button').forEach(button=>{if(burned.some(e=>e.letter===button.textContent))button.classList.add('tecla-carbonizada');});
  for(const event of burned)if(event.seq>previousEvent)animarTeclaCalaveraIgneaVersus(event.letter,true,false);
  sincronizarTecladoDueloAventura();
  if (estado.finished && !demoVersus.partidaFinalizada) finalizarPartidaVersus(
    estado.winner === 'player' ? 'jugador' : estado.winner === 'npc' ? 'rival' : 'empate',
    `Resultado final: ${estado.player.lives} a ${estado.npc.lives} corazones.`);
}

function continuarDueloAventuraSinConexion(contexto) {
  const tipo = contexto.type || contexto.tipo;
  if (dueloAventuraActivo?.tipo !== tipo) return;
  autoridadDueloAventura?.stop();
  globalThis.AdventureOnline?.clear();
  dueloAventuraActivo = null;
  void iniciarDueloAventura(tipo).then(()=>mostrarAvisoAvanceVersus(
    I18n.t('adventure.rewards.duelOfflineRestart'), 'error'));
}

autoridadDueloAventura = globalThis.AdventureDuelOnline?.create({
  authority: globalThis.AdventureOnline,
  scope: () => dueloAventuraActivo ? {type:dueloAventuraActivo.tipo,world:escenarioActual,mission:misionActual} : null,
  render: renderizarDueloAventuraAutoritativo,
  fallback: continuarDueloAventuraSinConexion,
});
torreAutoritativa=globalThis.TowerOnline?.create({
  rpc:args=>GameWallet.tower(args),account:()=>CosmeticStore.read().accountId,
  storage:localStorage,online:()=>navigator.onLine,id:()=>crypto.randomUUID(),
  onView:(attempt,response)=>{
    if(!modoArcadeActivo||!torreEnCurso)return;
    renderizarDueloAventuraAutoritativo(attempt.detail);
    if(response.pending)informarTorre('pending');
    if(attempt.detail.finished)detenerRelojTorre();
  },
  onReward:receipt=>globalThis.AdventureXPFeedback?.coin({...receipt,attemptId:'tower:'+receipt.attemptId}),
  onProblem:()=>{if(modoArcadeActivo&&torreEnCurso)esperarConexionTorre();},
});
window.addEventListener('online',()=>{if(modoArcadeActivo&&torreEnCurso)void torreAutoritativa.recover().then(result=>{if(result)continuarRelojTorre();});});
window.addEventListener('offline',()=>{if(modoArcadeActivo&&torreEnCurso)esperarConexionTorre();});
window.addEventListener('wallet-session-ended',()=>{if(torreEnCurso){torreAutoritativa.stop();if(modoArcadeActivo)esperarConexionTorre();}});

async function presentarDueloAventura(tipo) {
  if (tipo === "shadow_primero") {
    if (primerEncuentroShadowEnCurso || dueloAventuraActivo || escenarioActual !== 4 || misionActual !== 2) return;
    if (estadoPrimerEncuentroShadow === "rescate") {
      await completarRescatePrimerShadow();
      return;
    }
    primerEncuentroShadowEnCurso = true;
    try {
      await esperarCierreHistoriaMision();
      if (escenarioActual !== 4 || misionActual !== 2) return;
      await StoryCinematic.play("entrada", {
        character: "t_shadow",
        reduced: prefiereReducirMovimiento.matches, assetRoot: "assets/images/",
        label: "La sombra del centinela", heading: "REINO DE AZRAK",
        shots: [{ image:"fondos/reino-azrak/torre-centinela-v1.png", actor:"personajes/versus/t-shadow-base.png", actorName:"Shadow", title:"Nadie cruza mi torre", text:"Shadow aparece frente a Aren. «No darás un paso más». El explorador sostiene su mapa: «Los mundos necesitan sus cristales. No voy a volver atrás». ¡Comienza el duelo!" }],
      });
      if (escenarioActual === 4 && misionActual === 2 && !dueloAventuraActivo) iniciarDueloAventura(tipo);
    } finally { primerEncuentroShadowEnCurso = false; }
    return;
  }
  if (tipo === "nivor_glacial") {
    if (secuenciaDesafioNivorActiva || dueloAventuraActivo || escenarioActual !== 3 || misionActual !== 5) return;
    secuenciaDesafioNivorActiva = true;
    try {
      await esperarCierreHistoriaMision();
      if (escenarioActual !== 3 || misionActual !== 5) return;
      await StoryCinematic.play("entrada", {
        character: "dragon_hielo",
        reduced: prefiereReducirMovimiento.matches,
        assetRoot: "assets/images/",
        label: "El desafío de Nivor", heading: "REINO DEL INVIERNO ETERNO",
        shots: [
          { image: "fondos/hielo-6.png", actor: "personajes/versus/dragon-hielo-base.png", actorName: "Nivor", title: "Un humano ante el invierno", text: "Nivor cierra el paso con sus alas. «¿Un simple humano cree que puede salvarlo todo? Ni siquiera resistís este frío. No voy a dejar que pongas en peligro lo que protejo»." },
          { image: "fondos/hielo-6.png", actor: "personajes/versus/explorador-base.png", actorName: "Aren", title: "Aunque me cueste", text: "Aren recuerda la mano de Zafir entre las dunas. «No puedo salvarlo todo solo. Pero vi a esa gente atrapada en el hielo y no voy a abandonarla». Nivor golpea el suelo: «Entonces demostrá que podés seguir en pie»." },
        ],
      });
      if (escenarioActual === 3 && misionActual === 5 && !dueloAventuraActivo) iniciarDueloAventura(tipo);
    } finally { secuenciaDesafioNivorActiva = false; }
    return;
  }
  if (tipo === "calamo_desierto") {
    if (secuenciaCalamoActiva || dueloAventuraActivo || escenarioActual !== 1 || misionActual !== 5) return;
    secuenciaCalamoActiva = true;
    try {
      await esperarCierreHistoriaMision();
      if (escenarioActual !== 1 || misionActual !== 5) return;
      if (estadoEncuentroCalamo === "huida") {
        await completarHuidaCalamo();
      } else {
        iniciarTemaCalamo();
        await KalamoDesert.play("entrada", { reduced: prefiereReducirMovimiento.matches, onPauseChange: sincronizarTemaCalamo });
        if (escenarioActual === 1 && misionActual === 5) iniciarDueloAventura(tipo);
      }
    } finally {
      secuenciaCalamoActiva = false;
      if (dueloAventuraActivo?.tipo !== "calamo_desierto") detenerTemaCalamo();
    }
    return;
  }
  if (tipo === "kairos_bosque") {
    if (secuenciaKairosActiva || dueloAventuraActivo || escenarioActual !== 0 || misionActual !== 1) return;
    secuenciaKairosActiva = true;
    try {
      await esperarCierreHistoriaMision();
      if (escenarioActual !== 0 || misionActual !== 1) return;
      if (estadoPruebaKairos === "informe") {
        await completarInformeKairos();
      } else {
        await KairosForest.play("entrada", { reduced: prefiereReducirMovimiento.matches });
        if (escenarioActual === 0 && misionActual === 1) iniciarDueloAventura(tipo);
      }
    } finally { secuenciaKairosActiva = false; }
    return;
  }
  const configuracion = configuracionesDuelosAventura[tipo];
  if (
    !configuracion
    || dueloAventuraActivo
    || escenarioActual !== configuracion.escenario
    || misionActual !== configuracion.mision
  ) {
    return;
  }

  await esperarCierreHistoriaMision();
  if (
    dueloAventuraActivo
    || escenarioActual !== configuracion.escenario
    || misionActual !== configuracion.mision
  ) {
    return;
  }

  if (tipo === "guardiana") await presentarDesafioGuardianaBosque();
  if (tipo === "mago_desierto") await presentarDesafioMagoDesierto();
  if (
    escenarioActual !== configuracion.escenario
    || misionActual !== configuracion.mision
  ) {
    return;
  }

  iniciarDueloAventura(tipo);
}

async function iniciarDueloAventura(tipo) {
  const configuracion = configuracionesDuelosAventura[tipo];
  if (!configuracion) return;
  await globalThis.AdventureOnline?.flush();
  const vista = globalThis.AdventureOnline?.view();
  const clase = globalThis.AdventureDuelOnline?.kinds[tipo];
  if (vista && vista.kind !== clase && vista.phaseDone) {
    await AdventureOnline.prepare(undefined, escenarioActual, misionActual, vista.phase + 1, contextoPalabrasCombate.language);
  }
  if (escenarioActual !== configuracion.escenario || misionActual !== configuracion.mision) return;

  cancelarCinematicaFinalVersus();
  detenerRondaVersus({ conservarTemaCalamo: tipo === "calamo_desierto" });
  modoArcadeActivo = false;
  adaptadorSalasVersus = adaptadorLocalSalasVersus;
  partidaOnlineVersus = null;
  partidaOnlineIniciada = false;
  personajeJugadorVersus = "explorador";
  personajeRivalVersus = configuracion.rival;

  iniciarContextoPalabras('adventure-duel');
  const tematicasDisponibles = Object.keys(obtenerBancosPalabrasVersus());
  const tematicaRival = tematicasDisponibles[
    Math.floor(Math.random() * tematicasDisponibles.length)
  ];
  tematicaVersus.value = tematicaRival;
  palabrasSecretasVersus = mezclarPalabrasVersus(
    obtenerBancosPalabrasVersus()[tematicaRival],
  ).slice(0, maximoPalabrasVersus);
  dueloAventuraActivo = {
    ...configuracion,
    tipo,
    resultado: "",
  };
  ultimoEventoDueloAventura = 0;
  efectoDueloAventura = '';
  letrasPendientesDueloAventura.clear();

  prepararDueloVersus({ comenzarRonda: false });
  if (autoridadDueloAventura?.active()) renderizarDueloAventuraAutoritativo(AdventureOnline.view().detail);
  fondoVersus.src = configuracion.arena;
  CombatUI.attribute(fondoVersus, 'alt', configuracion.altArena);
  CombatUI.text(document.querySelector(".versus-jugador-uno .versus-etiqueta"), "EXPLORADOR");
  CombatUI.text(document.querySelector(".versus-jugador-dos .versus-etiqueta"), personajesVersus[configuracion.rival].nombre.toUpperCase());
  CombatUI.text(mensajeRondaVersus, configuracion.etiqueta);
  pantallaVersus.classList.add("duelo-aventura");
  pantallaVersus.querySelector(".probar-victoria-aventura")?.remove();
  if (modoPruebasActivo) {
    const probarVictoria = document.createElement("button");
    probarVictoria.type = "button";
    probarVictoria.className = "probar-victoria-aventura";
    CombatUI.text(probarVictoria, "🧪 Probar victoria");
    probarVictoria.addEventListener("click", () => {
      if (!modoPruebasActivo || !dueloAventuraActivo || demoVersus.partidaFinalizada) return;
      demoVersus.vidasRival = 0;
      actualizarVidasVersus();
      finalizarPartidaVersus("jugador", "Victoria de prueba");
    });
    pantallaVersus.append(probarVictoria);
  }
  CombatUI.text(btnSalirVersus, "← Abandonar prueba");
  CombatUI.text(btnSalirVersusVertical, "Abandonar prueba");
  mostrarPantalla(pantallaVersus);
  requestAnimationFrame(iniciarEntradaDueloVersus);
}

function limpiarInterfazDueloAventura() {
  pantallaVersus.querySelector(".probar-victoria-aventura")?.remove();
  pantallaVersus.classList.remove("duelo-aventura");
  CombatUI.text(btnSalirVersus, "← Volver");
  CombatUI.text(btnSalirVersusVertical, "Volver al menú");
  resultadoRondaVersus.classList.add("oculto");
  btnRevanchaVersus.classList.add("oculto");
  mensajeRondaVersus.textContent = "Cada error gasta un intento";
}

function abandonarDueloAventura() {
  cancelarCinematicaFinalVersus();
  detenerRondaVersus();
  globalThis.AdventureOnline?.clear();
  void AdventureRewards.cancel();
  dueloAventuraActivo = null;
  limpiarInterfazDueloAventura();
  mostrarPantalla(pantallaMenu);
}

async function reintentarDueloAventura() {
  const tipo = dueloAventuraActivo?.tipo;
  if (!tipo) return;
  if (autoridadDueloAventura?.active()) await autoridadDueloAventura.send({op:'retry_duel'});
  dueloAventuraActivo = null;
  limpiarInterfazDueloAventura();
  iniciarDueloAventura(tipo);
}

async function completarDueloAventura() {
  const duelo = dueloAventuraActivo;
  if (!duelo || duelo.resultado !== "jugador") return;
  if (autoridadDueloAventura?.active() && !AdventureOnline.view()?.phaseDone) return;

  if (duelo.tipo === "shadow_primero") {
    dueloAventuraActivo = null;
    limpiarInterfazDueloAventura();
    mostrarPantalla(pantallaJuego);
    estadoPrimerEncuentroShadow = "rescate";
    guardarProgreso();
    await completarRescatePrimerShadow();
    return;
  }

  dueloAventuraActivo = null;
  limpiarInterfazDueloAventura();
  mostrarPantalla(pantallaJuego);
  if(['guardiana','mago_desierto','nimbus_cumbres','nivor_cero_absoluto','azrak_final'].includes(duelo.tipo))otorgarRecompensaMision();
  experiencia += 60;
  actualizarJugador();

  if (duelo.tipo === "calamo_desierto") {
    estadoEncuentroCalamo = "huida";
    guardarProgreso();
    await completarHuidaCalamo();
    return;
  }

  if (duelo.tipo === "kairos_bosque") {
    estadoPruebaKairos = "informe";
    guardarProgreso();
    await completarInformeKairos();
    return;
  }

  if (duelo.tipo === "shadow_final" || duelo.tipo === "azrak_final") {
    estadoFinalAzrak = duelo.tipo === "shadow_final" ? "traicion" : "final";
    guardarProgreso();
    await continuarFinalMundoCinco();
    return;
  }

  if (duelo.tipo === "hombre_lobo") {
    hombreLoboDescubierto = true;
    await ejecutarEncuentroHombreLoboMision("victoria");
    desafiosCompletados = desafiosPorMision - 1;
    sonidoNarrativoPendiente = avanzarMision();
    GameUI.text(btnSiguiente,GameUI.key("adventure.controls.nextMissionArrow"));
    guardarProgreso();
    const mensajeCompleto = await mostrarMensajeDesafioSuperado();
    if (mensajeCompleto) continuarAventura();
    return;
  }

  if (duelo.tipo === "mago_desierto") {
    desafiosCompletados = desafiosPorMision;
    cristalesObtenidos = Math.max(cristalesObtenidos, 2);
    mundoDosCompletado = true;
    historiaMisionPendiente = false;
    guardarDesbloqueoMago();
    contenedorEscenario.classList.add("final-desierto-activo");
    actualizarJugador();
    actualizarDisponibilidadPersonajesVersus();
    guardarProgreso();

    await reproducirCinematicaFinalDesierto();
    await presentarDesbloqueoMagoDesierto();

    bloquearTeclado();
    btnPista.disabled = true;
    btnSiguiente.textContent = "☁️ Entrar a Cumbres Celestes";
    btnSiguiente.classList.remove("oculto");
    mensajePersonaje.classList.remove("oculto");
    mensajePersonaje.textContent =
      "✨ El Cristal Dorado está a salvo. Zafir abrió el portal hacia las Cumbres Celestes.";
    actualizarPersonajesNarrativosDesierto();
    guardarProgreso();
    return;
  }

  if (duelo.tipo === "nimbus_cumbres") {
    desafiosCompletados = desafiosPorMision;
    cristalesObtenidos = Math.max(cristalesObtenidos, 3);
    mundoTresCompletado = true;
    historiaMisionPendiente = false;
    guardarDesbloqueoNimbus();
    actualizarJugador();
    actualizarDisponibilidadPersonajesVersus();
    guardarProgreso();
    actualizarPersonajesNarrativosCumbres();
    await reproducirCinematicaFinalCumbres();
    bloquearTeclado();
    btnPista.disabled = true;
    btnSiguiente.textContent = "❄️ Entrar al Reino del Invierno Eterno";
    btnSiguiente.classList.remove("oculto");
    mensajePersonaje.classList.remove("oculto");
    mensajePersonaje.textContent =
      "💎 Aeralis llevó a Aren al Mundo de Hielo. Nimbus ya está disponible en Versus.";
    guardarProgreso();
    return;
  }

  if (duelo.tipo === "nivor_glacial") {
    primerDueloNivorCompletado = true;
    await reproducirRetiradaNivorGlacial();
    desafiosCompletados = desafiosPorMision - 1;
    sonidoNarrativoPendiente = avanzarMision();
    btnSiguiente.textContent = "➡️ Seguir la pista de Nivor";
    guardarProgreso();
    mensajePersonaje.classList.remove("oculto");
    mensajePersonaje.textContent =
      "❄️ Nivor interrumpe el duelo y se retira. Algo más fuerte que su orgullo lo obliga a proteger la fortaleza.";
    const mensajeCompleto = await mostrarMensajeDesafioSuperado();
    if (mensajeCompleto) continuarAventura();
    return;
  }

  if (duelo.tipo === "nivor_cero_absoluto") {
    desafiosCompletados = desafiosPorMision;
    cristalesObtenidos = Math.max(cristalesObtenidos, 4);
    mundoCuatroCompletado = true;
    historiaMisionPendiente = false;
    guardarDesbloqueoNivor();
    actualizarJugador();
    actualizarDisponibilidadPersonajesVersus();
    guardarProgreso();
    await reproducirCinematicaFinalHielo();
    bloquearTeclado();
    btnPista.disabled = true;
    btnSiguiente.textContent = "🔥 Entrar al Reino de Azrak";
    btnSiguiente.classList.remove("oculto");
    mensajePersonaje.classList.remove("oculto");
    mensajePersonaje.textContent =
      "🔥 Los cuatro cristales abrieron el camino. Aren se prepara para entrar al reino final de Azrak.";
    guardarProgreso();
    return;
  }

  await presentarDesbloqueoGuardianaBosque();
  desafiosCompletados = desafiosPorMision - 1;
  portalAbierto = true;
  guardarProgreso();
  await completarAperturaPortal();
}

async function continuarFinalMundoCinco() {
  if (finalAzrakEnCurso) return;
  finalAzrakEnCurso = true;
  try {
    detenerSonidos();
    const options = { reduced: prefiereReducirMovimiento.matches };
    if (estadoFinalAzrak === "traicion") {
      await AzrakWorld.playCinematic("traicion", options);
      estadoFinalAzrak = "azrak";
      guardarProgreso();
      iniciarDueloAventura("azrak_final");
    } else if (estadoFinalAzrak === "final") {
      await AzrakWorld.playCinematic("final", options);
      estadoFinalAzrak = "completo";
      cristalesObtenidos = 5;
      guardarDesbloqueoAzrak();
      actualizarJugador();
      desafiosCompletados = desafiosPorMision;
      guardarProgreso();
      mostrarFinalAventuraAzrak();
    } else if (estadoFinalAzrak === "completo") {
      mostrarFinalAventuraAzrak();
    }
  } finally {
    finalAzrakEnCurso = false;
  }
}

function mostrarFinalAventuraAzrak() {
  mostrarPantalla(pantallaJuego);
  bloquearTeclado();
  palabraOculta.classList.add("oculto");
  teclado.classList.add("oculto");
  btnPista.classList.add("oculto");
  mensajePersonaje.classList.remove("oculto");
  mensajePersonaje.textContent = `🏆 ¡Completaste ${globalThis.I18n?.t("menu.title") || "Aren: Los cinco cristales"}! Los cuatro mundos vuelven a estar unidos. Shadow eligió su propio camino junto a Aren y los guardianes.`;
  btnSiguiente.textContent = "🏠 Volver al menú";
  btnSiguiente.classList.remove("oculto");
}

async function completarHuidaCalamo() {
  iniciarTemaCalamo();
  try {
    await KalamoDesert.play("huida", { reduced: prefiereReducirMovimiento.matches, onPauseChange: sincronizarTemaCalamo });
  } finally { detenerTemaCalamo(); }
  if (escenarioActual !== 1 || misionActual !== 5) return;
  estadoEncuentroCalamo = "completo";
  desafiosCompletados = obtenerCantidadDesafiosMision() - 1;
  sonidoNarrativoPendiente = avanzarMision();
  btnSiguiente.textContent = "➡️ Seguir hacia el templo";
  guardarProgreso();
  const mensajeCompleto = await mostrarMensajeDesafioSuperado();
  if (mensajeCompleto) continuarAventura();
}

async function completarRescatePrimerShadow() {
  if (primerEncuentroShadowEnCurso || escenarioActual !== 4 || misionActual !== 2 || estadoPrimerEncuentroShadow !== "rescate") return;
  primerEncuentroShadowEnCurso = true;
  try {
    await StoryCinematic.play("rescate", {
      character: "t_shadow",
      reduced: prefiereReducirMovimiento.matches,
      assetRoot: "assets/images/cinematicas/reino-azrak/",
      label: "El rescate de la quinta guardiana", heading: "REINO DE AZRAK",
      shots: AzrakWorld.shadowEncounter,
    });
    if (escenarioActual !== 4 || misionActual !== 2 || estadoPrimerEncuentroShadow !== "rescate") return;
    estadoPrimerEncuentroShadow = "completo";

    experiencia += 60;
    actualizarJugador();
    desafiosCompletados = obtenerCantidadDesafiosMision() - 1;
    sonidoNarrativoPendiente = avanzarMision();
    guardarProgreso();
    await iniciarMisionAventura({ presentarMision: true });
  } finally { primerEncuentroShadowEnCurso = false; }
}

async function completarInformeKairos() {
  await KairosForest.play("informe", { reduced: prefiereReducirMovimiento.matches });
  if (escenarioActual !== 0 || misionActual !== 1) return;
  estadoPruebaKairos = "completo";
  desafiosCompletados = obtenerCantidadDesafiosMision() - 1;
  sonidoNarrativoPendiente = avanzarMision();
  btnSiguiente.textContent = "➡️ Siguiente misión";
  guardarProgreso();
  const mensajeCompleto = await mostrarMensajeDesafioSuperado();
  if (mensajeCompleto) continuarAventura();
}

async function reproducirRetiradaNivorGlacial() {
  const escenas = [
    {
      imagen: "01-nivor-reconoce-derrota-v1.png",
      alt: "Aren y el enorme dragón Nivor se observan tras el primer duelo",
      texto: "Nivor repliega las alas. Aren venció el duelo, pero el dragón todavía se niega a revelar qué protege en la fortaleza.",
    },
    {
      imagen: "02-alarma-fortaleza-v1.png",
      alt: "Una alarma violeta ilumina la fortaleza y alerta a Nivor",
      texto: "Un pulso violeta atraviesa la tormenta. Al mirar la fortaleza, la furia de Nivor se convierte en alarma.",
    },
    {
      imagen: "03-nivor-regresa-fortaleza-v1.png",
      alt: "Nivor se retira volando hacia la fortaleza mientras Aren lo observa",
      texto: "Sin dar explicaciones, Nivor levanta vuelo y regresa a toda velocidad. Su retirada deja una pista: allí dentro hay algo que teme perder.",
    },
  ];
  const capa = document.createElement("div");
  capa.className = "cinematica-final-cumbres cinematica-mundo-hielo cinematica-retirada-nivor";
  capa.innerHTML = `
    <img class="cinematica-cumbres-ambiente" alt="" aria-hidden="true">
    <img class="cinematica-cumbres-fondo" alt="">
    <div class="cinematica-cumbres-personajes" aria-hidden="true"></div>
    <p class="cinematica-cumbres-texto"></p>
    <button type="button" class="cinematica-cumbres-saltar">Saltar</button>`;
  document.body.appendChild(capa);
  const ambiente = capa.querySelector(".cinematica-cumbres-ambiente");
  const fondo = capa.querySelector(".cinematica-cumbres-fondo");
  const texto = capa.querySelector(".cinematica-cumbres-texto");
  let saltar = false;
  capa.querySelector(".cinematica-cumbres-saltar").addEventListener("click", () => (saltar = true));
  await Promise.all(escenas.map(({ imagen }) =>
    precargarImagen(`assets/images/cinematicas/mundo-hielo/primer-duelo/${imagen}`)));

  let primera = true;
  for (const escena of escenas) {
    if (saltar) break;
    if (!primera) {
      capa.classList.add("cambiando-plano");
      await esperarMovimiento(prefiereReducirMovimiento.matches ? 0 : 260);
    }
    const origen = `assets/images/cinematicas/mundo-hielo/primer-duelo/${escena.imagen}`;
    ambiente.src = origen;
    fondo.src = origen;
    fondo.alt = escena.alt;
    texto.textContent = escena.texto;
    if (primera) {
      capa.classList.add("visible", "plano-ilustrado");
      primera = false;
    } else {
      capa.classList.remove("cambiando-plano");
    }
    for (let tiempo = 0; tiempo < (prefiereReducirMovimiento.matches ? 1100 : 5400) && !saltar; tiempo += 200) {
      await new Promise((resolver) => window.setTimeout(resolver, 200));
    }
  }
  capa.classList.remove("visible");
  await esperarMovimiento(250);
  capa.remove();
}

async function reproducirCinematicaFinalCumbres() {
  const duracionLecturaEscena = 7600;
  const esperarLectura = (milisegundos) => new Promise((resolver) => {
    window.setTimeout(resolver, milisegundos);
  });
  const escenas = [
    {
      fondo: "cumbres-10.png",
      texto: "Nimbus baja la cabeza. La batalla no era por orgullo: quería saber si Aren protegería a su familia.",
      nimbus: true,
    },
    {
      fondo: "cumbres-9.png",
      texto: "Su llamado atraviesa las nubes. Los últimos sellos se apagan y Aeralis, la Matriarca del Firmamento, extiende por fin sus alas.",
      aeralis: true,
    },
    {
      fondo: "cumbres-8.png",
      texto: "Aeralis reconoce el Cristal Verde y el Cristal Dorado. Aren no vino a robar: está restaurando el equilibrio de los cinco mundos.",
      aeralis: true,
      nimbus: true,
    },
    {
      fondo: "cumbres-10.png",
      texto: "La Matriarca libera el Cristal Celeste y lo confía a Aren. Nimbus promete acompañar su juramento desde la arena Versus.",
      aeralis: true,
      nimbus: true,
      cristal: true,
    },
    {
      imagen: "01-aeralis-invita-aren-v1.png",
      alt: "Aeralis baja un ala ante Aren y le ofrece llevarlo al siguiente mundo",
      texto: "No hará falta abrir otro portal. Aeralis baja una de sus enormes alas y ofrece llevar a Aren hasta el cuarto mundo.",
    },
    {
      imagen: "02-aren-sube-aeralis-v2.png",
      alt: "Aren sentado sobre la espalda de Aeralis antes de despegar",
      texto: "Aren se acomoda entre las escamas de la Matriarca. Con un poderoso aleteo, las Cumbres Celestes quedan atrás.",
    },
    {
      imagen: "03-vuelo-mundo-hielo-v1.png",
      alt: "Aeralis vuela con Aren sobre las nubes rumbo al mundo helado",
      texto: "Juntos atraviesan el mar de nubes. El aire se vuelve cada vez más frío y, bajo la aurora, aparece un reino de hielo.",
    },
    {
      imagen: "04-llegada-mundo-hielo-v1.png",
      alt: "Aren se despide de Aeralis en el Mundo de Hielo",
      texto: "MUNDO 4 · Aeralis deja a Aren a salvo sobre la nieve y regresa con Nimbus. Desde aquí deberá continuar la exploración solo.",
    },
  ];
  const capa = document.createElement("div");
  capa.className = "cinematica-final-cumbres";
  capa.innerHTML = `
    <img class="cinematica-cumbres-ambiente" alt="" aria-hidden="true">
    <img class="cinematica-cumbres-fondo" alt="">
    <div class="cinematica-cumbres-personajes" aria-hidden="true"></div>
    <p class="cinematica-cumbres-texto"></p>
    <button type="button" class="cinematica-cumbres-saltar">Saltar</button>`;
  document.body.appendChild(capa);
  const ambiente = capa.querySelector(".cinematica-cumbres-ambiente");
  const fondo = capa.querySelector(".cinematica-cumbres-fondo");
  const personajes = capa.querySelector(".cinematica-cumbres-personajes");
  const texto = capa.querySelector(".cinematica-cumbres-texto");
  let saltar = false;
  capa.querySelector(".cinematica-cumbres-saltar").addEventListener("click", () => {
    saltar = true;
  });

  try {
    reproducirMusicaCinematica(
      musicaCinematicaFinalMundo3,
      "Música de la cinemática final del mundo 3",
      0.58,
    );
    await Promise.all(
      escenas
        .filter((escena) => escena.imagen)
        .map((escena) => precargarImagen(`assets/images/cinematicas/cumbres-final/${escena.imagen}`)),
    );
    let primerPlano = true;
    for (const escena of escenas) {
      if (saltar) break;
      if (!primerPlano) {
        capa.classList.add("cambiando-plano");
        await esperarMovimiento(prefiereReducirMovimiento.matches ? 0 : 260);
      }
      const origenPlano = escena.imagen
        ? `assets/images/cinematicas/cumbres-final/${escena.imagen}`
        : `assets/images/fondos/${escena.fondo}`;
      capa.classList.toggle("plano-ilustrado", Boolean(escena.imagen));
      ambiente.src = origenPlano;
      fondo.src = origenPlano;
      fondo.alt = escena.alt || "";
      personajes.replaceChildren();
      if (escena.aeralis) {
        const imagen = document.createElement("img");
        imagen.className = "cinematica-aeralis";
        imagen.src = "assets/images/personajes/aventura/aeralis-liberada-v1.png";
        personajes.appendChild(imagen);
      }
      if (escena.nimbus) {
        const imagen = document.createElement("img");
        imagen.className = "cinematica-nimbus";
        imagen.src = "assets/images/personajes/versus/dragon-victoria.png";
        personajes.appendChild(imagen);
      }
      if (escena.cristal) {
        const imagen = document.createElement("img");
        imagen.className = "cinematica-cristal-celeste";
        imagen.src = "assets/images/elements/cristal-celeste-v1.png";
        personajes.appendChild(imagen);
      }
      texto.textContent = escena.texto;
      if (primerPlano) {
        capa.classList.add("visible");
        primerPlano = false;
      } else {
        await esperarMovimiento(prefiereReducirMovimiento.matches ? 0 : 30);
        capa.classList.remove("cambiando-plano");
      }
      const paso = 200;
      for (let transcurrido = 0; transcurrido < duracionLecturaEscena && !saltar; transcurrido += paso) {
        await esperarLectura(paso);
      }
    }
  } finally {
    detenerMusicaCinematica(musicaCinematicaFinalMundo3, 0.58);
    capa.classList.remove("visible");
    await esperarMovimiento(250);
    capa.remove();
  }
}

async function reproducirIntroduccionMundoHielo() {
  const capa = document.createElement("div");
  capa.className = "cinematica-final-cumbres cinematica-mundo-hielo";
  capa.innerHTML = `
    <img class="cinematica-cumbres-ambiente" alt="" aria-hidden="true">
    <img class="cinematica-cumbres-fondo" alt="Aren queda solo en la nieve mientras Nivor lo observa desde una cresta">
    <div class="cinematica-cumbres-personajes" aria-hidden="true"></div>
    <p class="cinematica-cumbres-texto"></p>
    <button type="button" class="cinematica-cumbres-saltar">Continuar</button>`;
  const origen = "assets/images/cinematicas/mundo-hielo/01-aren-vigilado-por-nivor-v1.png";
  const ambiente = capa.querySelector(".cinematica-cumbres-ambiente");
  const fondo = capa.querySelector(".cinematica-cumbres-fondo");
  const texto = capa.querySelector(".cinematica-cumbres-texto");
  ambiente.src = origen;
  fondo.src = origen;
  texto.textContent =
    "Aeralis se pierde tras la ventisca. La nieve borra sus huellas y, desde la cresta, la silueta de Nivor vigila cada paso de Aren.";
  document.body.appendChild(capa);
  await esperarCargaImagen(fondo);
  capa.classList.add("visible", "plano-ilustrado");
  await new Promise((resolver) => {
    const temporizador = window.setTimeout(resolver, prefiereReducirMovimiento.matches ? 900 : 5600);
    capa.querySelector(".cinematica-cumbres-saltar").addEventListener("click", () => {
      window.clearTimeout(temporizador);
      resolver();
    }, { once: true });
  });
  capa.classList.remove("visible");
  await esperarMovimiento(250);
  capa.remove();
}

async function reproducirCinematicaFinalHielo() {
  const escenas = [
    {
      imagen: "02-nivor-rompe-cadenas-v1.png",
      alt: "Nivor rompe las cadenas de hielo negro que retenían el último huevo boreal",
      texto: "La prueba bajo el glaciar era cierta: Azrak provocó el deshielo y convirtió el miedo de Nivor en una cadena. El dragón rompe su pacto y libera el último huevo boreal.",
    },
    {
      imagen: "04-nivor-arrepentido-v1.png",
      alt: "Nivor derrama una lágrima al contemplar el reino que congeló",
      texto: "Al contemplar el reino que condenó al hielo, Nivor baja la cabeza. Una lágrima cristalina cae sobre la nieve. «Mi miedo convirtió este hogar en una prisión».",
    },
    {
      imagen: "03-nivor-entrega-cristal-v1.png",
      alt: "Nivor entrega el Cristal Glacial a Aren al amanecer",
      texto: "Al amanecer, Nivor confía a Aren el Cristal Glacial. No pide olvidar sus errores: promete repararlos y enfrentar a Azrak junto a los guardianes de los cuatro mundos.",
    },
    {
      imagen: "05-cristales-abren-grieta-v1.png",
      alt: "Los cuatro cristales abren una grieta roja y negra en la aurora",
      texto: "El Cristal Glacial despierta a los otros tres. Los cuatro no sólo restauran los mundos: juntos revelan el camino hacia el Quinto Sello.",
    },
    {
      imagen: "06-azrak-en-la-grieta-v1.png",
      alt: "La proyección gigante de Azrak aparece dentro de la grieta",
      texto: "Azrak aparece entre las llamas: «Por fin reuniste las cuatro llaves. Creíste que restaurabas los mundos… pero también abrías el camino hacia mí».",
    },
    {
      imagen: "07-nivor-desafia-grieta-v1.png",
      alt: "Nivor intenta congelar la grieta mientras Azrak destruye el hielo",
      texto: "Nivor intenta cerrar la grieta, pero Azrak quiebra el hielo con una mano. «Tu pacto terminó, Nivor. Ahora comienza tu deuda».",
    },
    {
      imagen: "08-portal-mundo-cinco-v1.png",
      alt: "Aren contempla el portal al reino volcánico de Azrak mientras Nivor protege el huevo",
      texto: "La grieta se convierte en un portal. Nivor permanece junto al huevo: «Yo protegeré este reino. Vos terminá lo que los guardianes comenzamos».",
    },
  ];
  const capa = document.createElement("div");
  capa.className = "cinematica-final-cumbres cinematica-mundo-hielo";
  capa.innerHTML = `
    <img class="cinematica-cumbres-ambiente" alt="" aria-hidden="true">
    <img class="cinematica-cumbres-fondo" alt="">
    <div class="cinematica-cumbres-personajes" aria-hidden="true"></div>
    <p class="cinematica-cumbres-texto"></p>
    <button type="button" class="cinematica-cumbres-saltar">Saltar</button>`;
  document.body.appendChild(capa);
  const ambiente = capa.querySelector(".cinematica-cumbres-ambiente");
  const fondo = capa.querySelector(".cinematica-cumbres-fondo");
  const texto = capa.querySelector(".cinematica-cumbres-texto");
  let saltar = false;
  capa.querySelector(".cinematica-cumbres-saltar").addEventListener("click", () => {
    saltar = true;
    detenerMusicaCinematica(musicaCinematicaFinalMundo4, 0.58);
  });
  try {
    await Promise.all(escenas.map(({ imagen }) =>
      precargarImagen(`assets/images/cinematicas/mundo-hielo/${imagen}`)));
    let primera = true;
    for (const escena of escenas) {
      if (saltar) break;
      if (!primera) {
        capa.classList.add("cambiando-plano");
        await esperarMovimiento(prefiereReducirMovimiento.matches ? 0 : 260);
      }
      const origen = `assets/images/cinematicas/mundo-hielo/${escena.imagen}`;
      ambiente.src = origen;
      fondo.src = origen;
      fondo.alt = escena.alt;
      texto.textContent = escena.texto;
      // La mezcla cambia a suspenso en 33.84 s: sincronizar con Azrak incluso
      // con movimiento reducido o retrasos del dispositivo.
      if (escena.imagen === "06-azrak-en-la-grieta-v1.png") {
        musicaCinematicaFinalMundo4.currentTime = 33.84;
      }
      if (primera) {
        capa.classList.add("visible", "plano-ilustrado");
        primera = false;
        reproducirMusicaCinematica(musicaCinematicaFinalMundo4, "Final del mundo 4", 0.58);
      } else {
        capa.classList.remove("cambiando-plano");
      }
      for (let tiempo = 0; tiempo < (prefiereReducirMovimiento.matches ? 1200 : 8200) && !saltar; tiempo += 200) {
        await new Promise((resolver) => window.setTimeout(resolver, 200));
      }
    }
  } finally {
    detenerMusicaCinematica(musicaCinematicaFinalMundo4, 0.58);
    capa.classList.remove("visible");
    await esperarMovimiento(250);
    capa.remove();
  }
}

const victimasFaucesVersus = {
  explorador: {
    nombre: "Aren",
    imagen: srcExploradorBaseVersus,
    imagenAtrapado: "assets/images/personajes/versus/carnivora-devorando-explorador.png",
  },
  mago: {
    nombre: "Zafir",
    imagen: srcMagoBaseVersus,
    imagenAtrapado: "assets/images/personajes/versus/carnivora-devorando.png",
  },
  guardiana: {
    nombre: "Guardiana",
    imagen: srcGuardianaBaseVersus,
    imagenAtrapado: "assets/images/personajes/versus/carnivora-devorando-guardiana.png",
  },
  dragon: {
    nombre: "Dragón",
    imagen: srcDragonBaseVersus,
    imagenAtrapado: "assets/images/personajes/versus/carnivora-devorando-dragon.png",
  },
  hombre_lobo: {
    nombre: "Hombre Lobo",
    imagen: srcHombreLoboBaseVersus,
    imagenAtrapado: "assets/images/personajes/versus/carnivora-devorando-hombre-lobo-v2.png",
  },
  t_shadow: {
    nombre: "T. Shadow",
    imagen: srcShadowBaseVersus,
    imagenAtrapado: "assets/images/personajes/versus/carnivora-devorando-t-shadow.png",
  },
  guardian_alba: {
    nombre: "A. Lumen",
    imagen: srcGuardianAlbaBaseVersus,
    imagenAtrapado: "assets/images/personajes/versus/carnivora-devorando-guardian-alba.png",
  },
  dragon_hielo: {
    nombre: "Nivor",
    imagen: srcDragonHieloBaseVersus,
    imagenAtrapado: "assets/images/personajes/versus/carnivora-devorando-dragon-hielo.png",
  },
  azrak: {
    nombre: "Azrak",
    imagen: srcAzrakBaseVersus,
    imagenAtrapado: "assets/images/personajes/versus/carnivora-devorando-azrak.png",
  },
  kalamo: {
    nombre: "Kálamo",
    imagen: srcKalamoBaseVersus,
    imagenAtrapado: "assets/images/personajes/versus/carnivora-devorando-kalamo.png",
  },
  kairos: {
    nombre: "Kairós",
    imagen: srcKairosBaseVersus,
    imagenAtrapado: "assets/images/personajes/versus/carnivora-devorando-kairos-v1.png",
  },
};

const posesCombateVersus = new WeakMap();
let ladoGanadorCinematicaVersus = 'jugador';
function pruebasTrajesActivas() { return modoPruebasActivo && !partidaOnlineVersus; }
let trajesListosCombateOnline = null;
function trajePersonajeVersus(elemento, personaje) {
  if (!globalThis.CosmeticStore) return null;
  const activo=elemento===personajeVersusUno?personajeJugadorVersus:personajeRivalVersus;
  if(personaje!==activo)return null;
  // Keep the verified pair's appearance stable until the next preparation.
  const listos=trajesListosCombateOnline;
  if(listos&&!modoArcadeActivo&&adaptadorSalasVersus.proveedor==='supabase'
    &&listos?.roomId===adaptadorSalasVersus.obtenerSala()?.id
    &&listos.usuarioId===adaptadorSalasVersus.obtenerUsuarioId?.()
    &&adaptadorSalasVersus.obtenerSala()?.jugadores.some(p=>p.id===listos.rivalId&&p.id!==listos.usuarioId)){
    const lado=elemento===personajeVersusUno?0:1;
    if(personaje===listos.personajes[lado])return listos.trajes[lado];
  }
  if(elemento===personajeVersusUno&&!modoPruebasActivo&&personaje==='explorador'&&CosmeticStore.read().equipped.explorador==='aren-union')return 'aren-union';
  const tower=elemento===personajeVersusUno&&!modoPruebasActivo?globalThis.TowerRewards?.equipped(personaje):null;
  if(tower)return tower;
  if (modoArcadeActivo) {
    if (elemento !== personajeVersusUno) return null;
    if (modoPruebasActivo && herramientasAutorDisponibles && Object.hasOwn(trajesPruebaArcade, personaje)) return trajesPruebaArcade[personaje];
    try { return CosmeticStore.read().equipped[personaje] || null; } catch (_) { return null; }
  }
  if (pruebasTrajesActivas()) {
    const seleccion=trajesPruebaVersus[elemento===personajeVersusUno?'jugador':'rival'][personaje] || 'equipado';
    if(seleccion==='union' && personaje==='explorador' && herramientasAutorDisponibles)return 'aren-union';
    if(seleccion==='nuevo')return CosmeticStore.catalog.find(item=>item.character===personaje)?.id||null;
    if(seleccion==='original')return null;
    try { return CosmeticStore.read().equipped[personaje]||null; } catch(_) {return null;}
  }
  if (elemento===personajeVersusUno) {
    try { return CosmeticStore.read().equipped[personaje] || null; } catch (_) { return null; }
  }
  return adaptadorSalasVersus.obtenerTrajesRival?.()[personaje] || null;
}
function spriteTrajeVersus(elemento, personaje, src, herido=false) {
  if(elemento===personajeVersusUno){
    const matched=globalThis.TowerOutfitPreview?.source?.(personaje,src,herido);
    if(matched)return matched;
    const pose=herido?'impacto':src===srcExploradorLupaVersus?'habilidad':src===srcExploradorPreparaBumeran?'preparacion':src===srcExploradorLanzaBumeran?'ataque':'base';
    const visual=globalThis.TowerOutfitPreview?.asset(personaje,pose);
    if(visual)return visual;
  }
  const traje=trajePersonajeVersus(elemento,personaje);
  if(!traje)return src;
  const earned=globalThis.TowerRewards?.source(traje,src,herido);
  if(earned)return earned;
  // The trunk cinematic keeps its frontal pose; combat faces the opponent.
  if (traje === 'aren-union' && herido) return 'assets/images/trajes/aren-union-impacto-duelo-v1.webp';
  const posesCriaturas = {
    [srcAzrakAtaqueVersus]:'ataque',
    [srcKalamoAtaqueVersus]:'ataque',
    [srcKalamoHabilidadVersus]:'habilidad',
    [srcDragonAtaqueVersus]:'ataque',
    [srcHombreLoboHumanoVersus]:'humano',
    [srcHombreLoboTransformacionVersus]:'transformacion',
    [srcHombreLoboAullidoVersus]:'aullido',
    [srcHombreLoboZarpazoVersus]:'ataque',
    [srcHombreLoboSaltoVersus]:'salto',
    [srcDragonHieloAtaqueVersus]:'ataque',
    [srcDragonHieloVueloVersus]:'vuelo',
    [srcDragonHieloDescensoAltoVersus]:'descenso-alto',
    [srcDragonHieloDescensoBajoVersus]:'descenso-bajo',
  };
  if(!herido&&posesCriaturas[src])return CosmeticStore.asset(traje,posesCriaturas[src])||src;
  const pose=herido?'impacto':[srcExploradorLupaVersus,srcGuardianAlbaHabilidadVersus].includes(src)?'habilidad':src===srcExploradorPreparaBumeran?'preparacion':[srcExploradorLanzaBumeran,srcMagoAtaqueVersus,srcKairosAtaqueVersus,srcGuardianaAtaqueVersus,srcShadowAtaqueVersus,srcGuardianAlbaAtaqueVersus].includes(src)?'ataque':'base';
  return CosmeticStore.asset(traje,pose)||src;
}
function trajeFinalVersus(personaje, victima=true) {
  const lado=victima?(ladoGanadorCinematicaVersus==='jugador'?'rival':'jugador'):ladoGanadorCinematicaVersus;
  return trajePersonajeVersus(lado==='jugador'?personajeVersusUno:personajeVersusDos,personaje);
}
function imagenTrajeFinalVersus(personaje,pose,original,victima=true) {
  const lado=victima?(ladoGanadorCinematicaVersus==='jugador'?'rival':'jugador'):ladoGanadorCinematicaVersus;
  const visual=lado==='jugador'&&personaje===personajeJugadorVersus?globalThis.TowerOutfitPreview?.asset(personaje,pose):null;
  if(visual)return visual;
  const matched=lado==='jugador'&&personaje===personajeJugadorVersus?globalThis.TowerOutfitPreview?.source?.(personaje,original):null;
  if(matched)return matched;
  const earned=globalThis.TowerRewards?.asset(trajeFinalVersus(personaje,victima),pose)||globalThis.TowerRewards?.source(trajeFinalVersus(personaje,victima),original);
  if(earned)return earned;
  if(personaje==='hombre_lobo'&&pose==='victoria-humana')return original;
  return CosmeticStore.asset(trajeFinalVersus(personaje,victima),pose)||original;
}
function prepararTrajesFinalVersus(ganador) {
  const actores=[['.cinematica-mago-eclipse','mago','final'],['.cinematica-explorador-trampa','explorador','final'],['.kairos-final-invocador','kairos','ataque'],['.kairos-final-victoria','kairos','base'],['.cinematica-guardiana-ataque','guardiana','ataque'],['.cinematica-guardiana-victoria','guardiana','final'],['.cinematica-shadow-clon','t_shadow','ataque'],['.cinematica-shadow-victoria','t_shadow','final'],['.cinematica-alba-ataque','guardian_alba','carga'],['.cinematica-alba-victoria','guardian_alba','final']];
  actores.push(['.cinematica-dragon-llamando','dragon','llamado'],['.cinematica-dragon-victoria','dragon','final'],['.cinematica-lobo-salto','hombre_lobo','salto'],['.cinematica-nivor-ataque-final','dragon_hielo','ataque'],['.nivor-final-astro img','dragon_hielo','frontal'],['.cinematica-nivor-victoria','dragon_hielo','final']);
  for(const pose of ['base','aullido','transformacion','humano','victoria-humana'])actores.push(['.lobo-regreso-'+pose,'hombre_lobo',pose]);
  actores.push(['.cinematica-azrak-invocacion','azrak','invocacion'],['.cinematica-azrak-victoria','azrak','final'],['.kalamo-final-alcanza','kalamo','alcanza'],['.kalamo-final-extrae','kalamo','extrae'],['.kalamo-final-prepara','kalamo','prepara'],['.kalamo-final-lanza-explorador','kalamo','lanza'],['.kalamo-final-golpea','kalamo','golpea'],['.cinematica-kalamo-victoria','kalamo','final']);
  for(const [selector,personaje,pose] of actores){
    for(const img of cinematicaFinalVersus.querySelectorAll(selector)){
      img.dataset.original ||= img.getAttribute('src');
      // Older shop outfits have a human sprite but no human victory drawing.
      const original=personaje==='hombre_lobo'&&pose==='victoria-humana'
        ? CosmeticStore.asset(trajeFinalVersus(personaje,false),'humano')||img.dataset.original : img.dataset.original;
      img.src=imagenTrajeFinalVersus(personaje,pose,original,false);
    }
  }
  const celestial=ganador==='mago'&&trajeFinalVersus('mago',false)==='zafir-celestial';
  cinematicaFinalVersus.classList.toggle('zafir-celestial',celestial);
  for(const img of cinematicaFinalVersus.querySelectorAll('.cinematica-remolino-arcano img')){
    img.dataset.original ||= img.getAttribute('src');
    img.src=img.dataset.original;
  }
}
function refrescarTrajesVersus() {
  for(const [img,actor] of [[proyectilMagoJugadorVersus,personajeVersusUno],[proyectilMagoVersus,personajeVersusDos]]){
    const celestial=trajePersonajeVersus(actor,'mago')==='zafir-celestial';
    img.src='assets/images/personajes/versus/bola-fuego-mago.png';
    img.classList.toggle('zafir-celestial',celestial);
  }
  actualizarPoseCombateVersus(personajeVersusUno);
  actualizarPoseCombateVersus(personajeVersusDos);
  for(const button of document.querySelectorAll('button[data-personaje]')) {
    const img=button.querySelector('img'),character=button.dataset.personaje;
    if(img&&personajesVersus[character])img.src=globalThis.TowerOutfitPreview?.asset(character,'seleccion')|| (trajePersonajeVersus(personajeVersusUno,character)==='aren-union'?CosmeticStore.previewAsset('aren-union'):spriteTrajeVersus(personajeVersusUno,character,personajesVersus[character].base));
  }
}
for(const id of ['trajePruebaAtacante','trajePruebaVictima'])document.getElementById(id)?.addEventListener('change',()=>{
  const atacante=id==='trajePruebaAtacante';
  const personaje=atacante?personajeJugadorVersus:victimaPruebaFaucesVersus.value;
  trajesPruebaVersus[atacante?'jugador':'rival'][personaje]=document.getElementById(id).value;
  cancelarCinematicaFinalVersus();refrescarTrajesVersus();actualizarSelectorTrajeVersus();
});
victimaPruebaFaucesVersus.addEventListener('change',()=>{
  document.getElementById('trajePruebaVictima').value=trajesPruebaVersus.rival[victimaPruebaFaucesVersus.value] || 'equipado';
});
window.addEventListener('costume-equipped',refrescarTrajesVersus);
window.addEventListener('rival-costume-updated',refrescarTrajesVersus);
window.addEventListener('tower-outfit-preview-changed',()=>{
  if(modoArcadeActivo){
    if(!personajeDisponibleVersus(personajeJugadorVersus)){
      detenerRondaVersus();cancelarCinematicaFinalVersus();abrirSeleccionPersonajeVersus();
    }else if(pantallaSeleccionPersonajeVersus.classList.contains('activa')){
      actualizarDisponibilidadPersonajesVersus();seleccionarPersonajeVersus(personajeJugadorVersus);
    }
  }
  refrescarTrajesVersus();
});
function actualizarPoseCombateVersus(elemento, personaje = elemento === personajeVersusUno ? personajeJugadorVersus : personajeRivalVersus) {
  const poses = posesCombateVersus.get(elemento) || {};
  const herido = elemento.classList.contains("recibiendo-dano") || elemento.classList.contains("recibiendo-dano-magico");
  const original = (herido && posesDanoPersonajeVersus[personaje]) || poses.habilidad || poses.ataque || personajesVersus[personaje]?.base;
  const src = spriteTrajeVersus(elemento,personaje,original,herido);
  if (src && !elemento.src.endsWith(src)) {
    const union=src.includes('/aren-union-')||elemento.getAttribute('src')?.includes('/aren-union-');
    if(union)elemento.setAttribute('data-cambiando-pose','');
    elemento.src=src;
    if(union)elemento.decode().then(()=>{
      if(elemento.getAttribute('src')===src)elemento.removeAttribute('data-cambiando-pose');
    }).catch(()=>{if(elemento.getAttribute('src')===src)elemento.removeAttribute('data-cambiando-pose');});
  }
}
function establecerPoseCombateVersus(elemento, tipo, src) {
  const poses = posesCombateVersus.get(elemento) || {};
  poses[tipo] = src; posesCombateVersus.set(elemento, poses);
  actualizarPoseCombateVersus(elemento);
}

let secuenciaPreparacionCombate = 0;
let preparandoImagenesCombate = false;
let imagenesCombateListas = [];
function recursosPersonajeCombate(personaje, equipoConfirmado) {
  const poses = {
    explorador: [srcExploradorPreparaBumeran, srcExploradorLanzaBumeran, srcExploradorLupaVersus],
    mago: [srcMagoAtaqueVersus], guardiana: [srcGuardianaAtaqueVersus, srcGuardianaImpactoTroncoVersus], dragon: [srcDragonAtaqueVersus],
    hombre_lobo: [srcHombreLoboHumanoVersus, srcHombreLoboTransformacionVersus, srcHombreLoboAullidoVersus, srcHombreLoboZarpazoVersus, srcHombreLoboSaltoVersus],
    t_shadow: [srcShadowAtaqueVersus], guardian_alba: [srcGuardianAlbaAtaqueVersus, srcGuardianAlbaHabilidadVersus],
    dragon_hielo: [srcDragonHieloDescensoAltoVersus, srcDragonHieloDescensoBajoVersus, srcDragonHieloAtaqueVersus, srcDragonHieloVueloVersus],
    azrak: [srcAzrakAtaqueVersus], kalamo: [srcKalamoAtaqueVersus, srcKalamoHabilidadVersus], kairos: [srcKairosAtaqueVersus],
  };
  const trajes=equipoConfirmado
    ? equipoConfirmado.personajes.flatMap((id,lado)=>id===personaje?[equipoConfirmado.trajes[lado]]:[])
    : [personaje===personajeJugadorVersus?trajePersonajeVersus(personajeVersusUno,personaje):null,
       personaje===personajeRivalVersus?trajePersonajeVersus(personajeVersusDos,personaje):null];
  const extras=trajes.filter(Boolean).flatMap(id=>globalThis.TowerRewards?.find(id)?TowerRewards.combat(id):CostumeResources.combat(id).map(p=>p.slice(2)));
  if(personaje===personajeJugadorVersus)extras.push(...(globalThis.TowerOutfitPreview?.combat(personaje)||[]));
  return [personajesVersus[personaje]?.base, posesDanoPersonajeVersus[personaje], ...(poses[personaje] || []),...extras].filter(Boolean);
}
async function prepararImagenesCombate(personajes) {
  const adaptador=adaptadorSalasVersus,online=!modoArcadeActivo&&adaptador.proveedor==='supabase';
  const fallo=cambio=>new Error((I18n.language==='en'
    ? ['The duel changed. Prepare its resources again.','Outfits changed during preparation. Please retry.']
    : I18n.language==='pt-BR'?['O duelo mudou. Prepare os recursos novamente.','Os trajes mudaram durante a preparação. Tente novamente.']
    : ['El duelo cambió. Volvé a preparar los recursos.','Los trajes cambiaron durante la preparación. Reintentá.'])[cambio?1:0]);
  const confirmar=async()=>{
    const equipo=await adaptador.confirmarTrajesSala();
    const sala=adaptador.obtenerSala(),propio=sala?.jugadores.find(p=>p.id===equipo.usuarioId),rival=sala?.jugadores.find(p=>p.id===equipo.rivalId);
    if(adaptador!==adaptadorSalasVersus||sala?.id!==equipo.roomId||!propio||!rival
      ||propio.personaje!==personajeJugadorVersus||rival.personaje!==personajeRivalVersus
      ||personajes[0]!==propio.personaje||personajes[1]!==rival.personaje)throw fallo(false);
    const chars=[propio.personaje,rival.personaje],trajes=[equipo.propios[chars[0]]||null,equipo.rival[chars[1]]||null];
    return {roomId:equipo.roomId,usuarioId:equipo.usuarioId,rivalId:equipo.rivalId,personajes:chars,trajes};
  };
  for(let intento=0;intento<3;intento++){
  const equipo=online?await confirmar():null;
  const recursos=personajes.flatMap(personaje=>recursosPersonajeCombate(personaje,equipo));
  await GameResources.combat(recursos.concat(
    arenasVersus.map(arena => arena.src), fondoVersus.getAttribute("src"),
    personajes.map(id => CharacterMusic.tracks[id])), personajes);
  // Retain decoded frames for this pair only, instead of all fighters on mobile.
  const urls = [...new Set(recursos)];
  const images = await Promise.all(urls.map(src => new Promise((resolve, reject) => {
    const image = new Image(); image.decoding = "async";
    let settled = false;
    const finish = error => {
      if (settled) return; settled = true; clearTimeout(timer);
      image.onload = image.onerror = null;
      if (error) reject(error); else resolve(image);
    };
    const timer = setTimeout(() => finish(new Error(`No se pudo preparar ${src}`)), 15000);
    image.onerror = () => finish(new Error(`No se pudo cargar ${src}`));
    image.onload = async () => {
      try { await image.decode(); finish(); } catch (error) { finish(error); }
    };
    image.src = src;
  })));
  if(online){
    const vigente=await confirmar();
    if(JSON.stringify(equipo)!==JSON.stringify(vigente))continue;
    trajesListosCombateOnline=equipo;
  }
  return images;
  }
  throw fallo(true);
}

const posesDanoPersonajeVersus = {
  explorador: 'assets/images/personajes/versus/explorador-atrapado-eclipse.png',
  mago: 'assets/images/personajes/versus/mago-impacto-v2.webp',
  // The observer must recognize the same combat sprite when damage ends.
  guardiana: 'assets/images/personajes/versus/guardiana-impacto-tronco-frontal-v1.png',
  dragon: 'assets/images/personajes/versus/dragon-susto-impacto.png',
  kairos: srcKairosImpactoVersus,
  hombre_lobo: srcHombreLoboImpactoVersus,
  t_shadow: srcShadowImpactoVersus,
  guardian_alba: srcGuardianAlbaImpactoVersus,
  dragon_hielo: srcDragonHieloImpactoVersus,
  azrak: srcAzrakImpactoVersus,
  kalamo: srcKalamoImpactoVersus,
};

function observarPoseDanoPersonajeVersus(elemento, obtenerPersonaje) {
  new MutationObserver(() => {
    const personaje = obtenerPersonaje();
    const pose = posesDanoPersonajeVersus[personaje];
    const recibiendoDano = elemento.classList.contains("recibiendo-dano")
      || elemento.classList.contains("recibiendo-dano-magico");
    elemento.classList.toggle("impacto-combate-activo", recibiendoDano);
    if (!pose && !trajePersonajeVersus(elemento,personaje) && !(elemento===personajeVersusUno&&globalThis.TowerOutfitPreview?.asset(personaje))) return;
    if (recibiendoDano) {
      actualizarPoseCombateVersus(elemento, personaje);
    } else if ((pose && elemento.src.endsWith(pose)) || elemento.src.includes('/trajes/') || elemento.src.includes('/tower-preview/') || elemento.getAttribute('src')===globalThis.TowerOutfitPreview?.asset(personaje,'impacto')) {
      actualizarPoseCombateVersus(elemento, personaje);
    }
  }).observe(elemento, { attributes: true, attributeFilter: ["class"] });
}

observarPoseDanoPersonajeVersus(personajeVersusUno, () => personajeJugadorVersus);
observarPoseDanoPersonajeVersus(personajeVersusDos, () => personajeRivalVersus);

const demoVersus = {
  tematicaParaJugador: "frutas",
  tematicaParaRival: "paises",
  palabrasJugador: [],
  palabrasRival: [],
  indiceJugador: 0,
  indiceRival: 0,
  palabrasCompletadasJugador: 0,
  palabrasCompletadasRival: 0,
  ultimaPalabraFalladaJugador: "",
  ultimaPalabraFalladaRival: "",
  letrasJugador: new Set(),
  letrasRival: new Set(),
  teclasRobadasJugador: new Set(),
  teclasRobadasRival: new Set(),
  erroresJugador: 0,
  erroresRival: 0,
  vidasJugador: vidasInicialesVersus,
  vidasRival: vidasInicialesVersus,
  cargaHabilidadJugador: 0,
  cargaHabilidadRival: 0,
  recuperacionHieloTorre: ArcadeRules.createNyborFreezeRecovery(),
  pistaLupaJugador: "",
  pistaLupaRival: "",
  efectoRivalHasta: 0,
  efectoRival: "",
  firmaEfectoHabilidad: "",
  temporizadorEfectoHabilidad: null,
  intervaloCaosHabilidad: null,
  temporizadoresHabilidad: [],
  temporizadoresImpactoHabilidad: [],
  tiempoJugador: duracionPartidaVersus,
  tiempoRival: duracionPartidaVersus,
  finalizadoJugador: false,
  finalizadoRival: false,
  motivoFinalJugador: "",
  motivoFinalRival: "",
  intervaloTiempo: null,
  intervaloRival: null,
  temporizadorAviso: null,
  temporizadorAnuncioFin: null,
  resolverAnuncioFin: null,
  temporizadorRevelacionJugador: null,
  temporizadorRevelacionRival: null,
  temporizadoresAtaqueJugador: [],
  temporizadoresAtaqueRival: [],
  temporizadorCinematica: null,
  temporizadorReaccionCinematica: null,
  resolverCinematica: null,
  temporizadoresEntrada: [],
  entradaActiva: false,
  partidaFinalizada: false,
};

function programarPasoAtaqueVersus(accion, demora, atacante) {
  const temporizador = setTimeout(accion, demora);
  const grupo = atacante === "rival"
    ? demoVersus.temporizadoresAtaqueRival
    : demoVersus.temporizadoresAtaqueJugador;
  grupo.push(temporizador);
}

function mostrarPoseDanoPersonajeVersus(elemento, personaje) {
  if (!posesCombateVersus.get(elemento)?.ataque && !posesCombateVersus.get(elemento)?.habilidad) {
    const pose = posesDanoPersonajeVersus[personaje];
    if (pose) elemento.src = pose;
  }
}

function restaurarPoseBasePersonajeVersus(elemento, personaje) {
  actualizarPoseCombateVersus(elemento, personaje);
}

function limpiarAnimacionAtaqueJugadorVersus() {
  personajeVersusUno.classList.remove("rayo-union-atacando");
  personajeVersusUno.parentElement.querySelector(".rayo-basico-union:not(.desde-rival)")?.remove();
  demoVersus.temporizadoresAtaqueJugador.forEach(clearTimeout);
  demoVersus.temporizadoresAtaqueJugador = [];
  establecerPoseCombateVersus(personajeVersusUno, "ataque", null);
  restaurarPoseBasePersonajeVersus(personajeVersusDos, personajeRivalVersus);
  personajeVersusUno.classList.remove(
    "preparando-bumeran",
    "lanzando-bumeran",
    "concentrando-hechizo",
    "lanzando-hechizo",
    "lanzando-viento",
    "rugiendo-dragon",
    "zarpando-lobo",
    "cortando-shadow",
    "lanzando-lumen",
    "lanzando-hielo",
    "cortando-infernal",
    "lanzando-tinta",
    "lanzando-tiempo",
  );
  personajeVersusDos.classList.remove("recibiendo-dano");
  vidasVersusDos.classList.remove("recibiendo-dano");
  bumeranVersus.classList.remove("volando");
  proyectilMagoJugadorVersus.classList.remove("volando");
  proyectilGuardianaVersus.classList.remove("volando");
  rugidoDragonVersus.classList.remove("volando");
  zarpazoLoboVersus.classList.remove("volando", "desde-rival");
  corteShadowVersus.classList.remove("volando", "desde-rival");
  corteLumenVersus.classList.remove("volando", "desde-rival");
  alientoHieloVersus.classList.remove("volando", "desde-rival");
  corteInfernalVersus.classList.remove("volando", "desde-rival");
  latigazoTintaKalamoVersus.classList.remove("volando", "desde-rival");
  agujaTiempoKairosVersus.classList.remove("volando", "desde-rival");
  herramientasPruebasVersus.classList.remove("ataque-en-curso");
}

function limpiarAnimacionAtaqueRivalVersus() {
  personajeVersusDos.classList.remove("rayo-union-atacando");
  personajeVersusDos.parentElement.querySelector(".rayo-basico-union.desde-rival")?.remove();
  demoVersus.temporizadoresAtaqueRival.forEach(clearTimeout);
  demoVersus.temporizadoresAtaqueRival = [];
  establecerPoseCombateVersus(personajeVersusDos, "ataque", null);
  restaurarPoseBasePersonajeVersus(personajeVersusUno, personajeJugadorVersus);
  personajeVersusDos.classList.remove(
    "preparando-bumeran",
    "lanzando-bumeran",
    "concentrando-hechizo",
    "lanzando-hechizo",
    "lanzando-viento",
    "rugiendo-dragon",
    "zarpando-lobo",
    "cortando-shadow",
    "lanzando-lumen",
    "lanzando-hielo",
    "cortando-infernal",
    "lanzando-tinta",
    "lanzando-tiempo",
  );
  personajeVersusUno.classList.remove("recibiendo-dano-magico");
  vidasVersusUno.classList.remove("recibiendo-dano");
  proyectilMagoVersus.classList.remove("volando");
  bumeranVersus.classList.remove("volando", "desde-rival");
  proyectilGuardianaVersus.classList.remove("volando", "desde-rival");
  rugidoDragonVersus.classList.remove("volando", "desde-rival");
  zarpazoLoboVersus.classList.remove("volando", "desde-rival");
  corteShadowVersus.classList.remove("volando", "desde-rival");
  corteLumenVersus.classList.remove("volando", "desde-rival");
  alientoHieloVersus.classList.remove("volando", "desde-rival");
  corteInfernalVersus.classList.remove("volando", "desde-rival");
  latigazoTintaKalamoVersus.classList.remove("volando", "desde-rival");
  agujaTiempoKairosVersus.classList.remove("volando", "desde-rival");
}

function limpiarAnimacionAtaqueVersus() {
  limpiarAnimacionAtaqueJugadorVersus();
  limpiarAnimacionAtaqueRivalVersus();
}

function configurarPersonajesCombateVersus() {
  refrescarTrajesVersus();
  posesCombateVersus.delete(personajeVersusUno);
  posesCombateVersus.delete(personajeVersusDos);
  const personaje = personajesVersus[personajeJugadorVersus];
  personajeVersusUno.src = spriteTrajeVersus(personajeVersusUno,personajeJugadorVersus,personaje.base);
  CombatUI.attribute(personajeVersusUno, 'alt', `${personaje.nombre} del jugador 1`);
  personajeVersusUno.classList.remove(
    "personaje-explorador",
    "personaje-mago",
    "personaje-guardiana",
    "personaje-dragon",
    "personaje-hombre_lobo",
    "personaje-t_shadow",
    "personaje-guardian_alba",
    "personaje-dragon_hielo",
    "personaje-azrak",
    "personaje-kalamo",
    "personaje-kairos",
  );
  personajeVersusUno.classList.add(`personaje-${personajeJugadorVersus}`);
  const personajeRival = personajesVersus[personajeRivalVersus] || personajesVersus.mago;
  personajeVersusDos.src = spriteTrajeVersus(personajeVersusDos,personajeRivalVersus,personajeRival.base);
  CombatUI.attribute(personajeVersusDos, 'alt', `${personajeRival.nombre} del jugador 2`);
  personajeVersusDos.classList.remove(
    "personaje-explorador",
    "personaje-mago",
    "personaje-guardiana",
    "personaje-dragon",
    "personaje-hombre_lobo",
    "personaje-t_shadow",
    "personaje-guardian_alba",
    "personaje-dragon_hielo",
    "personaje-azrak",
    "personaje-kalamo",
    "personaje-kairos",
  );
  personajeVersusDos.classList.add(`personaje-${personajeRivalVersus}`);
  actualizarPanelHabilidadVersus(
    adaptadorSalasVersus.proveedor === "supabase"
      ? (partidaOnlineVersus?.me?.abilityCharge || 0)
      : demoVersus.cargaHabilidadJugador,
    adaptadorSalasVersus.proveedor === "supabase"
      ? (partidaOnlineVersus?.me?.abilityHint || "")
      : demoVersus.pistaLupaJugador,
  );
}

function programarPasoEntradaVersus(accion, demora) {
  const temporizador = setTimeout(accion, demora);
  demoVersus.temporizadoresEntrada.push(temporizador);
}

function programarAleteoEntradaNivor(elemento) {
  const cuadros = [
    srcDragonHieloDescensoAltoVersus,
    srcDragonHieloDescensoBajoVersus,
  ];
  elemento.classList.add("nivor-aleteando");
  elemento.src = spriteTrajeVersus(elemento, 'dragon_hielo', cuadros[0]);
  for (let paso = 1; paso <= 11; paso += 1) {
    programarPasoEntradaVersus(() => {
      elemento.src = spriteTrajeVersus(elemento, 'dragon_hielo', cuadros[paso % cuadros.length]);
    }, paso * 210);
  }
}

function programarTransformacionEntradaHombreLobo(elemento) {
  elemento.src = spriteTrajeVersus(elemento, 'hombre_lobo', srcHombreLoboHumanoVersus);

  programarPasoEntradaVersus(() => {
    elemento.src = spriteTrajeVersus(elemento, 'hombre_lobo', srcHombreLoboTransformacionVersus);
    reproducirSonidoVersus("versusAtaqueUno", 0.52);
  }, 760);

  programarPasoEntradaVersus(() => {
    elemento.src = spriteTrajeVersus(elemento, 'hombre_lobo', srcHombreLoboAullidoVersus);
    reproducirSonidoVersus("lobos", 0.72);
  }, 1510);

  programarPasoEntradaVersus(() => {
    elemento.src = spriteTrajeVersus(elemento, 'hombre_lobo', srcHombreLoboBaseVersus);
  }, 2520);
}

function programarEntradaKairosVersus(elemento) {
  elemento.src = spriteTrajeVersus(elemento, "kairos", srcKairosBaseVersus);
}

function limpiarEntradaDueloVersus() {
  secuenciaPreparacionCombate++;
  preparandoImagenesCombate = false;
  marcoVersus.querySelector('.preparacion-imagenes-combate')?.remove();
  demoVersus.temporizadoresEntrada.forEach(clearTimeout);
  demoVersus.temporizadoresEntrada = [];
  demoVersus.entradaActiva = false;
  if (personajeVersusUno.classList.contains("entrada-union")) { posesCombateVersus.delete(personajeVersusUno); actualizarPoseCombateVersus(personajeVersusUno); }
  personajeVersusUno.classList.remove("entrada-union");
  if(personajeVersusDos.classList.contains('entrada-union')){posesCombateVersus.delete(personajeVersusDos);actualizarPoseCombateVersus(personajeVersusDos);}
  personajeVersusDos.classList.remove('entrada-union');
  personajeVersusUno.classList.remove("nivor-aleteando");
  personajeVersusDos.classList.remove("nivor-aleteando");
  marcoVersus.classList.remove("duelo-en-introduccion");
  entradaDueloVersus.className = "entrada-duelo-versus oculto";
  personajeVersusUno.classList.remove(
    "entrando-duelo",
    "entrada-explorador",
    "entrada-mago",
    "entrada-guardiana",
    "entrada-dragon",
    "entrada-hombre_lobo",
    "entrada-t_shadow",
    "entrada-guardian_alba",
    "entrada-dragon_hielo",
    "entrada-azrak",
    "entrada-kalamo",
    "entrada-kairos",
  );
  personajeVersusDos.classList.remove(
    "entrando-duelo",
    "entrada-explorador-rival",
    "entrada-mago-rival",
    "entrada-guardiana-rival",
    "entrada-dragon-rival",
    "entrada-hombre_lobo-rival",
    "entrada-t_shadow-rival",
    "entrada-guardian_alba-rival",
    "entrada-dragon_hielo-rival",
    "entrada-azrak-rival",
    "entrada-kalamo-rival",
    "entrada-kairos-rival",
  );
  bumeranVersus.classList.remove("mostrando-entrada");
}

function comenzarRondaVersus() {
  document.querySelector(".versus-insignia").hidden = true;
  if (tutorialCombateVersus.activo) return;
  if (modoArcadeActivo&&torreEnCurso) {
    bloquearTecladoDemoVersus();
    void torreAutoritativa.send('start').then(result=>{if(result)continuarRelojTorre();});return;
  }
  if (autoridadDueloAventura?.active()) {
    bloquearTecladoDemoVersus();
    void autoridadDueloAventura.start();
    return;
  }
  if (dueloAventuraActivo?.tipo === "calamo_desierto") iniciarTemaCalamo();
  mostrarEstadoProgresoVersus(
    document.getElementById("estadoProgresoUno"),
    "Elegí una letra",
  );
  if (adaptadorSalasVersus.proveedor === "supabase" && partidaOnlineVersus) {
    mostrarEstadoProgresoVersus(document.getElementById("estadoProgresoDos"), "Rival conectado");
    actualizarTecladoPartidaOnline(partidaOnlineVersus);
    demoVersus.intervaloTiempo = setInterval(actualizarRelojPartidaOnline, 1000);
    return;
  }
  mostrarEstadoProgresoVersus(document.getElementById("estadoProgresoDos"), "Pensando...");
  habilitarTecladoVersus();
  demoVersus.intervaloTiempo = setInterval(actualizarRelojesVersus, 1000);
  demoVersus.intervaloRival = setInterval(
    jugarTurnoRivalVersus,
    obtenerIntervaloJugadaRivalVersus(),
  );
}

async function jugarLetraVersus(letra, boton) {
  if (!boton.disabled) reproducirPulsacionTeclaVersus("jugador");
  if (tutorialCombateVersus.activo) {
    jugarLetraTutorialVersus(letra, boton);
    return;
  }
  if (modoArcadeActivo&&torreEnCurso) {
    if(boton.disabled||demoVersus.partidaFinalizada)return;
    const word=torreAutoritativa.view()?.detail.player.index;
    const previousSeq=torreAutoritativa.view()?.detail.events?.at(-1)?.seq||0;
    boton.disabled=true;
    const result=await torreAutoritativa.send('letter',{letter:letra,word});
    const event=result?.attempt?.detail.events?.findLast(e=>e.seq>previousSeq&&e.type==='letter'&&e.actor==='player'&&e.letter===letra);
    if(event)reproducirSonidoVersus(event.correct?'acertar':'error',event.correct?0.5:0.48);
    return;
  }
  if (autoridadDueloAventura?.active()) {
    if (boton.disabled || demoVersus.partidaFinalizada) return;
    const word = AdventureOnline.view().detail.player.index;
    const clave = word + ':' + letra;
    letrasPendientesDueloAventura.add(clave);
    sincronizarTecladoDueloAventura();
    try { await autoridadDueloAventura.send({op:'letter',letter:letra,word}); }
    finally { letrasPendientesDueloAventura.delete(clave); if(autoridadDueloAventura.active())sincronizarTecladoDueloAventura(); }
    return;
  }
  if (adaptadorSalasVersus.proveedor !== "supabase") {
    jugarLetraDemoVersus(letra, boton);
    return;
  }
  if (boton.disabled || jugadaOnlineEnCurso || !partidaOnlineVersus) return;
  jugadaOnlineEnCurso = true;
  actualizarTecladoPartidaOnline(partidaOnlineVersus);
  try {
    await adaptadorSalasVersus.jugarLetra(letra);
  } catch (error) {
    mostrarEstadoProgresoVersus(
      document.getElementById("estadoProgresoUno"),
      error.message || "No pudimos enviar la letra.",
      "error",
    );
  } finally {
    jugadaOnlineEnCurso = false;
    if (partidaOnlineVersus) actualizarTecladoPartidaOnline(partidaOnlineVersus);
  }
}

function finalizarEntradaDueloVersus() {
  if (!demoVersus.entradaActiva || preparandoImagenesCombate) return;
  const anuncioDueloMostrado = entradaDueloVersus.classList.contains("mostrando-duelo");
  limpiarEntradaDueloVersus();
  configurarPersonajesCombateVersus();
  if (!anuncioDueloMostrado) reproducirSonidoVersus("versusFight", 0.78);
  comenzarRondaVersus();
}

function prepararTrajeEntradaKalamo() {
  for (const [lado, elemento] of [['uno', personajeVersusUno], ['dos', personajeVersusDos]]) {
    const traje = trajePersonajeVersus(elemento, 'kalamo');
    for (let fase = 1; fase <= 3; fase += 1) {
      const img = marcoVersus.querySelector(`.entrada-tinta-${lado} .entrada-formacion-kalamo-${fase}`);
      if (!img) continue;
      img.dataset.original ||= img.getAttribute('src');
      img.src = (elemento===personajeVersusUno?globalThis.TowerOutfitPreview?.asset('kalamo',`formacion-${fase}`):null) || globalThis.TowerRewards?.asset(traje,`formacion-${fase}`) || (traje ? CosmeticStore.asset(traje, `formacion-${fase}`) : img.dataset.original);
    }
  }
}

async function iniciarEntradaDueloVersus(opciones = {}) {
  document.querySelector(".versus-insignia").hidden = false;
  if (demoVersus.partidaFinalizada || demoVersus.entradaActiva) return;
  prepararTrajeEntradaKalamo();
  demoVersus.entradaActiva = true;
  preparandoImagenesCombate = true;
  const sequence = ++secuenciaPreparacionCombate;
  const pair = [personajeJugadorVersus, personajeRivalVersus];
  bloquearTecladoDemoVersus();
  const notice = document.createElement('div'); notice.className = 'preparacion-imagenes-combate';
  notice.innerHTML = '<p role="status"></p><button type="button" hidden></button>';
  CombatUI.text(notice.querySelector('p'), 'Preparando a los luchadores…');CombatUI.text(notice.querySelector('button'), 'Reintentar');
  marcoVersus.querySelector('.preparacion-imagenes-combate')?.remove(); marcoVersus.append(notice);
  imagenesCombateListas = [];
  try {
    const images = await prepararImagenesCombate(pair);
    if (sequence !== secuenciaPreparacionCombate || demoVersus.partidaFinalizada) return;
    if (pair[0] !== personajeJugadorVersus || pair[1] !== personajeRivalVersus) { limpiarEntradaDueloVersus(); return; }
    imagenesCombateListas = images;
  } catch (error) {
    if (sequence !== secuenciaPreparacionCombate) return;
    CombatUI.text(notice.querySelector('p'), 'No se pudieron preparar las imágenes. Reintentá para comenzar.');
    const retry = notice.querySelector('button'); retry.hidden = false;
    retry.onclick = () => { limpiarEntradaDueloVersus(); void iniciarEntradaDueloVersus(opciones); };
    return;
  }
  preparandoImagenesCombate = false; notice.remove();
  prepararTrajeEntradaKalamo();
  if(opciones.omitirAnimacion){
    demoVersus.entradaActiva=false;
    configurarPersonajesCombateVersus();comenzarRondaVersus();return;
  }
  const movimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duracion = movimientoReducido ? 450 : duracionEntradaDueloVersus;
  demoVersus.entradaActiva = true;
  bloquearTecladoDemoVersus();
  marcoVersus.classList.add("duelo-en-introduccion");
  entradaDueloVersus.className = [
    "entrada-duelo-versus",
    `entrada-jugador-${personajeJugadorVersus}`,
    `entrada-rival-${personajeRivalVersus}`,
  ].join(" ");
  personajeVersusUno.classList.add("entrando-duelo", `entrada-${personajeJugadorVersus}`);
  personajeVersusDos.classList.add(
    "entrando-duelo",
    `entrada-${personajeRivalVersus}-rival`,
  );
  mostrarEstadoProgresoVersus(
    document.getElementById("estadoProgresoUno"),
    "Preparándose...",
  );
  mostrarEstadoProgresoVersus(
    document.getElementById("estadoProgresoDos"),
    "Preparándose...",
  );

  if (!movimientoReducido && personajeJugadorVersus === 'explorador' && trajePersonajeVersus(personajeVersusUno,'explorador') === 'aren-union') {
    personajeVersusUno.src = CosmeticStore.asset('aren-union');
    // Union forms in place; never leave the lateral entrance queued underneath.
    personajeVersusUno.classList.remove('entrada-explorador');
    personajeVersusUno.classList.add('entrada-union');
    programarPasoEntradaVersus(() => { posesCombateVersus.delete(personajeVersusUno); actualizarPoseCombateVersus(personajeVersusUno); personajeVersusUno.classList.remove('entrada-union'); }, 2180);
  }
  if (!movimientoReducido && personajeRivalVersus === 'explorador' && trajePersonajeVersus(personajeVersusDos,'explorador') === 'aren-union') {
    personajeVersusDos.src=CosmeticStore.asset('aren-union');
    personajeVersusDos.classList.remove('entrada-explorador-rival');
    personajeVersusDos.classList.add('entrada-union');
    programarPasoEntradaVersus(()=>{posesCombateVersus.delete(personajeVersusDos);actualizarPoseCombateVersus(personajeVersusDos);personajeVersusDos.classList.remove('entrada-union');},2180);
  }
  if (!movimientoReducido && personajeJugadorVersus === "explorador" && trajePersonajeVersus(personajeVersusUno,'explorador') !== 'aren-union') {
    programarPasoEntradaVersus(() => {
      personajeVersusUno.src = spriteTrajeVersus(personajeVersusUno,'explorador',srcExploradorPreparaBumeran);
      bumeranVersus.classList.add("mostrando-entrada");
    }, 1280);
    programarPasoEntradaVersus(() => {
      personajeVersusUno.src = spriteTrajeVersus(personajeVersusUno,'explorador',srcExploradorBaseVersus);
      bumeranVersus.classList.remove("mostrando-entrada");
    }, 2180);
  }
  if (!movimientoReducido && personajeJugadorVersus === "dragon_hielo") {
    programarAleteoEntradaNivor(personajeVersusUno);
    programarPasoEntradaVersus(() => { personajeVersusUno.src = spriteTrajeVersus(personajeVersusUno, 'dragon_hielo', srcDragonHieloBaseVersus); personajeVersusUno.classList.remove("nivor-aleteando"); }, 3180);
  }
  if (!movimientoReducido && personajeRivalVersus === "dragon_hielo") {
    programarAleteoEntradaNivor(personajeVersusDos);
    programarPasoEntradaVersus(() => { personajeVersusDos.src = spriteTrajeVersus(personajeVersusDos, 'dragon_hielo', srcDragonHieloBaseVersus); personajeVersusDos.classList.remove("nivor-aleteando"); }, 3180);
  }
  if (!movimientoReducido && personajeJugadorVersus === "hombre_lobo") {
    programarTransformacionEntradaHombreLobo(personajeVersusUno);
  }
  if (!movimientoReducido && personajeRivalVersus === "hombre_lobo") {
    programarTransformacionEntradaHombreLobo(personajeVersusDos);
  }
  if (!movimientoReducido && personajeJugadorVersus === "kairos") {
    programarEntradaKairosVersus(personajeVersusUno);
  }
  if (!movimientoReducido && personajeRivalVersus === "kairos") {
    programarEntradaKairosVersus(personajeVersusDos);
  }

  programarPasoEntradaVersus(() => {
    entradaDueloVersus.classList.add("mostrando-duelo");
    reproducirSonidoVersus("versusFight", 0.78);
  }, movimientoReducido ? 80 : 2250);
  programarPasoEntradaVersus(finalizarEntradaDueloVersus, duracion);
}

function reproducirRayoUnionVersus(lado) {
  const jugador=lado==='jugador',actor=jugador?personajeVersusUno:personajeVersusDos,rival=jugador?personajeVersusDos:personajeVersusUno;
  if(jugador)limpiarAnimacionAtaqueJugadorVersus();else limpiarAnimacionAtaqueRivalVersus();
  establecerPoseCombateVersus(actor,'ataque',srcExploradorLanzaBumeran);
  actor.classList.add('rayo-union-atacando');
  const arco=new Image();arco.className='rayo-basico-union '+(jugador?'':'desde-rival');
  arco.src='assets/images/trajes/aren-union-rayo-v2.webp';arco.alt='';arco.setAttribute('aria-hidden','true');actor.parentElement.append(arco);
  function alinearRayo(){
    if(!arco.isConnected)return;
    const arena=actor.parentElement.getBoundingClientRect(),a=actor.getBoundingClientRect(),b=rival.getBoundingClientRect();
    const ratio=(actor.naturalWidth||1152)/(actor.naturalHeight||1536),h=Math.min(a.height,a.width/ratio),w=h*ratio;
    const flip=new DOMMatrixReadOnly(getComputedStyle(actor).transform).a<0;
    const x=a.left+(a.width-w)/2+w*(flip?1-.95:.95),y=a.bottom-h+h*.334;
    const tx=b.left+b.width*.5,ty=b.top+b.height*.48,dx=tx-x,dy=ty-y;
    arco.style.left=(x-arena.left)+'px';arco.style.top=(y-arena.top)+'px';
    arco.style.width=Math.hypot(dx,dy)+'px';arco.style.height=Math.max(28,h*.19)+'px';
    arco.style.transform='translateY(-50%) rotate('+Math.atan2(dy,dx)+'rad)';
    requestAnimationFrame(alinearRayo);
  }
  alinearRayo();
  reproducirSonidoVersus('versusAtaqueUno',.72);
  const claseDano = jugador ? 'recibiendo-dano' : 'recibiendo-dano-magico';
  const vidasRival = jugador ? vidasVersusDos : vidasVersusUno;
  programarPasoAtaqueVersus(()=>{rival.classList.remove(claseDano);void rival.offsetWidth;rival.classList.add(claseDano);vidasRival.classList.add('recibiendo-dano');reproducirSonidoVersus('versusAtaqueDos',.76);},380,lado);
  programarPasoAtaqueVersus(()=>{rival.classList.remove(claseDano);vidasRival.classList.remove('recibiendo-dano');actor.classList.remove('rayo-union-atacando');arco.remove();if(jugador)limpiarAnimacionAtaqueJugadorVersus();else limpiarAnimacionAtaqueRivalVersus();},950,lado);
}

function reproducirAtaqueBumeranVersus() {
  if (trajePersonajeVersus(personajeVersusUno,'explorador')==='aren-union') return reproducirRayoUnionVersus('jugador');
  limpiarAnimacionAtaqueJugadorVersus();
  herramientasPruebasVersus.classList.add("ataque-en-curso");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reproducirSonidoVersus("versusAtaqueUno", 0.72);
    programarPasoAtaqueVersus(() => {
      reproducirSonidoVersus("versusAtaqueDos", 0.76);
    }, 110, "jugador");
    personajeVersusDos.classList.add("recibiendo-dano");
    programarPasoAtaqueVersus(() => {
      personajeVersusDos.classList.remove("recibiendo-dano");
    }, 220, "jugador");
    programarPasoAtaqueVersus(limpiarAnimacionAtaqueJugadorVersus, 280, "jugador");
    return;
  }

  establecerPoseCombateVersus(personajeVersusUno, "ataque", srcExploradorPreparaBumeran);
  personajeVersusUno.classList.add("preparando-bumeran");

  programarPasoAtaqueVersus(() => {
    establecerPoseCombateVersus(personajeVersusUno, "ataque", srcExploradorLanzaBumeran);
    personajeVersusUno.classList.remove("preparando-bumeran");
    personajeVersusUno.classList.add("lanzando-bumeran");
    void bumeranVersus.offsetWidth;
    bumeranVersus.classList.add("volando");
    reproducirSonidoVersus("versusAtaqueUno", 0.72);
  }, 260, "jugador");

  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.add("recibiendo-dano");
    vidasVersusDos.classList.add("recibiendo-dano");
    reproducirSonidoVersus("versusAtaqueDos", 0.78);
  }, 760, "jugador");

  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.remove("recibiendo-dano");
    vidasVersusDos.classList.remove("recibiendo-dano");
  }, 1110, "jugador");

  programarPasoAtaqueVersus(limpiarAnimacionAtaqueJugadorVersus, 1510, "jugador");
}

function alinearPoderCelestial(actor, proyectil, jugador) {
  proyectil.style.removeProperty('--mago-inicio');
  proyectil.style.removeProperty('--mago-altura');
  if (trajePersonajeVersus(actor, 'mago') !== 'zafir-celestial') return;
  const rect = actor.getBoundingClientRect(), marco = proyectil.offsetParent.getBoundingClientRect();
  // La imagen de ataque es horizontal (3:2); el cristal está al frente del báculo.
  const ancho = Math.min(rect.width, rect.height * 1.5), alto = ancho / 1.5;
  const x = rect.left + (rect.width - ancho) / 2 + ancho * (jugador ? .96 : .04);
  const y = rect.bottom - alto + alto * .27;
  proyectil.style.setProperty('--mago-inicio', `${100 * (jugador ? x - marco.left : marco.right - x) / marco.width}%`);
  proyectil.style.setProperty('--mago-altura', `${100 * (y - marco.top) / marco.height}%`);
}

function reproducirAtaqueMagoJugadorVersus() {
  limpiarAnimacionAtaqueJugadorVersus();
  herramientasPruebasVersus.classList.add("ataque-en-curso");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reproducirSonidoVersus("versusAtaqueUno", 0.72);
    programarPasoAtaqueVersus(() => {
      reproducirSonidoVersus("versusAtaqueDos", 0.76);
    }, 110, "jugador");
    personajeVersusDos.classList.add("recibiendo-dano");
    programarPasoAtaqueVersus(() => {
      personajeVersusDos.classList.remove("recibiendo-dano");
    }, 220, "jugador");
    programarPasoAtaqueVersus(limpiarAnimacionAtaqueJugadorVersus, 280, "jugador");
    return;
  }

  personajeVersusUno.classList.add("concentrando-hechizo");
  programarPasoAtaqueVersus(() => {
    establecerPoseCombateVersus(personajeVersusUno, "ataque", srcMagoAtaqueVersus);
    personajeVersusUno.classList.remove("concentrando-hechizo");
    personajeVersusUno.classList.add("lanzando-hechizo");
    alinearPoderCelestial(personajeVersusUno, proyectilMagoJugadorVersus, true);
    void proyectilMagoJugadorVersus.offsetWidth;
    proyectilMagoJugadorVersus.classList.add("volando");
    reproducirSonidoVersus("versusAtaqueUno", 0.72);
  }, 220, "jugador");

  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.add("recibiendo-dano");
    vidasVersusDos.classList.add("recibiendo-dano");
    reproducirSonidoVersus("versusAtaqueDos", 0.78);
  }, 760, "jugador");

  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.remove("recibiendo-dano");
    vidasVersusDos.classList.remove("recibiendo-dano");
  }, 1080, "jugador");

  programarPasoAtaqueVersus(limpiarAnimacionAtaqueJugadorVersus, 1300, "jugador");
}

function reproducirAtaqueGuardianaVersus() {
  limpiarAnimacionAtaqueJugadorVersus();
  herramientasPruebasVersus.classList.add("ataque-en-curso");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reproducirSonidoVersus("versusAtaqueUno", 0.72);
    programarPasoAtaqueVersus(() => {
      reproducirSonidoVersus("versusAtaqueDos", 0.76);
    }, 110, "jugador");
    personajeVersusDos.classList.add("recibiendo-dano");
    programarPasoAtaqueVersus(() => {
      personajeVersusDos.classList.remove("recibiendo-dano");
    }, 220, "jugador");
    programarPasoAtaqueVersus(limpiarAnimacionAtaqueJugadorVersus, 280, "jugador");
    return;
  }

  establecerPoseCombateVersus(personajeVersusUno, "ataque", srcGuardianaAtaqueVersus);
  personajeVersusUno.classList.add("lanzando-viento");
  void proyectilGuardianaVersus.offsetWidth;
  proyectilGuardianaVersus.classList.add("volando");
  reproducirSonidoVersus("versusAtaqueUno", 0.72);

  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.add("recibiendo-dano");
    vidasVersusDos.classList.add("recibiendo-dano");
    reproducirSonidoVersus("versusAtaqueDos", 0.78);
  }, 610, "jugador");

  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.remove("recibiendo-dano");
    vidasVersusDos.classList.remove("recibiendo-dano");
  }, 1160, "jugador");

  programarPasoAtaqueVersus(limpiarAnimacionAtaqueJugadorVersus, 1380, "jugador");
}

function reproducirAtaqueDragonVersus() {
  limpiarAnimacionAtaqueJugadorVersus();
  herramientasPruebasVersus.classList.add("ataque-en-curso");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reproducirSonidoVersus("versusAtaqueUno", 0.68);
    personajeVersusDos.classList.add("recibiendo-dano");
    programarPasoAtaqueVersus(() => {
      personajeVersusDos.classList.remove("recibiendo-dano");
    }, 220, "jugador");
    programarPasoAtaqueVersus(limpiarAnimacionAtaqueJugadorVersus, 280, "jugador");
    return;
  }

  establecerPoseCombateVersus(personajeVersusUno, "ataque", srcDragonAtaqueVersus);
  personajeVersusUno.classList.add("rugiendo-dragon");

  programarPasoAtaqueVersus(() => {
    void rugidoDragonVersus.offsetWidth;
    rugidoDragonVersus.classList.add("volando");
    reproducirSonidoVersus("versusAtaqueUno", 0.7);
  }, 180, "jugador");

  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.add("recibiendo-dano");
    vidasVersusDos.classList.add("recibiendo-dano");
    reproducirSonidoVersus("versusAtaqueDos", 0.82);
  }, 660, "jugador");

  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.remove("recibiendo-dano");
    vidasVersusDos.classList.remove("recibiendo-dano");
  }, 1010, "jugador");

  programarPasoAtaqueVersus(limpiarAnimacionAtaqueJugadorVersus, 1320, "jugador");
}

function reproducirAtaqueHombreLoboVersus() {
  limpiarAnimacionAtaqueJugadorVersus();
  herramientasPruebasVersus.classList.add("ataque-en-curso");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reproducirSonidoVersus("versusAtaqueUno", 0.76);
    personajeVersusDos.classList.add("recibiendo-dano");
    programarPasoAtaqueVersus(limpiarAnimacionAtaqueJugadorVersus, 280, "jugador");
    return;
  }

  establecerPoseCombateVersus(personajeVersusUno, "ataque", srcHombreLoboZarpazoVersus);
  personajeVersusUno.classList.add("zarpando-lobo");
  zarpazoLoboVersus.classList.remove("desde-rival");
  void zarpazoLoboVersus.offsetWidth;
  zarpazoLoboVersus.classList.add("volando");
  reproducirSonidoVersus("versusAtaqueUno", 0.78);

  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.add("recibiendo-dano");
    vidasVersusDos.classList.add("recibiendo-dano");
    reproducirSonidoVersus("versusAtaqueDos", 0.84);
  }, 610, "jugador");
  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.remove("recibiendo-dano");
    vidasVersusDos.classList.remove("recibiendo-dano");
  }, 990, "jugador");
  programarPasoAtaqueVersus(limpiarAnimacionAtaqueJugadorVersus, 1420, "jugador");
}

function reproducirAtaqueDragonHieloVersus() {
  limpiarAnimacionAtaqueJugadorVersus();
  herramientasPruebasVersus.classList.add("ataque-en-curso");
  establecerPoseCombateVersus(personajeVersusUno, "ataque", srcDragonHieloAtaqueVersus);
  personajeVersusUno.classList.add("lanzando-hielo");
  alientoHieloVersus.classList.remove("desde-rival");
  void alientoHieloVersus.offsetWidth;
  alientoHieloVersus.classList.add("volando");
  reproducirSonidoVersus("versusAtaqueUno", 0.74);
  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.add("recibiendo-dano-magico");
    vidasVersusDos.classList.add("recibiendo-dano");
    reproducirSonidoVersus("versusAtaqueDos", 0.82);
  }, 810, "jugador");
  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.remove("recibiendo-dano-magico");
    vidasVersusDos.classList.remove("recibiendo-dano");
  }, 1200, "jugador");
  programarPasoAtaqueVersus(limpiarAnimacionAtaqueJugadorVersus, 1450, "jugador");
}

function reproducirAtaqueAzrakVersus() {
  limpiarAnimacionAtaqueJugadorVersus();
  herramientasPruebasVersus.classList.add("ataque-en-curso");
  establecerPoseCombateVersus(personajeVersusUno, "ataque", srcAzrakAtaqueVersus);
  personajeVersusUno.classList.add("cortando-infernal");
  corteInfernalVersus.classList.remove("desde-rival");
  corteInfernalVersus.classList.toggle('corte-eclipse', trajePersonajeVersus(personajeVersusUno, 'azrak') === 'azrak-eclipse');
  void corteInfernalVersus.offsetWidth;
  corteInfernalVersus.classList.add("volando");
  reproducirSonidoVersus("versusAtaqueUno", 0.8);
  programarPasoAtaqueVersus(() => {
    mostrarPoseDanoPersonajeVersus(personajeVersusDos, personajeRivalVersus);
    personajeVersusDos.classList.add("recibiendo-dano-magico");
    vidasVersusDos.classList.add("recibiendo-dano");
    reproducirSonidoVersus("versusAtaqueDos", 0.86);
  }, 570, "jugador");
  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.remove("recibiendo-dano-magico");
    vidasVersusDos.classList.remove("recibiendo-dano");
  }, 950, "jugador");
  programarPasoAtaqueVersus(limpiarAnimacionAtaqueJugadorVersus, 1320, "jugador");
}

function reproducirAtaqueKalamoVersus() {
  limpiarAnimacionAtaqueJugadorVersus();
  herramientasPruebasVersus.classList.add("ataque-en-curso");
  establecerPoseCombateVersus(personajeVersusUno, "ataque", srcKalamoAtaqueVersus);
  personajeVersusUno.classList.add("lanzando-tinta");
  latigazoTintaKalamoVersus.classList.remove("desde-rival");
  void latigazoTintaKalamoVersus.offsetWidth;
  latigazoTintaKalamoVersus.classList.add("volando");
  reproducirSonidoVersus("versusAtaqueUno", 0.76);
  programarPasoAtaqueVersus(() => {
    mostrarPoseDanoPersonajeVersus(personajeVersusDos, personajeRivalVersus);
    personajeVersusDos.classList.add("recibiendo-dano-magico");
    vidasVersusDos.classList.add("recibiendo-dano");
    reproducirSonidoVersus("versusAtaqueDos", 0.82);
  }, 610, "jugador");
  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.remove("recibiendo-dano-magico");
    vidasVersusDos.classList.remove("recibiendo-dano");
  }, 980, "jugador");
  programarPasoAtaqueVersus(limpiarAnimacionAtaqueJugadorVersus, 1360, "jugador");
}

function reproducirAtaqueKairosVersus() {
  limpiarAnimacionAtaqueJugadorVersus();
  herramientasPruebasVersus.classList.add("ataque-en-curso");
  establecerPoseCombateVersus(personajeVersusUno, "ataque", srcKairosAtaqueVersus);
  personajeVersusUno.classList.add("lanzando-tiempo");
  agujaTiempoKairosVersus.classList.remove("desde-rival");
  void agujaTiempoKairosVersus.offsetWidth;
  agujaTiempoKairosVersus.classList.add("volando");
  reproducirSonidoVersus("versusAtaqueUno", 0.76);
  programarPasoAtaqueVersus(() => {
    mostrarPoseDanoPersonajeVersus(personajeVersusDos, personajeRivalVersus);
    personajeVersusDos.classList.add("recibiendo-dano-magico");
    vidasVersusDos.classList.add("recibiendo-dano");
    reproducirSonidoVersus("versusAtaqueDos", 0.84);
  }, 650, "jugador");
  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.remove("recibiendo-dano-magico");
    vidasVersusDos.classList.remove("recibiendo-dano");
  }, 1010, "jugador");
  programarPasoAtaqueVersus(limpiarAnimacionAtaqueJugadorVersus, 1380, "jugador");
}

function reproducirAtaqueShadowVersus() {
  limpiarAnimacionAtaqueJugadorVersus();
  herramientasPruebasVersus.classList.add("ataque-en-curso");
  establecerPoseCombateVersus(personajeVersusUno, "ataque", srcShadowAtaqueVersus);
  personajeVersusUno.classList.add("cortando-shadow");
  corteShadowVersus.classList.remove("desde-rival");
  void corteShadowVersus.offsetWidth;
  corteShadowVersus.classList.add("volando");
  reproducirSonidoVersus("versusAtaqueUno", 0.78);
  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.add("recibiendo-dano");
    vidasVersusDos.classList.add("recibiendo-dano");
    reproducirSonidoVersus("versusAtaqueDos", 0.84);
  }, 520, "jugador");
  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.remove("recibiendo-dano");
    vidasVersusDos.classList.remove("recibiendo-dano");
  }, 900, "jugador");
  programarPasoAtaqueVersus(limpiarAnimacionAtaqueJugadorVersus, 1260, "jugador");
}

function reproducirAtaqueGuardianAlbaVersus() {
  limpiarAnimacionAtaqueJugadorVersus();
  herramientasPruebasVersus.classList.add("ataque-en-curso");
  establecerPoseCombateVersus(personajeVersusUno, "ataque", srcGuardianAlbaAtaqueVersus);
  personajeVersusUno.classList.add("lanzando-lumen");
  corteLumenVersus.classList.remove("desde-rival");
  void corteLumenVersus.offsetWidth;
  corteLumenVersus.classList.add("volando");
  reproducirSonidoVersus("versusAtaqueUno", 0.76);
  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.add("recibiendo-dano-magico");
    vidasVersusDos.classList.add("recibiendo-dano");
    reproducirSonidoVersus("versusAtaqueDos", 0.82);
  }, 560, "jugador");
  programarPasoAtaqueVersus(() => {
    personajeVersusDos.classList.remove("recibiendo-dano-magico");
    vidasVersusDos.classList.remove("recibiendo-dano");
  }, 930, "jugador");
  programarPasoAtaqueVersus(limpiarAnimacionAtaqueJugadorVersus, 1280, "jugador");
}

function reproducirAtaqueJugadorVersus() {
  const ataque = personajesVersus[personajeJugadorVersus].ataque;
  if (ataque === "magia") {
    reproducirAtaqueMagoJugadorVersus();
    return;
  }
  if (ataque === "raices") {
    reproducirAtaqueGuardianaVersus();
    return;
  }
  if (ataque === "rugido-dragon") {
    reproducirAtaqueDragonVersus();
    return;
  }
  if (ataque === "zarpazo-feral") {
    reproducirAtaqueHombreLoboVersus();
    return;
  }
  if (ataque === "corte-sombrio") {
    reproducirAtaqueShadowVersus();
    return;
  }
  if (ataque === "corte-solar") {
    reproducirAtaqueGuardianAlbaVersus();
    return;
  }
  if (ataque === "aliento-glacial") {
    reproducirAtaqueDragonHieloVersus();
    return;
  }
  if (ataque === "corte-infernal") {
    reproducirAtaqueAzrakVersus();
    return;
  }
  if (ataque === "latigazo-tinta") {
    reproducirAtaqueKalamoVersus();
    return;
  }
  if (ataque === "aguja-tiempo") {
    reproducirAtaqueKairosVersus();
    return;
  }
  reproducirAtaqueBumeranVersus();
}

function reproducirAtaqueMagoVersus() {
  limpiarAnimacionAtaqueRivalVersus();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reproducirSonidoVersus("versusAtaqueUno", 0.72);
    programarPasoAtaqueVersus(() => {
      vibrarImpactoVersus();
      personajeVersusUno.classList.add("recibiendo-dano-magico");
      reproducirSonidoVersus("versusAtaqueDos", 0.76);
    }, 110, "rival");
    programarPasoAtaqueVersus(() => {
      personajeVersusUno.classList.remove("recibiendo-dano-magico");
    }, 220, "rival");
    return;
  }

  personajeVersusDos.classList.add("concentrando-hechizo");

  programarPasoAtaqueVersus(() => {
    establecerPoseCombateVersus(personajeVersusDos, "ataque", srcMagoAtaqueVersus);
    personajeVersusDos.classList.remove("concentrando-hechizo");
    personajeVersusDos.classList.add("lanzando-hechizo");
    alinearPoderCelestial(personajeVersusDos, proyectilMagoVersus, false);
    void proyectilMagoVersus.offsetWidth;
    proyectilMagoVersus.classList.add("volando");
    reproducirSonidoVersus("versusAtaqueUno", 0.72);
  }, 220, "rival");

  programarPasoAtaqueVersus(() => {
    vibrarImpactoVersus();
    personajeVersusUno.classList.add("recibiendo-dano-magico");
    vidasVersusUno.classList.add("recibiendo-dano");
    reproducirSonidoVersus("versusAtaqueDos", 0.78);
  }, 760, "rival");

  programarPasoAtaqueVersus(() => {
    personajeVersusUno.classList.remove("recibiendo-dano-magico");
    vidasVersusUno.classList.remove("recibiendo-dano");
  }, 1080, "rival");

  programarPasoAtaqueVersus(limpiarAnimacionAtaqueRivalVersus, 1260, "rival");
}

function reproducirAtaqueExploradorRivalVersus() {
  if (trajePersonajeVersus(personajeVersusDos,'explorador')==='aren-union') return reproducirRayoUnionVersus('rival');
  limpiarAnimacionAtaqueRivalVersus();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reproducirImpactoRivalReducidoVersus();
    return;
  }

  establecerPoseCombateVersus(personajeVersusDos, "ataque", srcExploradorPreparaBumeran);
  personajeVersusDos.classList.add("preparando-bumeran");
  bumeranVersus.classList.add("desde-rival");
  programarPasoAtaqueVersus(() => {
    establecerPoseCombateVersus(personajeVersusDos, "ataque", srcExploradorLanzaBumeran);
    personajeVersusDos.classList.remove("preparando-bumeran");
    personajeVersusDos.classList.add("lanzando-bumeran");
    void bumeranVersus.offsetWidth;
    bumeranVersus.classList.add("volando");
    reproducirSonidoVersus("versusAtaqueUno", 0.72);
  }, 260, "rival");
  programarImpactoRivalVersus(760, 1510);
}

function reproducirAtaqueGuardianaRivalVersus() {
  limpiarAnimacionAtaqueRivalVersus();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reproducirImpactoRivalReducidoVersus();
    return;
  }

  establecerPoseCombateVersus(personajeVersusDos, "ataque", srcGuardianaAtaqueVersus);
  personajeVersusDos.classList.add("lanzando-viento");
  proyectilGuardianaVersus.classList.add("desde-rival");
  void proyectilGuardianaVersus.offsetWidth;
  proyectilGuardianaVersus.classList.add("volando");
  reproducirSonidoVersus("versusAtaqueUno", 0.72);
  programarImpactoRivalVersus(610, 1380);
}

function reproducirAtaqueDragonRivalVersus() {
  limpiarAnimacionAtaqueRivalVersus();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reproducirImpactoRivalReducidoVersus();
    return;
  }

  establecerPoseCombateVersus(personajeVersusDos, "ataque", srcDragonAtaqueVersus);
  personajeVersusDos.classList.add("rugiendo-dragon");
  rugidoDragonVersus.classList.add("desde-rival");
  programarPasoAtaqueVersus(() => {
    void rugidoDragonVersus.offsetWidth;
    rugidoDragonVersus.classList.add("volando");
    reproducirSonidoVersus("versusAtaqueUno", 0.7);
  }, 180, "rival");
  programarImpactoRivalVersus(660, 1320);
}

function reproducirAtaqueHombreLoboRivalVersus() {
  limpiarAnimacionAtaqueRivalVersus();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reproducirImpactoRivalReducidoVersus();
    return;
  }
  establecerPoseCombateVersus(personajeVersusDos, "ataque", srcHombreLoboZarpazoVersus);
  personajeVersusDos.classList.add("zarpando-lobo");
  zarpazoLoboVersus.classList.add("desde-rival");
  void zarpazoLoboVersus.offsetWidth;
  zarpazoLoboVersus.classList.add("volando");
  reproducirSonidoVersus("versusAtaqueUno", 0.78);
  programarImpactoRivalVersus(610, 1420);
}

function reproducirAtaqueDragonHieloRivalVersus() {
  limpiarAnimacionAtaqueRivalVersus();
  establecerPoseCombateVersus(personajeVersusDos, "ataque", srcDragonHieloAtaqueVersus);
  personajeVersusDos.classList.add("lanzando-hielo");
  alientoHieloVersus.classList.add("desde-rival");
  void alientoHieloVersus.offsetWidth;
  alientoHieloVersus.classList.add("volando");
  reproducirSonidoVersus("versusAtaqueUno", 0.74);
  programarImpactoRivalVersus(810, 1450);
}

function reproducirAtaqueAzrakRivalVersus() {
  limpiarAnimacionAtaqueRivalVersus();
  establecerPoseCombateVersus(personajeVersusDos, "ataque", srcAzrakAtaqueVersus);
  personajeVersusDos.classList.add("cortando-infernal");
  corteInfernalVersus.classList.add("desde-rival");
  corteInfernalVersus.classList.toggle('corte-eclipse', trajePersonajeVersus(personajeVersusDos, 'azrak') === 'azrak-eclipse');
  void corteInfernalVersus.offsetWidth;
  corteInfernalVersus.classList.add("volando");
  reproducirSonidoVersus("versusAtaqueUno", 0.8);
  programarImpactoRivalVersus(570, 1320);
}

function reproducirAtaqueKalamoRivalVersus() {
  limpiarAnimacionAtaqueRivalVersus();
  establecerPoseCombateVersus(personajeVersusDos, "ataque", srcKalamoAtaqueVersus);
  personajeVersusDos.classList.add("lanzando-tinta");
  latigazoTintaKalamoVersus.classList.add("desde-rival");
  void latigazoTintaKalamoVersus.offsetWidth;
  latigazoTintaKalamoVersus.classList.add("volando");
  reproducirSonidoVersus("versusAtaqueUno", 0.76);
  programarImpactoRivalVersus(610, 1360);
}

function reproducirAtaqueKairosRivalVersus() {
  limpiarAnimacionAtaqueRivalVersus();
  establecerPoseCombateVersus(personajeVersusDos, "ataque", srcKairosAtaqueVersus);
  personajeVersusDos.classList.add("lanzando-tiempo");
  agujaTiempoKairosVersus.classList.add("desde-rival");
  void agujaTiempoKairosVersus.offsetWidth;
  agujaTiempoKairosVersus.classList.add("volando");
  reproducirSonidoVersus("versusAtaqueUno", 0.76);
  programarImpactoRivalVersus(650, 1380);
}

function reproducirAtaqueShadowRivalVersus() {
  limpiarAnimacionAtaqueRivalVersus();
  establecerPoseCombateVersus(personajeVersusDos, "ataque", srcShadowAtaqueVersus);
  personajeVersusDos.classList.add("cortando-shadow");
  corteShadowVersus.classList.add("desde-rival");
  void corteShadowVersus.offsetWidth;
  corteShadowVersus.classList.add("volando");
  reproducirSonidoVersus("versusAtaqueUno", 0.78);
  programarImpactoRivalVersus(520, 1260);
}

function reproducirAtaqueGuardianAlbaRivalVersus() {
  limpiarAnimacionAtaqueRivalVersus();
  establecerPoseCombateVersus(personajeVersusDos, "ataque", srcGuardianAlbaAtaqueVersus);
  personajeVersusDos.classList.add("lanzando-lumen");
  corteLumenVersus.classList.add("desde-rival");
  void corteLumenVersus.offsetWidth;
  corteLumenVersus.classList.add("volando");
  reproducirSonidoVersus("versusAtaqueUno", 0.76);
  programarImpactoRivalVersus(560, 1280);
}

function reproducirImpactoRivalReducidoVersus() {
  reproducirSonidoVersus("versusAtaqueUno", 0.72);
  vibrarImpactoVersus();
  personajeVersusUno.classList.add("recibiendo-dano-magico");
  programarPasoAtaqueVersus(() => {
    personajeVersusUno.classList.remove("recibiendo-dano-magico");
    reproducirSonidoVersus("versusAtaqueDos", 0.76);
  }, 220, "rival");
  programarPasoAtaqueVersus(limpiarAnimacionAtaqueRivalVersus, 280, "rival");
}

function programarImpactoRivalVersus(demoraImpacto, demoraLimpieza) {
  programarPasoAtaqueVersus(() => {
    vibrarImpactoVersus();
    personajeVersusUno.classList.add("recibiendo-dano-magico");
    vidasVersusUno.classList.add("recibiendo-dano");
    reproducirSonidoVersus("versusAtaqueDos", 0.78);
  }, demoraImpacto, "rival");
  programarPasoAtaqueVersus(() => {
    personajeVersusUno.classList.remove("recibiendo-dano-magico");
    vidasVersusUno.classList.remove("recibiendo-dano");
  }, demoraImpacto + 350, "rival");
  programarPasoAtaqueVersus(limpiarAnimacionAtaqueRivalVersus, demoraLimpieza, "rival");
}

function reproducirAtaqueRivalVersus() {
  const ataque = personajesVersus[personajeRivalVersus]?.ataque;
  if (ataque === "bumeran") {
    reproducirAtaqueExploradorRivalVersus();
    return;
  }
  if (ataque === "raices") {
    reproducirAtaqueGuardianaRivalVersus();
    return;
  }
  if (ataque === "rugido-dragon") {
    reproducirAtaqueDragonRivalVersus();
    return;
  }
  if (ataque === "zarpazo-feral") {
    reproducirAtaqueHombreLoboRivalVersus();
    return;
  }
  if (ataque === "corte-sombrio") {
    reproducirAtaqueShadowRivalVersus();
    return;
  }
  if (ataque === "corte-solar") {
    reproducirAtaqueGuardianAlbaRivalVersus();
    return;
  }
  if (ataque === "aliento-glacial") {
    reproducirAtaqueDragonHieloRivalVersus();
    return;
  }
  if (ataque === "corte-infernal") {
    reproducirAtaqueAzrakRivalVersus();
    return;
  }
  if (ataque === "latigazo-tinta") {
    reproducirAtaqueKalamoRivalVersus();
    return;
  }
  if (ataque === "aguja-tiempo") {
    reproducirAtaqueKairosRivalVersus();
    return;
  }
  reproducirAtaqueMagoVersus();
}

function mostrarEstadoProgresoVersus(elemento, mensaje, tipo = "") {
  CombatUI.text(elemento, mensaje);
  elemento.className = tipo;
}

function ocultarRevelacionPalabraVersus(elemento, claveTemporizador) {
  if (demoVersus[claveTemporizador]) clearTimeout(demoVersus[claveTemporizador]);
  demoVersus[claveTemporizador] = null;
  elemento.hidden = true;
  CombatUI.text(elemento, "");
}

function mostrarRevelacionPalabraVersus(elemento, palabra, tematica, claveTemporizador) {
  if (!palabra) return;
  ocultarRevelacionPalabraVersus(elemento, claveTemporizador);
  const etiqueta = document.createElement("span");
  const respuesta = document.createElement("strong");
  CombatUI.text(etiqueta, "La palabra era ");
  GameUI.text(respuesta, palabra);
  elemento.append(
    etiqueta,
    respuesta,
    (() => { const node = document.createElement("span"); GameUI.text(node, GameUI.key("adventure.combat.theme", {topic: CombatUI.value(obtenerNombreTemaVersus(tematica).toUpperCase())})); return node; })(),
  );
  elemento.hidden = false;
  demoVersus[claveTemporizador] = setTimeout(() => {
    elemento.hidden = true;
    CombatUI.text(elemento, "");
    demoVersus[claveTemporizador] = null;
  }, 4200);
}

function ocultarRevelacionesPalabrasVersus() {
  ocultarRevelacionPalabraVersus(
    revelacionPalabraVersusUno,
    "temporizadorRevelacionJugador",
  );
  ocultarRevelacionPalabraVersus(
    revelacionPalabraVersusDos,
    "temporizadorRevelacionRival",
  );
}

function actualizarIntentosVersus(contenedor, errores, nombreJugador) {
  const restantes = Math.max(0, maximoErroresVersus - errores);
  [...contenedor.children].forEach((intento, indice) => {
    intento.classList.toggle("agotado", indice >= restantes);
  });
  CombatUI.attribute(contenedor, "aria-label", `${nombreJugador} ${restantes === 1 ? "tiene un intento" : `tiene ${restantes} intentos`}`);
}

function bloquearTecladoDemoVersus() {
  tecladoVersus.querySelectorAll("button").forEach((boton) => {
    boton.disabled = true;
  });
}

function habilitarTecladoVersus() {
  if (modoArcadeActivo&&torreEnCurso) return sincronizarTecladoDueloAventura();
  if (autoridadDueloAventura?.active()) return sincronizarTecladoDueloAventura();
  const bloqueadoPorRaices = tecladoVersus.classList.contains("efecto-raices")
    || tecladoVersus.classList.contains("efecto-agujero-negro")
    || tecladoVersus.classList.contains("efecto-teclas-rotas")
    || tecladoVersus.classList.contains("efecto-congelado")
    || tecladoVersus.classList.contains("efecto-calavera-azrak") || tecladoVersus.classList.contains("efecto-descarga-union") || tecladoVersus.classList.contains("efecto-reloj-kairos");
  tecladoVersus.querySelectorAll("button").forEach((boton) => {
    boton.disabled = bloqueadoPorRaices;
  });
}

function mezclarPalabrasVersus(palabras) {
  const copia = [...palabras];
  for (let indice = copia.length - 1; indice > 0; indice -= 1) {
    const destino = Math.floor(Math.random() * (indice + 1));
    [copia[indice], copia[destino]] = [copia[destino], copia[indice]];
  }
  return copia;
}

function obtenerPalabrasCandidatasDueloVersus(tema, excluidas = []) {
  const banco = obtenerBancosPalabrasVersus()[tema] || [];
  if (!modoArcadeActivo || dueloAventuraActivo || contextoPalabrasCombate?.mode !== 'tower') return banco;
  const clavesExcluidas = new Set(excluidas.map(obtenerClavePalabraVersus));
  return ArcadeRules.wordPool({
    bank: banco,
    language: contextoPalabrasCombate.language,
    category: tema,
    floor: pisoCombateArcade,
    rival: personajeRivalVersus,
  }).filter(palabra => !clavesExcluidas.has(obtenerClavePalabraVersus(palabra)));
}

function agregarPalabraRecuperacionVersus(tipoJugador) {
  const esJugador = tipoJugador === "jugador";
  const tema = esJugador ? demoVersus.tematicaParaJugador : demoVersus.tematicaParaRival;
  const propiedad = esJugador ? "palabrasJugador" : "palabrasRival";
  const temaOpuesto = esJugador ? demoVersus.tematicaParaRival : demoVersus.tematicaParaJugador;
  const palabrasOpuestas = esJugador ? demoVersus.palabrasRival : demoVersus.palabrasJugador;
  const palabraExtra = motorDePalabras().elegirPalabraRecuperacion(
    obtenerPalabrasCandidatasDueloVersus(tema, temaOpuesto === tema ? palabrasOpuestas : []),
    demoVersus[propiedad],
  );
  if (palabraExtra) demoVersus[propiedad].push(palabraExtra);
  return palabraExtra;
}

function prepararDueloVersus({ comenzarRonda = true } = {}) {
  const notaTorre=document.getElementById('estadoValidacionCombateTorre');if(notaTorre)notaTorre.hidden=!modoArcadeActivo||!notaTorre.textContent;
  const modoPalabras = tutorialCombateVersus.activo ? "tutorial" : dueloAventuraActivo ? "adventure-duel" : modoArcadeActivo ? "tower" : "versus";
  if (contextoPalabrasCombate?.mode !== modoPalabras) iniciarContextoPalabras(modoPalabras);
  cancelarCinematicaFinalVersus();
  detenerRondaVersus({ conservarTemaCalamo: dueloAventuraActivo?.tipo === "calamo_desierto" });
  ocultarRevelacionesPalabrasVersus();
  limpiarAnimacionAtaqueVersus();
  configurarPersonajesCombateVersus();
  if (!modoArcadeActivo) {
    CombatUI.text(document.querySelector(".versus-jugador-uno .versus-etiqueta"), "JUGADOR 1");
    CombatUI.text(document.querySelector(".versus-jugador-dos .versus-etiqueta"), "JUGADOR 2");
  }
  const tematicasDisponibles = Object.keys(obtenerBancosPalabrasVersus());
  demoVersus.tematicaParaRival = tematicaVersus.value;
  demoVersus.tematicaParaJugador = tematicasDisponibles[
    Math.floor(Math.random() * tematicasDisponibles.length)
  ];
  demoVersus.palabrasJugador = mezclarPalabrasVersus(
    obtenerPalabrasCandidatasDueloVersus(
      demoVersus.tematicaParaJugador,
      demoVersus.tematicaParaJugador === demoVersus.tematicaParaRival ? palabrasSecretasVersus : [],
    ),
  ).slice(0, maximoPalabrasVersus);
  demoVersus.palabrasRival = palabrasSecretasVersus.map(limpiarPalabraParaVersus);
  demoVersus.indiceJugador = 0;
  demoVersus.indiceRival = 0;
  demoVersus.palabrasCompletadasJugador = 0;
  demoVersus.palabrasCompletadasRival = 0;
  demoVersus.ultimaPalabraFalladaJugador = "";
  demoVersus.ultimaPalabraFalladaRival = "";
  demoVersus.letrasJugador.clear();
  demoVersus.letrasRival.clear();
  demoVersus.teclasRobadasJugador.clear();
  demoVersus.teclasRobadasRival.clear();
  demoVersus.erroresJugador = 0;
  demoVersus.erroresRival = 0;
  demoVersus.cargaHabilidadJugador = 0;
  demoVersus.cargaHabilidadRival = 0;
  demoVersus.pistaLupaJugador = "";
  demoVersus.pistaLupaRival = "";
  demoVersus.efectoRival = "";
  demoVersus.efectoRivalHasta = 0;
  demoVersus.firmaEfectoHabilidad = "";
  demoVersus.vidasJugador = vidasInicialesVersus;
  demoVersus.vidasRival = vidasInicialesVersus;
  demoVersus.tiempoJugador = duracionPartidaVersus;
  demoVersus.tiempoRival = duracionPartidaVersus;
  demoVersus.finalizadoJugador = false;
  demoVersus.finalizadoRival = false;
  demoVersus.motivoFinalJugador = "";
  demoVersus.motivoFinalRival = "";
  demoVersus.partidaFinalizada = false;
  const arena = arenasVersus[Math.floor(Math.random() * arenasVersus.length)];
  fondoVersus.src = arena.src;
  CombatUI.attribute(fondoVersus, 'alt', arena.alt);
  resultadoRondaVersus.classList.add("oculto");
  avisoAvanceVersus.classList.add("oculto");
  actualizarVidasVersus();
  actualizarPanelHabilidadVersus(0);
  actualizarIntentosVersus(document.getElementById("intentosVersusUno"), 0, "Jugador 1");
  actualizarIntentosVersus(document.getElementById("intentosVersusDos"), 0, "El rival");
  bloquearTecladoDemoVersus();
  actualizarProgresosVersus();
  actualizarTiemposVersus();

  if (comenzarRonda) {
    reproducirSonidoVersus("versusFight", 0.76);
    comenzarRondaVersus();
  }
}

async function iniciarCombateArcade() {
  if (!modoArcadeActivo || rivalesTorreArcade.length === 0) return;
  if(preparandoTorre)return;
  preparandoTorre=true;btnCombatirArcade.disabled=true;
  const character=personajeJugadorVersus,floor=pisoActualArcade;
  try{
    torreEnCurso=false;detenerRelojTorre();
    try{await confirmarCuentaTorre();}
    catch{informarTorre('accountWaiting');return;}
    if(!modoArcadeActivo||character!==personajeJugadorVersus||floor!==pisoActualArcade)return;
    if(torreAutoritativa&&!modoPruebasActivo&&!globalThis.TowerOutfitPreview?.selection()&&CosmeticStore.read().accountId&&navigator.onLine){
      const result=await torreAutoritativa.prepare(character,floor+1,I18n.language,matchMedia('(prefers-reduced-motion: reduce)').matches);
      if(!modoArcadeActivo||character!==personajeJugadorVersus||floor!==pisoActualArcade)return;
      if(result.recoveryRequired){const a=result.attempt;if(confirm('Hay un combate guardado con '+(personajesVersus[a.character]?.nombre||a.character)+', piso '+a.floor+'. ¿Querés recuperar esa selección para continuarlo?')){personajeJugadorVersus=a.character;if(I18n.language!==a.language)await I18n.setPreference(a.language);rivalesTorreArcade=crearOrdenRivalesArcade();pisosDesbloqueadosArcade=leerProgresoArcade();pisoActualArcade=a.floor-1;renderizarTorreArcade();estadoArcade.textContent='Combate recuperado. Tocá Combatir para continuar; el reloj del servidor conserva sus reglas.';}return;}
      if(result.waiting){informarTorre(result.reason||'waiting');return;}
      progresoServidorTorre=torreAutoritativa.progress()||progresoServidorTorre;
      if(result.locked){pisosDesbloqueadosArcade=leerProgresoArcade();pisoActualArcade=Math.min(pisosDesbloqueadosArcade,9);renderizarTorreArcade();informarTorre('locked');return;}
      torreEnCurso=Boolean(result.attempt);informarTorre(result.practice?result.reason:'ready');
      ultimoEventoDueloAventura=0;efectoDueloAventura='';letrasPendientesDueloAventura.clear();
    }else informarTorre(motivoPracticaTorre());
  }finally{preparandoTorre=false;btnCombatirArcade.disabled=false;}
  iniciarContextoPalabras('tower');
  pisoCombateArcade = pisoActualArcade;
  personajeRivalVersus = rivalesTorreArcade[pisoCombateArcade];
  const tematicasDisponibles = Object.keys(obtenerBancosPalabrasVersus());
  // Each character deals one shuffled bag of every category across successive combats.
  // Saved progress, floor order and already prepared matches are independent from this queue.
  const temaRival = rotacionTematicasArcade.next(personajeJugadorVersus, tematicasDisponibles);
  tematicaVersus.value = temaRival;
  palabrasSecretasVersus = mezclarPalabrasVersus(obtenerPalabrasCandidatasDueloVersus(temaRival))
    .slice(0, maximoPalabrasVersus);
  prepararDueloVersus({ comenzarRonda: false });
  if(torreEnCurso)renderizarDueloAventuraAutoritativo(torreAutoritativa.view().detail);
  const arena = arenasVersus[pisoCombateArcade % arenasVersus.length];
  fondoVersus.src = arena.src;
  CombatUI.attribute(fondoVersus, 'alt', arena.alt);
  CombatUI.text(document.querySelector(".versus-jugador-uno .versus-etiqueta"), "VOS");
  CombatUI.text(document.querySelector(".versus-jugador-dos .versus-etiqueta"), `PISO ${pisoCombateArcade + 1}`);
  mostrarPantalla(pantallaVersus);
  requestAnimationFrame(iniciarEntradaDueloVersus);
}

btnCombatirArcade.addEventListener("click", iniciarCombateArcade);

function detenerRondaVersus({ conservarTemaCalamo = false } = {}) {
  globalThis.MatchLikes?.clear();
  detenerRelojTorre();
  const retryTorre=document.getElementById('btnReconectarTorre');if(retryTorre)retryTorre.hidden=true;
  demoVersus.recuperacionHieloTorre.reset();
  autoridadDueloAventura?.stop();
  limpiarQuemaduraTecladoVersus();
  if (!conservarTemaCalamo) detenerTemaCalamo();
  limpiarRelojKairosVersus();
  if (demoVersus.intervaloTiempo) clearInterval(demoVersus.intervaloTiempo);
  if (demoVersus.intervaloRival) clearInterval(demoVersus.intervaloRival);
  demoVersus.intervaloTiempo = null;
  demoVersus.intervaloRival = null;
  if (demoVersus.temporizadorAviso) clearTimeout(demoVersus.temporizadorAviso);
  demoVersus.temporizadorAviso = null;
  limpiarAnimacionHabilidadVersus();
  limpiarEfectoVisualHabilidadVersus();
  demoVersus.firmaEfectoHabilidad = "";
  btnHabilidadVersus.disabled = true;
  detenerSonidosVersus();
  limpiarEntradaDueloVersus();
  limpiarAnimacionAtaqueVersus();
}

function jugarLetraDemoVersus(letra, boton) {
  if (boton.disabled || demoVersus.finalizadoJugador || demoVersus.partidaFinalizada) return;

  const estadoJugador = document.getElementById("estadoProgresoUno");
  const intentosJugador = document.getElementById("intentosVersusUno");
  const palabraJugador = obtenerPalabraActualJugadorVersus();
  const descubiertasAntes = motorDePalabras().contarDescubiertas(
    palabraJugador,
    [...demoVersus.letrasJugador],
  );

  boton.disabled = true;
  const turno = motorDePalabras().evaluarLetra({
    palabra: palabraJugador,
    letras: [...demoVersus.letrasJugador],
    errores: demoVersus.erroresJugador,
    letra,
  });
  demoVersus.letrasJugador = new Set(turno.letras);
  demoVersus.erroresJugador = turno.errores;

  if (turno.resultado === "acierto" || turno.resultado === "completa") {
    const descubiertasDespues = motorDePalabras().contarDescubiertas(palabraJugador, turno.letras);
    demoVersus.cargaHabilidadJugador = VersusEngine.sumarCargaHabilidad(
      demoVersus.cargaHabilidadJugador,
      descubiertasDespues - descubiertasAntes,
    );
    if (demoVersus.pistaLupaJugador === letra) demoVersus.pistaLupaJugador = "";
    actualizarPanelHabilidadVersus(demoVersus.cargaHabilidadJugador, demoVersus.pistaLupaJugador);
  }

  if (turno.resultado === "acierto" || turno.resultado === "completa") {
    reproducirSonidoVersus("acertar", 0.5);
    mostrarEstadoProgresoVersus(estadoJugador, "¡Acierto!", "acierto");
  } else {
    reproducirSonidoVersus("error", 0.48);
    actualizarIntentosVersus(intentosJugador, demoVersus.erroresJugador, "Jugador 1");
    mostrarEstadoProgresoVersus(estadoJugador, "Fallaste", "error");
  }

  actualizarProgresosVersus();

  if (turno.palabraCompleta) {
    avanzarPalabraJugadorVersus(true);
    return;
  }

  if (turno.sinIntentos) {
    avanzarPalabraJugadorVersus(false);
  }
}

function jugarTurnoRivalVersus() {
  if (tutorialCombateVersus.activo) return;
  if (demoVersus.finalizadoRival || demoVersus.partidaFinalizada) return;

  const efectoActivo = Date.now() < demoVersus.efectoRivalHasta ? demoVersus.efectoRival : "";
  // These effects disable the human keyboard too; the local AI cannot bypass it.
  if (["roots", "black_hole", "key_bounce", "ice_screen", "key_theft"].includes(efectoActivo)
    || Date.now() < bloqueoRivalKairosHasta) return;
  activarHabilidadRivalLocalVersus();

  const alfabeto = filasTeclado.flat();
  const palabraRival = obtenerPalabraActualRivalVersus();
  const palabraRivalClave = obtenerClavePalabraVersus(palabraRival);
  const descubiertasAntes = motorDePalabras().contarDescubiertas(
    palabraRival,
    [...demoVersus.letrasRival],
  );
  const letrasPendientes = [...new Set(palabraRivalClave)]
    .filter((letra) => !demoVersus.letrasRival.has(letra))
    .filter((letra) => efectoActivo !== "key_theft" || !demoVersus.teclasRobadasRival.has(letra));
  const letrasIncorrectas = alfabeto.filter(
    (letra) => !palabraRivalClave.includes(letra)
      && !demoVersus.letrasRival.has(letra)
      && (efectoActivo !== "key_theft" || !demoVersus.teclasRobadasRival.has(letra)),
  );
  const probabilidadAcierto = efectoActivo === "roar" || efectoActivo === "shuffle"
    ? 0.25
    : obtenerProbabilidadAciertoRivalVersus();
  const acierta = Boolean(demoVersus.pistaLupaRival)
    || Math.random() < probabilidadAcierto
    || letrasIncorrectas.length === 0;
  const opciones = acierta ? letrasPendientes : letrasIncorrectas;
  const letra = demoVersus.pistaLupaRival
    || opciones[Math.floor(Math.random() * opciones.length)];
  if (!letra) return;
  reproducirPulsacionTeclaVersus("rival");
  demoVersus.pistaLupaRival = "";

  const turno = motorDePalabras().evaluarLetra({
    palabra: palabraRival,
    letras: [...demoVersus.letrasRival],
    errores: demoVersus.erroresRival,
    letra,
  });
  demoVersus.letrasRival = new Set(turno.letras);
  demoVersus.erroresRival = turno.errores;
  if (turno.resultado === "acierto" || turno.resultado === "completa") {
    const descubiertasDespues = motorDePalabras().contarDescubiertas(palabraRival, turno.letras);
    demoVersus.cargaHabilidadRival = VersusEngine.sumarCargaHabilidad(
      demoVersus.cargaHabilidadRival,
      descubiertasDespues - descubiertasAntes,
    );
    if (!turno.palabraCompleta) activarHabilidadRivalLocalVersus();
  }
  const estadoRival = document.getElementById("estadoProgresoDos");
  if (turno.resultado === "acierto" || turno.resultado === "completa") {
    mostrarEstadoProgresoVersus(estadoRival, "El rival acertó", "acierto");
  } else {
    actualizarIntentosVersus(
      document.getElementById("intentosVersusDos"),
      demoVersus.erroresRival,
      "El rival",
    );
    mostrarEstadoProgresoVersus(estadoRival, "El rival falló", "error");
  }

  actualizarProgresosVersus();

  if (turno.palabraCompleta) {
    avanzarPalabraRivalVersus(true);
  } else if (turno.sinIntentos) {
    avanzarPalabraRivalVersus(false);
  }
}

function obtenerPalabraActualJugadorVersus() {
  return demoVersus.palabrasJugador[demoVersus.indiceJugador] || "";
}

function obtenerPalabraActualRivalVersus() {
  return demoVersus.palabrasRival[demoVersus.indiceRival] || "";
}

function palabraCompletadaVersus(palabra, letras) {
  return motorDePalabras().palabraCompletada(palabra, [...letras]);
}

function contarLetrasDescubiertasVersus(palabra, letras) {
  return motorDePalabras().contarDescubiertas(palabra, [...letras]);
}

function actualizarProgresosVersus() {
  if (modoArcadeActivo&&torreEnCurso) return mostrarProgresoDueloAventura(torreAutoritativa.view()?.detail);
  if (autoridadDueloAventura?.active()) return mostrarProgresoDueloAventura(AdventureOnline.view().detail);
  const palabraJugador = document.getElementById("palabraVersusUno");
  const palabraRival = document.getElementById("palabraVersusDos");
  const objetivoJugador = obtenerPalabraActualJugadorVersus();
  const objetivoRival = obtenerPalabraActualRivalVersus();
  const progresoJugador = motorDePalabras().obtenerProgreso(
    objetivoJugador,
    [...demoVersus.letrasJugador],
  );
  const progresoRival = motorDePalabras().obtenerProgreso(
    objetivoRival,
    [...demoVersus.letrasRival],
    true,
  );

  const temaJugador = nombresTematicasVersus[demoVersus.tematicaParaJugador];
  const temaRival = nombresTematicasVersus[demoVersus.tematicaParaRival];

  CombatUI.text(tituloProgresoUno, demoVersus.finalizadoJugador
    ? "TU RECORRIDO TERMINÓ"
    : `TU DESAFÍO · ${temaJugador.toUpperCase()} ${VersusEngine.obtenerEtiquetaRonda(demoVersus.indiceJugador)}`);
  CombatUI.text(tituloProgresoDos, demoVersus.finalizadoRival
    ? "EL RIVAL TERMINÓ"
    : `RIVAL · ${temaRival.toUpperCase()} ${VersusEngine.obtenerEtiquetaRonda(demoVersus.indiceRival)}`);
  CombatUI.text(tituloVersus, `J1 ${demoVersus.palabrasCompletadasJugador}/${maximoPalabrasVersus} · J2 ${demoVersus.palabrasCompletadasRival}/${maximoPalabrasVersus}`);

  if (demoVersus.finalizadoJugador) {
    CombatUI.text(palabraJugador, demoVersus.motivoFinalJugador === "tiempo"
      ? "TIEMPO AGOTADO"
      : `✓ ${demoVersus.palabrasCompletadasJugador} PALABRAS`);
  } else {
    GameUI.text(palabraJugador, progresoJugador.join(" "));
  }
  GameUI.attribute(palabraJugador, "aria-label", GameUI.key("adventure.combat.progress", {
    progress: demoVersus.finalizadoJugador
      ? GameUI.key(demoVersus.motivoFinalJugador === "tiempo" ? "adventure.combat.timeoutCaps" : "adventure.combat.words", {count: demoVersus.palabrasCompletadasJugador})
      : progresoJugador.join(" ")
  }));

  if (demoVersus.finalizadoRival) {
    CombatUI.text(palabraRival, demoVersus.motivoFinalRival === "tiempo"
      ? "TIEMPO AGOTADO"
      : `✓ ${demoVersus.palabrasCompletadasRival} PALABRAS`);
  } else {
    GameUI.text(palabraRival, progresoRival.join(" "));
  }
  GameUI.attribute(palabraRival, "aria-label", demoVersus.finalizadoRival
    ? GameUI.key(demoVersus.motivoFinalRival === "tiempo" ? "adventure.combat.timeoutCaps" : "adventure.combat.words", {count: demoVersus.palabrasCompletadasRival})
    : GameUI.key("adventure.combat.rivalProgress", {count: contarLetrasDescubiertasVersus(objetivoRival, demoVersus.letrasRival), total: objetivoRival.length}));
  ajustarPalabraLargaVersus(palabraJugador, objetivoJugador.length);
  ajustarPalabraLargaVersus(palabraRival, objetivoRival.length);
}

function ajustarPalabraLargaVersus(elemento, cantidadLetras) {
  const panel = elemento.closest(".versus-palabra");
  panel.classList.toggle("palabra-larga", cantidadLetras > 10);
  panel.classList.toggle("palabra-muy-larga", cantidadLetras > 16);
}

function actualizarRelojesVersus() {
  const jugadorActivo = !demoVersus.finalizadoJugador;
  const rivalActivo = !demoVersus.finalizadoRival;
  if (jugadorActivo) {
    demoVersus.tiempoJugador = Math.max(0, demoVersus.tiempoJugador - 1);
  }
  if (rivalActivo) {
    demoVersus.tiempoRival = Math.max(0, demoVersus.tiempoRival - 1);
  }

  const resultadoTiempo = VersusEngine.resolverAgotamientoTiempo({
    tiempoJugador: demoVersus.tiempoJugador,
    tiempoRival: demoVersus.tiempoRival,
    jugadorActivo,
    rivalActivo,
  });
  if (resultadoTiempo === "ambos") {
    agotarTiemposSimultaneosVersus();
  } else if (resultadoTiempo === "rival") {
    agotarTiempoJugadorVersus();
  } else if (resultadoTiempo === "jugador") {
    agotarTiempoRivalVersus();
  }
  actualizarTiemposVersus();
}

function guardarDesbloqueoNimbus() {
  dragonDesbloqueado = true;
  guardarPersonajeDesbloqueado("dragon");
}

function actualizarTiemposVersus() {
  actualizarTiempoPersonalVersus(
    tiempoVersusUno,
    textoTiempoVersusUno,
    demoVersus.tiempoJugador,
    "Jugador 1",
    demoVersus.finalizadoJugador,
  );
  actualizarTiempoPersonalVersus(
    tiempoVersusDos,
    textoTiempoVersusDos,
    demoVersus.tiempoRival,
    "Jugador 2",
    demoVersus.finalizadoRival,
  );
}

function actualizarTiempoPersonalVersus(panel, texto, segundos, nombre, finalizado) {
  const minutos = Math.floor(segundos / 60);
  const resto = segundos % 60;
  CombatUI.text(texto, `${String(minutos).padStart(2, "0")}:${String(resto).padStart(2, "0")}`);
  CombatUI.attribute(panel, "aria-label", `Tiempo de ${nombre}: ${minutos} minutos y ${resto} segundos`);
  panel.classList.toggle("urgente", !finalizado && segundos <= 15);
}

function actualizarVidasVersus() {
  actualizarCorazonesVersus(vidasVersusUno, demoVersus.vidasJugador, "Jugador 1");
  actualizarCorazonesVersus(vidasVersusDos, demoVersus.vidasRival, "Jugador 2");
}

function actualizarCorazonesVersus(elemento, vidasActuales, nombre) {
  elemento.innerHTML = Array.from({ length: vidasInicialesVersus }, (_, indice) => (
    `<span class="${indice < vidasActuales ? "" : "perdido"}">♥</span>`
  )).join(" ");
  CombatUI.attribute(elemento, "aria-label", `${nombre}: ${vidasActuales} vidas`);
}

function mostrarAvisoAvanceVersus(mensaje, tipo = "", demora = 0) {
  if (demoVersus.temporizadorAviso) clearTimeout(demoVersus.temporizadorAviso);
  avisoAvanceVersus.classList.add("oculto");

  const mostrarAviso = () => {
    CombatUI.text(avisoAvanceVersus, mensaje);
    avisoAvanceVersus.className = `aviso-avance-versus${tipo ? ` ${tipo}` : ""}`;
    demoVersus.temporizadorAviso = setTimeout(() => {
      avisoAvanceVersus.classList.add("oculto");
      demoVersus.temporizadorAviso = null;
    }, 1800);
  };

  if (demora > 0) {
    demoVersus.temporizadorAviso = setTimeout(mostrarAviso, demora);
    return;
  }

  mostrarAviso();
}

function avanzarPalabraJugadorVersus(acertada) {
  limpiarQuemaduraTecladoVersus();
  const numeroPalabra = demoVersus.indiceJugador + 1;
  const palabraPerdida = obtenerPalabraActualJugadorVersus();
  demoVersus.indiceJugador += 1;
  demoVersus.letrasJugador.clear();
  demoVersus.erroresJugador = 0;

  if (acertada) {
    demoVersus.palabrasCompletadasJugador += 1;
    demoVersus.vidasRival -= 1;
    reproducirAtaqueJugadorVersus();
    mostrarAvisoAvanceVersus(
      `¡Palabra ${numeroPalabra} superada! Atacaste al rival.`,
      "acierto",
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 260 : 1550,
    );
  } else {
    demoVersus.ultimaPalabraFalladaJugador = palabraPerdida;
    mostrarRevelacionPalabraVersus(
      revelacionPalabraVersusUno,
      palabraPerdida,
      demoVersus.tematicaParaJugador,
      "temporizadorRevelacionJugador",
    );
    demoVersus.vidasJugador -= 1;
    if (demoVersus.vidasJugador > 0) agregarPalabraRecuperacionVersus("jugador");
    reproducirAtaqueRivalVersus();
    mostrarAvisoAvanceVersus(
      `Sin energía en la palabra ${numeroPalabra}. Perdés un corazón.`,
      "error",
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 260 : 1300,
    );
  }
  actualizarVidasVersus();

  if (demoVersus.vidasRival <= 0) {
    finalizarPartidaVersus("jugador", "¡Ataque final! El rival se quedó sin corazones.");
    return;
  }

  if (demoVersus.vidasJugador <= 0) {
    finalizarPartidaVersus(
      "rival",
      "Agotaste tu energía y te quedaste sin corazones.",
      palabraPerdida,
    );
    return;
  }

  if (demoVersus.palabrasCompletadasJugador >= maximoPalabrasVersus) {
    demoVersus.finalizadoJugador = true;
    demoVersus.motivoFinalJugador = "completo";
    bloquearTecladoDemoVersus();
    mostrarEstadoProgresoVersus(document.getElementById("estadoProgresoUno"), "Esperando al rival");
  } else {
    habilitarTecladoVersus();
    actualizarIntentosVersus(document.getElementById("intentosVersusUno"), 0, "Jugador 1");
    mostrarEstadoProgresoVersus(document.getElementById("estadoProgresoUno"), "Nueva palabra");
  }
  actualizarProgresosVersus();
  verificarFinNaturalVersus();
}

function avanzarPalabraRivalVersus(acertada) {
  const numeroPalabra = demoVersus.indiceRival + 1;
  const palabraPerdida = obtenerPalabraActualRivalVersus();
  const palabraActivaJugador = obtenerPalabraActualJugadorVersus();
  demoVersus.indiceRival += 1;
  demoVersus.letrasRival.clear();
  demoVersus.erroresRival = 0;

  if (acertada) {
    demoVersus.palabrasCompletadasRival += 1;
    demoVersus.vidasJugador -= 1;
    reproducirAtaqueRivalVersus();
    mostrarAvisoAvanceVersus(
      `El rival superó su palabra ${numeroPalabra} y te atacó.`,
      "error",
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 260 : 1300,
    );
  } else {
    demoVersus.ultimaPalabraFalladaRival = palabraPerdida;
    mostrarRevelacionPalabraVersus(
      revelacionPalabraVersusDos,
      palabraPerdida,
      demoVersus.tematicaParaRival,
      "temporizadorRevelacionRival",
    );
    demoVersus.vidasRival -= 1;
    if (demoVersus.vidasRival > 0) agregarPalabraRecuperacionVersus("rival");
    reproducirAtaqueJugadorVersus();
    mostrarAvisoAvanceVersus(
      `El rival agotó la energía de su palabra ${numeroPalabra} y perdió un corazón.`,
      "acierto",
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 260 : 1550,
    );
  }
  actualizarVidasVersus();

  if (demoVersus.vidasJugador <= 0) {
    finalizarPartidaVersus(
      "rival",
      "El rival completó su ataque y te dejó sin corazones.",
      palabraActivaJugador,
    );
    return;
  }

  if (demoVersus.vidasRival <= 0) {
    finalizarPartidaVersus(
      "jugador",
      "El rival agotó su energía y se quedó sin corazones.",
      palabraPerdida,
    );
    return;
  }

  if (demoVersus.palabrasCompletadasRival >= maximoPalabrasVersus) {
    demoVersus.finalizadoRival = true;
    demoVersus.motivoFinalRival = "completo";
    mostrarEstadoProgresoVersus(document.getElementById("estadoProgresoDos"), "Esperando resultado");
  } else {
    actualizarIntentosVersus(document.getElementById("intentosVersusDos"), 0, "El rival");
    mostrarEstadoProgresoVersus(document.getElementById("estadoProgresoDos"), "Nueva palabra");
  }
  actualizarProgresosVersus();
  verificarFinNaturalVersus();
}

function agotarTiempoJugadorVersus() {
  if (demoVersus.finalizadoJugador) return;
  demoVersus.finalizadoJugador = true;
  demoVersus.motivoFinalJugador = "tiempo";
  bloquearTecladoDemoVersus();
  mostrarEstadoProgresoVersus(document.getElementById("estadoProgresoUno"), "Tiempo agotado", "agotado");
  mostrarAvisoAvanceVersus("Se agotó tu tiempo. Perdiste el duelo.", "error");
  actualizarProgresosVersus();
  finalizarPartidaVersus(
    "rival",
    "Se agotó tu tiempo antes que el del rival.",
    obtenerPalabraActualJugadorVersus(),
  );
}

function agotarTiempoRivalVersus() {
  if (demoVersus.finalizadoRival) return;
  demoVersus.finalizadoRival = true;
  demoVersus.motivoFinalRival = "tiempo";
  mostrarEstadoProgresoVersus(document.getElementById("estadoProgresoDos"), "Tiempo agotado", "agotado");
  mostrarAvisoAvanceVersus("El rival agotó su tiempo. ¡Ganaste el duelo!", "acierto");
  actualizarProgresosVersus();
  finalizarPartidaVersus(
    "jugador",
    "El rival agotó su tiempo antes que vos.",
  );
}

function agotarTiemposSimultaneosVersus() {
  if (demoVersus.partidaFinalizada) return;
  demoVersus.finalizadoJugador = true;
  demoVersus.finalizadoRival = true;
  demoVersus.motivoFinalJugador = "tiempo";
  demoVersus.motivoFinalRival = "tiempo";
  bloquearTecladoDemoVersus();
  mostrarEstadoProgresoVersus(document.getElementById("estadoProgresoUno"), "Tiempo agotado", "agotado");
  mostrarEstadoProgresoVersus(document.getElementById("estadoProgresoDos"), "Tiempo agotado", "agotado");
  mostrarAvisoAvanceVersus("Ambos tiempos se agotaron a la vez.");
  actualizarProgresosVersus();
  verificarFinNaturalVersus();
}

function verificarFinNaturalVersus() {
  if (!demoVersus.finalizadoJugador || !demoVersus.finalizadoRival) return;
  const diferencia = demoVersus.vidasJugador - demoVersus.vidasRival;
  const ganador = diferencia > 0 ? "jugador" : diferencia < 0 ? "rival" : "empate";
  const palabraActivaJugador = ganador === "rival" && demoVersus.motivoFinalJugador !== "completo"
    ? obtenerPalabraActualJugadorVersus()
    : "";
  finalizarPartidaVersus(
    ganador,
    `Resultado final: ${demoVersus.vidasJugador} a ${demoVersus.vidasRival} corazones.`,
    palabraActivaJugador,
  );
}

function finalizarPartidaVersus(ganador, detalle, palabraPerdida = "") {
  if(modoArcadeActivo&&torreEnCurso){
    const estado=torreAutoritativa.view()?.detail;if(!estado?.finished)return;
    ganador=estado.winner==='player'?'jugador':estado.winner==='npc'?'rival':'empate';
  }
  if (autoridadDueloAventura?.active()) {
    const estado = AdventureOnline.view().detail;
    if (!estado.finished) return;
    ganador = estado.winner === 'player' ? 'jugador' : estado.winner === 'npc' ? 'rival' : 'empate';
  }
  if (demoVersus.partidaFinalizada) return;
  actualizarProgresosVersus();
  demoVersus.partidaFinalizada = true;
  detenerRondaVersus({ conservarTemaCalamo: dueloAventuraActivo?.tipo === "calamo_desierto" && ganador === "jugador" });
  bloquearTecladoDemoVersus();

  const palabraFinal = ganador === "rival" ? palabraPerdida : "";
  reproducirCierrePartidaVersus(ganador, detalle, palabraFinal);
}

function obtenerReproductorFinalVersus(personajeGanador, personajeVictima) {
  const play=obtenerReproductorFinalSinVistaVersus(personajeGanador,personajeVictima);
  return async()=>{
    // Every final uses the same bounded optional artwork preparation.
    let timeout;
    try{
      await Promise.race([
        (async()=>{
          await globalThis.TowerOutfitPreview?.prepareFinal(personajeGanador,personajeVictima,personajeJugadorVersus);
          const earnedPaths=[];
          for(const [character,victim] of [[personajeGanador,false],[personajeVictima,true]]){
            const item=globalThis.TowerRewards?.find(trajeFinalVersus(character,victim));if(!item)continue;
            const poses=!victim?(item.finals||['final']):personajeGanador==='guardiana'?['base','impacto','planta']:personajeGanador==='azrak'?['base','impacto','mano']:personajeGanador==='kalamo'?['base','impacto','vidrio']:personajeGanador==='kairos'?['base','envejecido','anciano']:['base','impacto','impacto-tronco'];
            earnedPaths.push(...poses.map(p=>item.assets[p]).filter(Boolean));
          }
          if(earnedPaths.length)await GameResources.ensure(earnedPaths);
          // Decode both poses before the clock starts, including ordinary outfits.
          // Loading the reaction only at impact could leave a standing victim visible.
          const base=imagenTrajeFinalVersus(personajeVictima,'base',personajesVersus[personajeVictima].base);
          const frontal=personajeGanador==='explorador'&&usaImpactoFrontalGuardianaVersus(personajeVictima);
          const impacto=imagenTrajeFinalVersus(personajeVictima,frontal?'impacto-tronco':'impacto',frontal?srcGuardianaImpactoTroncoVersus:posesReaccionVictimaVersus[personajeVictima]);
          try{
            await GameResources.ensure([base,impacto]);
            await Promise.all([base,impacto].map(src=>{const image=new Image();image.src=src;return image.decode();}));
          }catch{ /* Missing optional artwork offline must not prevent the result. */ }
          if(personajeGanador==='hombre_lobo'){
            prepararTrajesFinalVersus('hombre_lobo');
            const images=[...cinematicaFinalVersus.querySelectorAll('.cinematica-lobo-regreso')];
            // Hidden lazy images cannot start loading before the cinematic is shown.
            // Start them now, and keep unavailable artwork from blocking the result.
            for(const img of images)img.loading='eager';
            await globalThis.GameResources?.ensure(images.map(img=>img.getAttribute('src')));
            await Promise.all(images.map(img=>img.decode()));
          }
        })(),
        new Promise(resolve=>{timeout=setTimeout(resolve,4000);}),
      ]);
    }catch{ /* Artwork failure must not prevent the cinematic or result. */ }
    finally{clearTimeout(timeout);}
    return play();
  };
}
function obtenerReproductorFinalSinVistaVersus(personajeGanador, personajeVictima) {
  const finalElegido = personajesVersus[personajeGanador]?.final;
  if (finalElegido === "prision-esmeralda") {
    return () => reproducirPrisionEsmeraldaVersus(personajeVictima);
  }
  if (finalElegido === "eclipse-violeta") {
    return () => reproducirEclipseVioletaVersus(personajeVictima);
  }
  if (finalElegido === "llamado-matriarca") {
    return () => reproducirLlamadoMatriarcaVersus(personajeVictima);
  }
  if (finalElegido === "caceria-luna-llena") {
    return () => reproducirCaceriaLunaLlenaVersus(personajeVictima);
  }
  if (finalElegido === "legion-umbria") {
    return () => reproducirLegionUmbriaVersus(personajeVictima);
  }
  if (finalElegido === "juicio-amanecer") {
    return () => reproducirJuicioAmanecerVersus(personajeVictima);
  }
  if (finalElegido === "cero-absoluto") {
    return () => reproducirCeroAbsolutoVersus(personajeVictima);
  }
  if (finalElegido === "eclipse-infernal") {
    return () => reproducirEclipseInfernalVersus(personajeVictima);
  }
  if (finalElegido === "libro-palabras-perdidas") {
    return () => reproducirLibroPalabrasPerdidasVersus(personajeVictima);
  }
  if (finalElegido === "siglos-en-un-segundo") {
    return () => reproducirSiglosEnUnSegundoVersus(personajeVictima);
  }
  return () => reproducirTrampaSelvaticaVersus(personajeVictima);
}

let objetivoRelampagoFinal = null;
let temporizadorTruenoFinal = null;
function posicionarRelampagoFinalVersus() {
  if (!objetivoRelampagoFinal) return;
  const marco = anuncioFinVersus.getBoundingClientRect();
  const personaje = objetivoRelampagoFinal.getBoundingClientRect();
  if (!marco.width || !marco.height) return;
  const x = Math.max(24, Math.min(marco.width-24, personaje.left+personaje.width*.5-marco.left));
  const y = Math.max(80, Math.min(marco.height-24, personaje.top+personaje.height*.46-marco.top));
  const svg = document.getElementById('relampagoFinalVersus');
  svg.setAttribute('viewBox', `0 0 ${marco.width} ${marco.height}`);
  const ancho = Math.min(65, marco.width*.075);
  const rayo = `M ${x-ancho*.4} -12 L ${x+ancho*.25} ${y*.23} L ${x-ancho*.65} ${y*.4} L ${x+ancho*.45} ${y*.38} L ${x-ancho*.3} ${y*.7} L ${x+ancho*.2} ${y*.67} L ${x} ${y}`;
  svg.querySelector('.relampago-aura').setAttribute('d', rayo);
  svg.querySelector('.relampago-nucleo').setAttribute('d', rayo);
  svg.querySelector('.relampago-ramas').setAttribute('d', `M ${x+ancho*.25} ${y*.23} l ${ancho} ${y*.05} l ${-ancho*.15} ${y*.13} M ${x-ancho*.3} ${y*.7} l ${-ancho} ${-y*.06} l ${-ancho*.4} ${y*.1}`);
  anuncioFinVersus.style.setProperty('--rayo-x', `${x/marco.width*100}%`);
  anuncioFinVersus.style.setProperty('--rayo-y', `${y/marco.height*100}%`);
}
function ocultarAnuncioFinVersus() {
  clearTimeout(temporizadorTruenoFinal);
  temporizadorTruenoFinal = null;
  objetivoRelampagoFinal?.classList.remove('impacto-relampago-final');
  objetivoRelampagoFinal = null;
  window.removeEventListener('resize', posicionarRelampagoFinalVersus);
  if (demoVersus.temporizadorAnuncioFin) {
    clearTimeout(demoVersus.temporizadorAnuncioFin);
    demoVersus.temporizadorAnuncioFin = null;
  }
  demoVersus.resolverAnuncioFin = null;
  anuncioFinVersus.classList.remove("activo", "aviso-cinematica");
  anuncioFinVersus.removeAttribute("aria-hidden");
  anuncioFinVersus.classList.add("oculto");
  palabraFinalVersus.hidden = true;
  palabraFinalVersus.textContent = "";
}

function mostrarAnuncioFinVersus(palabraPerdida = "", anticipacion = false, ganador = "jugador") {
  ocultarAnuncioFinVersus();
  if (anticipacion) {
    anuncioFinVersus.classList.add("aviso-cinematica");
    anuncioFinVersus.setAttribute("aria-hidden", "true");
    objetivoRelampagoFinal = ganador === 'jugador' ? personajeVersusDos : personajeVersusUno;
  }
  if (palabraPerdida) {
    CombatUI.text(palabraFinalVersus, `LA PALABRA ERA: ${palabraPerdida}`);
    palabraFinalVersus.hidden = false;
  }
  anuncioFinVersus.classList.remove("oculto");
  if (anticipacion) {
    posicionarRelampagoFinalVersus();
    window.addEventListener('resize', posicionarRelampagoFinalVersus);
    temporizadorTruenoFinal = setTimeout(() => {
      temporizadorTruenoFinal = null;
      objetivoRelampagoFinal?.classList.add('impacto-relampago-final');
      reproducirSonidoVersus('avisoCinematica', .85);
    }, 180);
  }
  void anuncioFinVersus.offsetWidth;
  anuncioFinVersus.classList.add("activo");

  const movimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return new Promise((resolve) => {
    demoVersus.resolverAnuncioFin = resolve;
    demoVersus.temporizadorAnuncioFin = setTimeout(() => {
      const resolver = demoVersus.resolverAnuncioFin;
      ocultarAnuncioFinVersus();
      resolver?.();
    }, anticipacion ? 1300 : movimientoReducido ? 1200 : 2800);
  });
}

async function reproducirCierrePartidaVersus(ganador, detalle, palabraPerdida = "", likeResult = null) {
  if (tutorialCombateVersus.activo) {
    await mostrarVictoriaTutorialVersus();
    return;
  }
  if (dueloAventuraActivo) {
    await mostrarAnuncioFinVersus("", ganador !== "empate", ganador);
    if (ganador === "jugador" && ["shadow_primero", "shadow_final", "azrak_final"].includes(dueloAventuraActivo?.tipo)) {
      dueloAventuraActivo.resultado = ganador;
      await completarDueloAventura();
      return;
    }
    mostrarResultadoPartidaVersus(ganador, detalle);
    return;
  }

  if (ganador === "empate") {
    mostrarResultadoPartidaVersus(ganador, detalle, likeResult);
    return;
  }

  await mostrarAnuncioFinVersus("", true, ganador);

  const personajeGanador = ganador === "jugador"
    ? personajeJugadorVersus
    : personajeRivalVersus;
  const personajeVictima = ganador === "jugador"
    ? personajeRivalVersus
    : personajeJugadorVersus;
  ladoGanadorCinematicaVersus = ganador;
  const reproducirFinal = obtenerReproductorFinalVersus(
    personajeGanador,
    personajeVictima,
  );
  await reproducirFinal();
  await mostrarAnuncioFinVersus(palabraPerdida);
  mostrarResultadoPartidaVersus(ganador, detalle, likeResult);
}

let animacionResultadoRango = 0;
async function mostrarPremioVersus(matchId) {
  return MultiplayerXPFeedback.show(matchId,document.getElementById('resultadoMonedasVersus'),
    ()=>partidaOnlineVersus?.matchId===matchId&&!resultadoRondaVersus.classList.contains('oculto'));
}
async function mostrarResultadoRango(matchId) {
  const version = ++animacionResultadoRango;
  const nodo = document.getElementById('resultadoRangoVersus');
  nodo.hidden = false;
  CombatUI.text(nodo, 'Cargando puntos…');
  try {
    const estado = await adaptadorSalasVersus.obtenerRango(matchId);
    if (partidaOnlineVersus?.matchId !== matchId || version !== animacionResultadoRango) return;
    const cambio = estado.result;
    const puntosFinales = VersusRanks.points(estado.points);
    const marcosNuevos=globalThis.PlayerAvatar?.desbloquear(null,puntosFinales)||[];
    const puntosIniciales = cambio ? VersusRanks.points(cambio.before ?? puntosFinales-cambio.delta) : puntosFinales;
    const anterior = VersusRanks.division(puntosIniciales);
    const siguiente = VersusRanks.division(puntosFinales);
    const texto = document.createElement('p');
    CombatUI.text(texto, cambio ? (cambio.delta > 0 ? '+' : '') + cambio.delta + ' puntos' : 'Clásico · Tus puntos no cambian');
    const ascenso = cambio && puntosFinales>puntosIniciales && anterior.name!==siguiente.name;
    const contador = document.createElement('p');contador.className='puntos-animados';
    const medalla = document.createElement('div');
    nodo.classList.remove('ascenso-rango');
    nodo.replaceChildren(texto, contador, medalla);
    if(marcosNuevos.length){const regalo=document.createElement("p");GameUI.text(regalo,GameUI.key("profile.rewards.gift",{frames:marcosNuevos.map(id=>PlayerAvatar.nombreMarco(id)).join(", ")}));nodo.append(regalo);}
    let ultimo = -1;
    const inicio = performance.now();
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const render = (ahora) => {
      if (version!==animacionResultadoRango || partidaOnlineVersus?.matchId!==matchId || nodo.hidden) return;
      const progreso = reducido || puntosIniciales===puntosFinales ? 1 : Math.min(1,(ahora-inicio)/1200);
      const interpolado = puntosIniciales+(puntosFinales-puntosIniciales)*progreso;
      const puntos = progreso===1 ? puntosFinales : puntosFinales>puntosIniciales ? Math.floor(interpolado) : Math.ceil(interpolado);
      if (puntos!==ultimo) {
        GameUI.text(contador, GameUI.key('adventure.combat.rankTotal', {points:puntos}));
        medalla.replaceChildren(GameUI.rankBadge(puntos,true));
        if (ultimo!==-1 && !reducido) reproducirPulsacionTeclaVersus(puntosFinales>puntosIniciales?'jugador':'rival');
        ultimo=puntos;
      }
      const barra = medalla.querySelector('progress');
      if (barra) barra.value = Math.max(0, interpolado-VersusRanks.division(puntos).min);
      if(progreso<1) requestAnimationFrame(render);
      else if(ascenso){GameUI.text(texto,GameUI.key('adventure.combat.rankUp',{detail:CombatUI.value((cambio.delta>0?'+':'')+cambio.delta+' puntos'),rank:GameUI.key('profile.rankDivision',{rank:GameUI.key('profile.ranks.'+siguiente.rank.key+'.name'),division:siguiente.number?' '+siguiente.number:''})}));nodo.classList.add('ascenso-rango');}
    };
    render(inicio);
  } catch (_) { if (partidaOnlineVersus?.matchId === matchId) CombatUI.text(nodo, 'Podés consultar tus puntos en tu perfil cuando vuelva la conexión.'); }
}
function mostrarResultadoPartidaVersus(ganador, detalle, likeResult = null) {
  globalThis.MultiplayerResults?.clear();
  globalThis.MatchLikes?.clear();
  globalThis.MultiplayerXPFeedback?.clear();
  document.getElementById('resultadoMonedasVersus').hidden = true;
  ++animacionResultadoRango;
  document.getElementById('resultadoRangoVersus').hidden = true;

  reproducirSonidoVersus(ganador === "jugador" ? "victoria" : "derrota", 0.72);

  if (dueloAventuraActivo) {
    const rival = personajesVersus[dueloAventuraActivo.rival];
    dueloAventuraActivo.resultado = ganador;
    CombatUI.text(iconoResultadoVersus, ganador === "jugador" ? "🏆" : "🌲");
    CombatUI.text(etiquetaResultadoVersus, dueloAventuraActivo.etiqueta);
    CombatUI.text(tituloResultadoVersus, ganador === "jugador"
      ? `¡Superaste a ${rival.nombre}!`
      : ganador === "empate"
        ? "La prueba terminó empatada"
        : `${rival.nombre} ganó la prueba`);
    CombatUI.text(detalleResultadoVersus, ganador === "jugador"
      ? "Demostraste tu valor. La historia continuará desde este encuentro."
      : `${detalle} Podés volver a intentarlo sin repetir los desafíos anteriores.`);
    btnRevanchaVersus.classList.remove("oculto");
    btnRevanchaVersus.disabled = false;
    CombatUI.text(btnRevanchaVersus, ganador === "jugador"
      ? "Continuar aventura"
      : "Reintentar prueba");
    CombatUI.text(btnMenuResultadoVersus, "Volver al menú");
    resultadoRondaVersus.classList.remove("oculto");
    return;
  }

  if (modoArcadeActivo) {
    const total = rivalesTorreArcade.length;
    const rival = personajesVersus[rivalesTorreArcade[pisoCombateArcade]];
    ultimoResultadoArcade = ganador;
    CombatUI.text(iconoResultadoVersus, ganador === "jugador" ? "🏆" : "🏰");
    CombatUI.text(etiquetaResultadoVersus, `PISO ${pisoCombateArcade + 1} DE ${total}`);
    if (ganador === "jugador") {
      if(torreUsaProgresoServidor()&&!torreEnCurso){
        CombatUI.text(tituloResultadoVersus,mensajeTorre('practiceOnly'));CombatUI.text(detalleResultadoVersus,mensajeTorre('practiceOnly'));
        pisoActualArcade=Math.min(leerProgresoArcade(),total-1);btnRevanchaVersus.classList.remove('oculto');btnRevanchaVersus.disabled=false;
        CombatUI.text(btnRevanchaVersus,'Volver a la torre');CombatUI.text(btnMenuResultadoVersus,'Abandonar torre');resultadoRondaVersus.classList.remove('oculto');return;
      }
      const repeticion = pisoCombateArcade < pisosDesbloqueadosArcade;
      guardarProgresoArcade(pisoCombateArcade + 1);
      const completoLaTorre = pisoCombateArcade >= total - 1;
      pisoActualArcade = completoLaTorre ? total - 1 : pisoCombateArcade + 1;
      CombatUI.text(tituloResultadoVersus, completoLaTorre
        ? "¡Campeón de la torre!"
        : `¡Superaste a ${rival.nombre}!`);
      CombatUI.text(detalleResultadoVersus, completoLaTorre
        ? "Venciste a todos los rivales del modo Arcade. La cima es tuya."
        : `${detalle} El siguiente piso ya está desbloqueado.`);
      CombatUI.text(btnRevanchaVersus, completoLaTorre ? "Ver torre completada" : "Continuar la torre");
      if (repeticion) {
        pisoActualArcade = Math.min(pisosDesbloqueadosArcade, total - 1);
        CombatUI.text(tituloResultadoVersus, `¡Volviste a vencer a ${rival.nombre}!`);
        CombatUI.text(detalleResultadoVersus, "Tu avance en la torre se conserva. Podés continuar desde donde llegaste o elegir otro rival.");
        CombatUI.text(btnRevanchaVersus, "Volver a la torre");
      }
      if(!torreEnCurso)CombatUI.text(detalleResultadoVersus,mensajeTorre('practiceOnly'));
    } else {
      pisoActualArcade = pisoCombateArcade;
      CombatUI.text(tituloResultadoVersus, ganador === "empate"
        ? "El piso terminó empatado"
        : `${rival.nombre} defendió la torre`);
      CombatUI.text(detalleResultadoVersus, `${detalle} Podés volver a intentar este piso.`);
      CombatUI.text(btnRevanchaVersus, "Reintentar piso");
    }
    btnRevanchaVersus.classList.remove("oculto");
    btnRevanchaVersus.disabled = false;
    CombatUI.text(btnMenuResultadoVersus, "Abandonar torre");
    resultadoRondaVersus.classList.remove("oculto");
    return;
  }

  CombatUI.text(iconoResultadoVersus, ganador === "jugador" ? "🏆" : ganador === "rival" ? "🛡️" : "⚔️");
  CombatUI.text(etiquetaResultadoVersus, ganador === "empate" ? "DUELO EMPATADO" : "DUELO FINALIZADO");
  const esOnline = adaptadorSalasVersus.proveedor === "supabase";
  CombatUI.text(tituloResultadoVersus, ganador === "jugador"
    ? (esOnline ? "¡Ganaste el duelo!" : "¡Victoria del Jugador 1!")
    : ganador === "rival"
      ? (esOnline ? "Victoria de tu rival" : "Victoria del Jugador 2")
      : "¡Duelo empatado!");
  CombatUI.text(detalleResultadoVersus, detalle);
  btnRevanchaVersus.classList.remove("oculto");
  btnRevanchaVersus.disabled = false;
  CombatUI.text(btnRevanchaVersus, esOnline ? "Pedir revancha" : "Jugar de nuevo");
  CombatUI.text(btnMenuResultadoVersus, "Volver al menú");
  resultadoRondaVersus.classList.remove("oculto");
  if (esOnline) {
    actualizarEstadoRevanchaVersus(adaptadorSalasVersus.obtenerSala());
    if (partidaOnlineVersus?.matchId) {
      void mostrarResultadoRango(partidaOnlineVersus.matchId);
      void mostrarPremioVersus(partidaOnlineVersus.matchId);
    }
    // Keep only like presentation context across room cleanup, including the final cinematic.
    const receipt = likeResult || {matchId: partidaOnlineVersus?.matchId, adapter: adaptadorSalasVersus, user: adaptadorSalasVersus.obtenerUsuarioId?.()};
    if (receipt.matchId && receipt.adapter === adaptadorSalasVersus && receipt.user === adaptadorSalasVersus.obtenerUsuarioId?.()
      && (!partidaOnlineVersus || partidaOnlineVersus.matchId === receipt.matchId)) {
      const matchId = receipt.matchId, adapter = receipt.adapter;
      resultadoRondaVersus.dataset.likeMatchId = matchId;
      void globalThis.MultiplayerResults?.show(matchId,adapter,()=>
        adaptadorSalasVersus===adapter && resultadoRondaVersus.dataset.likeMatchId===matchId &&
        pantallaVersus.classList.contains('activa') && !resultadoRondaVersus.classList.contains('oculto'));
      void globalThis.MatchLikes?.show(matchId, adapter, () =>
        adaptadorSalasVersus === adapter && resultadoRondaVersus.dataset.likeMatchId === matchId &&
        pantallaVersus.classList.contains('activa') && !resultadoRondaVersus.classList.contains('oculto'));
    }
  }
}

function crearParticulasEclipseVersus() {
  particulasEclipseVersus.replaceChildren();
  for (let indice = 0; indice < 28; indice += 1) {
    const particula = document.createElement("i");
    particula.style.setProperty("--angulo", `${(360 / 28) * indice}deg`);
    particula.style.setProperty("--distancia", `${70 + (indice % 7) * 14}px`);
    particula.style.setProperty("--demora", `${(indice % 5) * 35}ms`);
    particulasEclipseVersus.appendChild(particula);
  }
}

const srcGuardianaImpactoTroncoVersus = 'assets/images/personajes/versus/guardiana-impacto-tronco-frontal-v1.png';
let secuenciaReaccionFinalVersus = 0;
function usaImpactoFrontalGuardianaVersus(personaje) {
  return personaje === 'guardiana' && (!trajeFinalVersus(personaje)||Boolean(globalThis.TowerRewards?.find(trajeFinalVersus(personaje))));
}
const posesReaccionVictimaVersus = {
  explorador: "assets/images/personajes/versus/explorador-atrapado-eclipse.png",
  mago: "assets/images/personajes/versus/mago-impacto-v2.webp",
  guardiana: "assets/images/personajes/versus/guardiana-susto-impacto.png",
  dragon: "assets/images/personajes/versus/dragon-susto-impacto.png",
  hombre_lobo: srcHombreLoboImpactoVersus,
  t_shadow: srcShadowImpactoVersus,
  guardian_alba: srcGuardianAlbaImpactoVersus,
  dragon_hielo: srcDragonHieloImpactoVersus,
  azrak: srcAzrakImpactoVersus,
  kalamo: srcKalamoImpactoVersus,
  kairos: srcKairosImpactoVersus,
};

const pantallasRotasKalamoVersus = {
  explorador: "assets/images/personajes/versus/explorador-pantalla-rota-kalamo-v1.png",
  mago: "assets/images/personajes/versus/mago-pantalla-rota-kalamo-v1.png",
  guardiana: "assets/images/personajes/versus/guardiana-pantalla-rota-kalamo-v1.png",
  dragon: "assets/images/personajes/versus/dragon-pantalla-rota-kalamo-v1.png",
  hombre_lobo: "assets/images/personajes/versus/hombre-lobo-pantalla-rota-kalamo-v1.png",
  t_shadow: "assets/images/personajes/versus/t-shadow-cara-vidrio-kalamo-v2.png",
  guardian_alba: "assets/images/personajes/versus/guardian-alba-cara-vidrio-kalamo-v2.png",
  dragon_hielo: "assets/images/personajes/versus/dragon-hielo-pantalla-rota-kalamo-v1.png",
  azrak: "assets/images/personajes/versus/azrak-pantalla-rota-kalamo-v1.png",
  kalamo: "assets/images/personajes/versus/kalamo-pantalla-rota-kalamo-v1.png",
  kairos: "assets/images/personajes/versus/kairos-cara-vidrio-kalamo-v2.png",
};

function configurarVictimaFinalVersus(elemento, personaje) {
  const clave = personaje in personajesVersus ? personaje : "mago";
  const victima = personajesVersus[clave];
  elemento.src = imagenTrajeFinalVersus(clave,'base',victima.base);
  elemento.alt = `${victima.nombre}, objetivo de la técnica final`;
  elemento.classList.remove("reaccion-final-activa");
  elemento.classList.toggle('victima-tronco-frontal', elemento === victimaTrampaVersus && usaImpactoFrontalGuardianaVersus(clave));
  elemento.classList.remove(
    "victima-final-explorador",
    "victima-final-mago",
    "victima-final-guardiana",
    "victima-final-dragon",
    "victima-final-hombre_lobo",
    "victima-final-t_shadow",
    "victima-final-guardian_alba",
    "victima-final-dragon_hielo",
    "victima-final-azrak",
    "victima-final-kalamo",
    "victima-final-kairos",
  );
  elemento.classList.add(`victima-final-${clave}`);
  elemento.classList.toggle('victima-trampa-union', elemento === victimaTrampaVersus && trajeFinalVersus(clave) === 'aren-union');
  return clave;
}

function programarReaccionVictimaFinalVersus(elemento, personaje, demora) {
  const clave = configurarVictimaFinalVersus(elemento, personaje);
  const frontal = elemento === victimaTrampaVersus && usaImpactoFrontalGuardianaVersus(clave);
  const fuente = frontal ? imagenTrajeFinalVersus(clave,'impacto-tronco',srcGuardianaImpactoTroncoVersus) : imagenTrajeFinalVersus(clave,'impacto',posesReaccionVictimaVersus[clave]);
  const secuencia = secuenciaReaccionFinalVersus;
  const precarga = new Image();
  if (precarga) precarga.src = fuente;
  const lista = precarga ? precarga.decode().then(() => true, () => false) : null;
  demoVersus.temporizadorReaccionCinematica = setTimeout(async () => {
    if (lista && !await lista) return;
    if (secuencia !== secuenciaReaccionFinalVersus) return;
    elemento.src = fuente;
    elemento.classList.add("reaccion-final-activa");
    demoVersus.temporizadorReaccionCinematica = null;
  }, demora);
}

function prepararParticulasRemolinoZafir() {
  if (cinematicaFinalVersus.querySelector('.remolino-particulas-magicas')) return;
  const layer = document.createElement('div');
  layer.className = 'cinematica-remolino-arcano remolino-particulas-magicas';
  layer.setAttribute('aria-hidden', 'true');
  // El mismo lienzo y encuadre que la ilustración: las órbitas siguen al tornado.
  const particles = Array.from({ length: 8 }, (_, ring) => {
    const y = 290 + ring * 140, radius = 400 - ring * 37;
    return `<g transform="translate(512 ${y})">${Array.from({ length: 8 }, (_, n) => {
      const size = 5 + n % 3 * 2;
      return `<g class="zafir-mota-orbita" style="--radio-x:${radius}px;--radio-y:${35+ring*2}px;--fase:${-n*.21-ring*.13}s;--periodo:${1.5+ring*.07}s"><path class="zafir-mota" d="M0 ${-size*2} L${size} 0 0 ${size*2} ${-size} 0Z"/><path class="zafir-estela" d="M-8 0 L-${20+n*3} 2"/></g>`;
    }).join('')}</g>`;
  }).join('');
  layer.innerHTML = `<svg viewBox="0 0 1024 1536" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">${particles}</svg>`;
  cinematicaFinalVersus.append(layer);
}

function reproducirEclipseVioletaVersus(victima = personajeRivalVersus) {
  cancelarCinematicaFinalVersus();
  prepararTrajesFinalVersus('mago');
  prepararParticulasRemolinoZafir();
  crearParticulasEclipseVersus();
  programarReaccionVictimaFinalVersus(victimaEclipseVersus, victima, 2150);
  fondoCinematicaVersus.src = fondoVersus.src;
  etiquetaCinematicaVersus.textContent = "GOLPE LEGENDARIO";
  tituloCinematicaVersus.textContent = trajeFinalVersus('mago',false)==='zafir-celestial'?'ECLIPSE CELESTIAL':'ECLIPSE VIOLETA';
  cinematicaFinalVersus.classList.remove("trampa-selvatica");
  cinematicaFinalVersus.classList.add("eclipse-violeta");
  cinematicaFinalVersus.classList.remove("oculto");
  void cinematicaFinalVersus.offsetWidth;
  cinematicaFinalVersus.classList.add("activa");
  btnSaltarCinematicaVersus.focus();
  reproducirSonidoVersus("versusFinish", 0.82);

  return new Promise((resolve) => {
    demoVersus.resolverCinematica = resolve;
    demoVersus.temporizadorCinematica = setTimeout(
      completarCinematicaFinalVersus,
      5200,
    );
  });
}

function reproducirJuicioCristalesVersus(victima) {
  cancelarCinematicaFinalVersus();
  const frame=document.createElement('iframe');
  frame.className='aren-union-final-integrado';GameUI.attribute(frame,'title',GameUI.key('adventure.combat.finalCrystals'));
  const clave=personajesVersus[victima]?victima:'mago';
  const sprite=imagenTrajeFinalVersus(clave,'base',personajesVersus[clave].base);
  frame.src='prueba-aren-union.html?integrado=1&victima='+encodeURIComponent(sprite);
  const syncTitle=()=>{if(frame.isConnected&&frame.contentDocument){const title=frame.contentDocument.getElementById('titulo');if(title)GameUI.text(title,GameUI.key('adventure.combat.finalCrystals'));}};
  frame.cleanupTitle=I18n.subscribe(syncTitle);frame.addEventListener('load',syncTitle);
  personajeVersusUno.parentElement.classList.add('union-cinematica-activa');
  limpiarAnimacionAtaqueJugadorVersus();limpiarAnimacionAtaqueRivalVersus();
  cinematicaFinalVersus.append(frame);
  cinematicaFinalVersus.classList.add('juicio-cristales','activa');cinematicaFinalVersus.classList.remove('oculto');
  reproducirSonidoVersus('versusFinish', 0.82);
  btnSaltarCinematicaVersus.focus();
  return new Promise(resolve=>{demoVersus.resolverCinematica=resolve;});
}
window.addEventListener('message',event=>{
  const frame=cinematicaFinalVersus.querySelector('.aren-union-final-integrado');
  if(frame&&event.origin===location.origin&&event.source===frame.contentWindow&&event.data==='aren-union-final-listo')completarCinematicaFinalVersus();
});

function reproducirTrampaSelvaticaVersus(victima = personajeRivalVersus) {
  if (trajeFinalVersus('explorador',false)==='aren-union') return reproducirJuicioCristalesVersus(victima);
  cancelarCinematicaFinalVersus();
  prepararTrajesFinalVersus('explorador');
  cinematicaFinalVersus.classList.toggle('trampa-impacto-frontal', usaImpactoFrontalGuardianaVersus(victima));
  crearParticulasEclipseVersus();
  // El tronco alcanza a la víctima al 52% de los 5,2 s: misma reacción para todos.
  programarReaccionVictimaFinalVersus(victimaTrampaVersus, victima, 2700);
  fondoCinematicaVersus.src = fondoVersus.src;
  etiquetaCinematicaVersus.textContent = "TÉCNICA SECRETA";
  tituloCinematicaVersus.textContent = "TRAMPA SELVÁTICA";
  cinematicaFinalVersus.classList.remove("eclipse-violeta");
  cinematicaFinalVersus.classList.add("trampa-selvatica");
  cinematicaFinalVersus.classList.remove("oculto");
  void cinematicaFinalVersus.offsetWidth;
  cinematicaFinalVersus.classList.add("activa");
  btnSaltarCinematicaVersus.focus();
  reproducirSonidoVersus("versusFinish", 0.82);

  return new Promise((resolve) => {
    demoVersus.resolverCinematica = resolve;
    demoVersus.temporizadorCinematica = setTimeout(
      completarCinematicaFinalVersus,
      5200,
    );
  });
}

function configurarVictimaFaucesVersus(personaje = personajeRivalVersus) {
  const victima = victimasFaucesVersus[personaje] || victimasFaucesVersus.mago;
  victimaFaucesVersus.src = imagenTrajeFinalVersus(personaje,'base',victima.imagen);
  carnivoraDevorandoVersus.src = imagenTrajeFinalVersus(personaje,'planta',victima.imagenAtrapado);
  victimaFaucesVersus.alt = `${victima.nombre} atrapado por Fauces Esmeralda`;
  victimaFaucesVersus.classList.remove(
    "reaccion-fauces-activa",
    "victima-fauces-explorador",
    "victima-fauces-mago",
    "victima-fauces-guardiana",
    "victima-fauces-dragon",
    "victima-fauces-hombre_lobo",
    "victima-fauces-t_shadow",
    "victima-fauces-guardian_alba",
    "victima-fauces-dragon_hielo",
    "victima-fauces-azrak",
    "victima-fauces-kalamo",
    "victima-fauces-kairos",
  );
  victimaFaucesVersus.classList.add(`victima-fauces-${personaje in victimasFaucesVersus ? personaje : "mago"}`);
}

function reproducirPrisionEsmeraldaVersus(victima = personajeRivalVersus) {
  cancelarCinematicaFinalVersus();
  prepararTrajesFinalVersus('guardiana');
  crearParticulasEclipseVersus();
  configurarVictimaFaucesVersus(victima);
  const claveVictima = victima in victimasFaucesVersus ? victima : 'mago';
  const poseSusto = 'impacto';
  const imagenSusto = imagenTrajeFinalVersus(claveVictima, poseSusto,
    claveVictima === 'kairos'
        ? 'assets/images/personajes/versus/kairos-susto-v1.png'
        : posesReaccionVictimaVersus[claveVictima]);
  // Load the reaction before the mouth opens so the pose changes without a flash.
  const precargaSusto = new Image();
  precargaSusto.src = imagenSusto;
  demoVersus.temporizadorReaccionCinematica = setTimeout(() => {
    victimaFaucesVersus.src = imagenSusto;
    victimaFaucesVersus.classList.add('reaccion-fauces-activa');
    demoVersus.temporizadorReaccionCinematica = null;
  }, 1800);
  fondoCinematicaVersus.src = fondoVersus.src;
  etiquetaCinematicaVersus.textContent = "TÉCNICA ANCESTRAL";
  tituloCinematicaVersus.textContent = "FAUCES ESMERALDA";
  cinematicaFinalVersus.classList.remove("eclipse-violeta", "trampa-selvatica");
  cinematicaFinalVersus.classList.add("prision-esmeralda");
  cinematicaFinalVersus.classList.remove("oculto");
  void cinematicaFinalVersus.offsetWidth;
  cinematicaFinalVersus.classList.add("activa");
  btnSaltarCinematicaVersus.focus();
  reproducirSonidoVersus("versusFinish", 0.82);

  return new Promise((resolve) => {
    demoVersus.resolverCinematica = resolve;
    demoVersus.temporizadorCinematica = setTimeout(
      completarCinematicaFinalVersus,
      5200,
    );
  });
}

function reproducirLlamadoMatriarcaVersus(victima = personajeRivalVersus) {
  cancelarCinematicaFinalVersus();
  prepararTrajesFinalVersus('dragon');
  crearParticulasEclipseVersus();
  fondoCinematicaVersus.src = fondoVersus.src;
  programarReaccionVictimaFinalVersus(rivalCinematicaMatriarca, victima, 2700);
  etiquetaCinematicaVersus.textContent = "AUXILIO ANCESTRAL";
  tituloCinematicaVersus.textContent = "LLAMADO DE LA MATRIARCA";
  cinematicaFinalVersus.classList.remove(
    "eclipse-violeta",
    "trampa-selvatica",
    "prision-esmeralda",
  );
  cinematicaFinalVersus.classList.add("llamado-matriarca");
  cinematicaFinalVersus.classList.remove("oculto");
  void cinematicaFinalVersus.offsetWidth;
  cinematicaFinalVersus.classList.add("activa");
  btnSaltarCinematicaVersus.focus();
  reproducirSonidoVersus("versusFinish", 0.82);

  return new Promise((resolve) => {
    demoVersus.resolverCinematica = resolve;
    demoVersus.temporizadorCinematica = setTimeout(
      completarCinematicaFinalVersus,
      6200,
    );
  });
}

function reproducirCaceriaLunaLlenaVersus(victima = personajeRivalVersus) {
  cancelarCinematicaFinalVersus();
  prepararTrajesFinalVersus('hombre_lobo');
  crearParticulasEclipseVersus();
  fondoCinematicaVersus.src = fondoVersus.src;
  programarReaccionVictimaFinalVersus(victimaCaceriaVersus, victima, 3050);
  etiquetaCinematicaVersus.textContent = "CAZA ANCESTRAL";
  tituloCinematicaVersus.textContent = "CACERÍA DE LUNA LLENA";
  cinematicaFinalVersus.classList.remove(
    "eclipse-violeta",
    "trampa-selvatica",
    "prision-esmeralda",
    "llamado-matriarca",
  );
  cinematicaFinalVersus.classList.add("caceria-luna-llena");
  cinematicaFinalVersus.classList.remove("oculto");
  void cinematicaFinalVersus.offsetWidth;
  cinematicaFinalVersus.classList.add("activa");
  btnSaltarCinematicaVersus.focus();
  reproducirSonidoVersus("versusFinish", 0.88);

  return new Promise((resolve) => {
    demoVersus.resolverCinematica = resolve;
    demoVersus.temporizadorCinematica = setTimeout(
      completarCinematicaFinalVersus,
      10400,
    );
  });
}

function reproducirLegionUmbriaVersus(victima = personajeRivalVersus) {
  cancelarCinematicaFinalVersus();
  prepararTrajesFinalVersus('t_shadow');
  fondoCinematicaVersus.src = fondoVersus.src;
  programarReaccionVictimaFinalVersus(victimaShadowVersus, victima, 2350);
  etiquetaCinematicaVersus.textContent = "TÉCNICA PROHIBIDA";
  tituloCinematicaVersus.textContent = "LEGIÓN UMBRÍA";
  cinematicaFinalVersus.classList.remove(
    "eclipse-violeta",
    "trampa-selvatica",
    "prision-esmeralda",
    "llamado-matriarca",
    "caceria-luna-llena",
  );
  cinematicaFinalVersus.classList.add("legion-umbria");
  cinematicaFinalVersus.classList.remove("oculto");
  void cinematicaFinalVersus.offsetWidth;
  cinematicaFinalVersus.classList.add("activa");
  btnSaltarCinematicaVersus.focus();
  reproducirSonidoVersus("versusFinish", 0.9);

  return new Promise((resolve) => {
    demoVersus.resolverCinematica = resolve;
    demoVersus.temporizadorCinematica = setTimeout(completarCinematicaFinalVersus, 6500);
  });
}

let cuadroRayoManoAlba = null;

function detenerSeguimientoRayoAlba() {
  if (cuadroRayoManoAlba !== null) cancelAnimationFrame(cuadroRayoManoAlba);
  cuadroRayoManoAlba = null;
}

function seguirRayoManoAlba() {
  detenerSeguimientoRayoAlba();
  const personaje = cinematicaFinalVersus.querySelector(".cinematica-alba-ataque");
  const rayo = cinematicaFinalVersus.querySelector(".alba-final-rayo-carga");
  const sello = cinematicaFinalVersus.querySelector(".alba-final-sello");
  const actualizar = () => {
    if (!cinematicaFinalVersus.classList.contains("activa") ||
        !cinematicaFinalVersus.classList.contains("juicio-amanecer")) {
      detenerSeguimientoRayoAlba();
      return;
    }
    const marco = cinematicaFinalVersus.getBoundingClientRect();
    const pose = personaje.getBoundingClientRect();
    const destino = sello.getBoundingClientRect();
    if (marco.width && marco.height && pose.height) {
      const escalaX = cinematicaFinalVersus.clientWidth / marco.width;
      const escalaY = cinematicaFinalVersus.clientHeight / marco.height;
      // Centro de la palma en el lienzo transparente de la pose de carga.
      const x = (pose.left + pose.width * 0.80 - marco.left) * escalaX;
      const y = (pose.top + pose.height * 0.24 - marco.top) * escalaY;
      const dx = (destino.left + destino.width / 2 - marco.left) * escalaX - x;
      const dy = (destino.top + destino.height / 2 - marco.top) * escalaY - y;
      rayo.style.left = `${x}px`;
      rayo.style.top = `${y}px`;
      rayo.style.width = `${Math.hypot(dx, dy)}px`;
      rayo.style.transform = `translateY(-50%) rotate(${Math.atan2(dy, dx)}rad)`;
    }
    cuadroRayoManoAlba = requestAnimationFrame(actualizar);
  };
  actualizar();
}

function reproducirJuicioAmanecerVersus(victima = personajeRivalVersus) {
  cancelarCinematicaFinalVersus();
  prepararTrajesFinalVersus('guardian_alba');
  fondoCinematicaVersus.src = fondoVersus.src;
  crearParticulasEclipseVersus();
  programarReaccionVictimaFinalVersus(victimaGuardianAlbaVersus, victima, 3650);
  etiquetaCinematicaVersus.textContent = "TÉCNICA CELESTIAL";
  tituloCinematicaVersus.textContent = "JUICIO DEL AMANECER";
  cinematicaFinalVersus.classList.add("juicio-amanecer");
  cinematicaFinalVersus.classList.remove("oculto");
  void cinematicaFinalVersus.offsetWidth;
  cinematicaFinalVersus.classList.add("activa");
  seguirRayoManoAlba();
  btnSaltarCinematicaVersus.focus();
  reproducirSonidoVersus("versusFinish", 0.92);

  return new Promise((resolve) => {
    demoVersus.resolverCinematica = resolve;
    demoVersus.temporizadorCinematica = setTimeout(completarCinematicaFinalVersus, 6500);
  });
}

function reproducirCeroAbsolutoVersus(victima = personajeRivalVersus) {
  cancelarCinematicaFinalVersus();
  prepararTrajesFinalVersus('dragon_hielo');
  fondoCinematicaVersus.src = fondoVersus.src;
  configurarVictimaFinalVersus(victimaNivorVersus, victima);
  etiquetaCinematicaVersus.textContent = "CATACLISMO BOREAL";
  tituloCinematicaVersus.textContent = "CERO ABSOLUTO";
  cinematicaFinalVersus.classList.add("cero-absoluto");
  cinematicaFinalVersus.classList.remove("oculto");
  void cinematicaFinalVersus.offsetWidth;
  cinematicaFinalVersus.classList.add("activa");
  btnSaltarCinematicaVersus.focus();
  reproducirSonidoVersus("versusFinish", 0.94);

  return new Promise((resolve) => {
    demoVersus.resolverCinematica = resolve;
    demoVersus.temporizadorCinematica = setTimeout(completarCinematicaFinalVersus, 9200);
  });
}

function reproducirEclipseInfernalVersus(victima = personajeRivalVersus) {
  cancelarCinematicaFinalVersus();
  prepararTrajesFinalVersus('azrak');
  fondoCinematicaVersus.src = fondoVersus.src;
  const victimaFinal = victima in personajesVersus ? victima : "mago";
  programarReaccionVictimaFinalVersus(victimaPortalAzrakVersus, victimaFinal, 2850);
  manoVictimaAzrakVersus.src = victimaFinal === "kairos"
    ? "assets/images/personajes/versus/mano-abismo-atrapa-kairos-escena-v1.png"
    : `assets/images/personajes/versus/mano-abismo-atrapa-${victimaFinal.replaceAll("_", "-")}.png`;
  manoVictimaAzrakVersus.src = imagenTrajeFinalVersus(victimaFinal,'mano',manoVictimaAzrakVersus.getAttribute('src'));
  manoVictimaAzrakVersus.classList.toggle("captura-kairos-escena", victimaFinal === "kairos");
  manoVictimaAzrakVersus.alt = `${personajesVersus[victimaFinal].nombre}, atrapado por la Mano del Abismo`;
  etiquetaCinematicaVersus.textContent = "RITO DEL ABISMO";
  tituloCinematicaVersus.textContent = "ECLIPSE INFERNAL";
  cinematicaFinalVersus.classList.add("eclipse-infernal");
  cinematicaFinalVersus.classList.remove("oculto");
  void cinematicaFinalVersus.offsetWidth;
  cinematicaFinalVersus.classList.add("activa");
  btnSaltarCinematicaVersus.focus();
  reproducirSonidoVersus("versusFinish", 0.96);

  return new Promise((resolve) => {
    demoVersus.resolverCinematica = resolve;
    demoVersus.temporizadorCinematica = setTimeout(completarCinematicaFinalVersus, 8400);
  });
}

function reproducirLibroPalabrasPerdidasVersus(victima = personajeRivalVersus) {
  cancelarCinematicaFinalVersus();
  prepararTrajesFinalVersus('kalamo');
  fondoCinematicaVersus.src = fondoVersus.src;
  crearParticulasEclipseVersus();
  const victimaFinal = victima in personajesVersus ? victima : "mago";
  programarReaccionVictimaFinalVersus(victimaLibroKalamoVersus, victimaFinal, 4100);
  pantallaRotaKalamoVersus.src = imagenTrajeFinalVersus(victimaFinal,'vidrio',pantallasRotasKalamoVersus[victimaFinal]);
  pantallaRotaKalamoVersus.alt = `${personajesVersus[victimaFinal].nombre}, estampado contra la pantalla por Kalamo`;
  etiquetaCinematicaVersus.textContent = "GRAN CALIGRAFÍA";
  tituloCinematicaVersus.textContent = "EL LIBRO DE LAS PALABRAS PERDIDAS";
  cinematicaFinalVersus.classList.add("libro-palabras-perdidas");
  cinematicaFinalVersus.classList.add("kalamo-final-remate-pantalla");
  cinematicaFinalVersus.classList.toggle("kalamo-victima-explorador", victimaFinal === "explorador" && !trajeFinalVersus(victimaFinal));
  cinematicaFinalVersus.classList.toggle("kalamo-impacto-frontal", ["kairos", "guardian_alba", "t_shadow"].includes(victimaFinal)
    || (victimaFinal === "explorador" && trajeFinalVersus(victimaFinal) === "aren-union"));
  cinematicaFinalVersus.classList.remove("oculto");
  void cinematicaFinalVersus.offsetWidth;
  cinematicaFinalVersus.classList.add("activa");
  btnSaltarCinematicaVersus.focus();
  reproducirSonidoVersus("versusFinish", 0.9);

  return new Promise((resolve) => {
    demoVersus.resolverCinematica = resolve;
    demoVersus.temporizadorCinematica = setTimeout(completarCinematicaFinalVersus, 12200);
  });
}

function configurarVictimaKairosVersus(personaje = personajeRivalVersus) {
  const victimaFinal = personaje in personajesVersus ? personaje : "explorador";
  const nombre = personajesVersus[victimaFinal].nombre;
  const imagenBase = imagenTrajeFinalVersus(victimaFinal,'base',personajesVersus[victimaFinal].base);
  const imagenesEdad = imagenesEdadKairosVersus[victimaFinal] || { intermedia: imagenBase, anciana: imagenBase };
  victimaKairosVersus.src = imagenBase;
  victimaKairosVersus.alt = `${nombre}, antes de que Kairós adelante su tiempo`;
  victimaKairosEnvejecidaVersus.src = imagenTrajeFinalVersus(victimaFinal,'envejecido',imagenesEdad.intermedia);
  victimaKairosEnvejecidaVersus.alt = `${nombre}, envejeciendo por el poder de Kairós`;
  victimaKairosAncianaVersus.src = imagenTrajeFinalVersus(victimaFinal,'anciano',imagenesEdad.anciana);
  victimaKairosAncianaVersus.alt = `${nombre}, anciano, agotado y debilitado por los años`;
  kairosFinalMontajeVersus.src = imagenesFinalKairosVersus[victimaFinal]
    || imagenesFinalKairosVersus.explorador;
  kairosFinalMontajeVersus.alt = `Las tres edades de ${nombre}: original, envejecido y anciano`;
  const trajeEnEscena=Boolean(trajeFinalVersus(victimaFinal)||trajeFinalVersus('kairos',false)
    ||(victimaFinal===personajeJugadorVersus&&globalThis.TowerOutfitPreview?.asset(victimaFinal)));
  cinematicaFinalVersus.classList.toggle('kairos-trajes',trajeEnEscena);
  let montaje=cinematicaFinalVersus.querySelector('.kairos-edades-trajes');
  if(!montaje){montaje=document.createElement('div');montaje.className='kairos-edades-trajes';montaje.setAttribute('aria-hidden','true');cinematicaFinalVersus.append(montaje);}
  montaje.replaceChildren(...[victimaKairosVersus,victimaKairosEnvejecidaVersus,victimaKairosAncianaVersus].map(original=>{const img=document.createElement('img');img.src=original.src;img.alt='';return img;}));
  kairosFinalConceptoVersus.alt = victimaFinal === "explorador"
    ? "Kairós adelanta el tiempo de Aren hasta volverlo anciano"
    : "";
  cinematicaFinalVersus.classList.remove(...clasesVictimasKairosVersus);
  cinematicaFinalVersus.classList.add(`kairos-victima-${victimaFinal}`);
}

function reproducirSiglosEnUnSegundoVersus(victima = personajeRivalVersus) {
  cancelarCinematicaFinalVersus();
  prepararTrajesFinalVersus('kairos');
  fondoCinematicaVersus.src = fondoVersus.src;
  configurarVictimaKairosVersus(victima);
  etiquetaCinematicaVersus.textContent = "CRONOCASTIGO";
  tituloCinematicaVersus.textContent = "SIGLOS EN UN SEGUNDO";
  cinematicaFinalVersus.classList.add("siglos-en-un-segundo");
  cinematicaFinalVersus.classList.remove("oculto");
  void cinematicaFinalVersus.offsetWidth;
  cinematicaFinalVersus.classList.add("activa");
  btnSaltarCinematicaVersus.focus();
  reproducirSonidoVersus("versusFinish", 0.94);

  return new Promise((resolve) => {
    demoVersus.resolverCinematica = resolve;
    demoVersus.temporizadorCinematica = setTimeout(completarCinematicaFinalVersus, 9000);
  });
}

function completarCinematicaFinalVersus() {
  const frameUnion=cinematicaFinalVersus.querySelector(".aren-union-final-integrado");
  frameUnion?.cleanupTitle?.();frameUnion?.remove();
  cinematicaFinalVersus.classList.remove("juicio-cristales");
  personajeVersusUno.parentElement.classList.remove("union-cinematica-activa");
  detenerSeguimientoRayoAlba();
  if (demoVersus.temporizadorReaccionCinematica) {
    clearTimeout(demoVersus.temporizadorReaccionCinematica);
    demoVersus.temporizadorReaccionCinematica = null;
  }
  if (demoVersus.temporizadorCinematica) {
    clearTimeout(demoVersus.temporizadorCinematica);
    demoVersus.temporizadorCinematica = null;
  }
  detenerSonidosVersus();
  cinematicaFinalVersus.classList.remove("activa");
  cinematicaFinalVersus.classList.add("oculto");
  cinematicaFinalVersus.classList.remove(
    "eclipse-violeta",
    "trampa-selvatica",
    "prision-esmeralda",
    "llamado-matriarca",
    "caceria-luna-llena",
    "legion-umbria",
    "juicio-amanecer",
    "cero-absoluto",
    "eclipse-infernal",
    "libro-palabras-perdidas",
    "kalamo-final-remate-pantalla",
    "kalamo-victima-explorador",
    "kalamo-impacto-frontal",
    "siglos-en-un-segundo",
    ...clasesVictimasKairosVersus,
  );
  particulasEclipseVersus.replaceChildren();
  const resolver = demoVersus.resolverCinematica;
  demoVersus.resolverCinematica = null;
  resolver?.();
}

function cancelarCinematicaFinalVersus() {
  secuenciaReaccionFinalVersus += 1;
  cinematicaFinalVersus.classList.remove('trampa-impacto-frontal');
  const frameUnion=cinematicaFinalVersus.querySelector(".aren-union-final-integrado");
  frameUnion?.cleanupTitle?.();frameUnion?.remove();
  cinematicaFinalVersus.classList.remove("juicio-cristales");
  personajeVersusUno.parentElement.classList.remove("union-cinematica-activa");
  detenerSeguimientoRayoAlba();
  ocultarAnuncioFinVersus();
  if (demoVersus.temporizadorReaccionCinematica) {
    clearTimeout(demoVersus.temporizadorReaccionCinematica);
    demoVersus.temporizadorReaccionCinematica = null;
  }
  if (demoVersus.temporizadorCinematica) {
    clearTimeout(demoVersus.temporizadorCinematica);
    demoVersus.temporizadorCinematica = null;
  }
  detenerSonidosVersus();
  cinematicaFinalVersus.classList.remove("activa");
  cinematicaFinalVersus.classList.add("oculto");
  cinematicaFinalVersus.classList.remove(
    "eclipse-violeta",
    "trampa-selvatica",
    "prision-esmeralda",
    "llamado-matriarca",
    "caceria-luna-llena",
    "legion-umbria",
    "juicio-amanecer",
    "cero-absoluto",
    "eclipse-infernal",
    "libro-palabras-perdidas",
    "kalamo-final-remate-pantalla",
    "kalamo-victima-explorador",
    "siglos-en-un-segundo",
    "kalamo-impacto-frontal",
    ...clasesVictimasKairosVersus,
  );
  particulasEclipseVersus.replaceChildren();
  demoVersus.resolverCinematica = null;
}

btnSaltarCinematicaVersus.addEventListener("click", completarCinematicaFinalVersus);

function probarCinematicaVersus(personaje) {
  if (!modoPruebasActivo || demoVersus.partidaFinalizada) return;
  ladoGanadorCinematicaVersus='jugador';
  if (personaje === "guardiana") {
    void reproducirPrisionEsmeraldaVersus(victimaPruebaFaucesVersus.value);
    return;
  }
  if (personaje === "dragon") {
    void reproducirLlamadoMatriarcaVersus(victimaPruebaFaucesVersus.value);
    return;
  }
  if (personaje === "hombre_lobo") {
    void reproducirCaceriaLunaLlenaVersus(victimaPruebaFaucesVersus.value);
    return;
  }
  if (personaje === "t_shadow") {
    void reproducirLegionUmbriaVersus(victimaPruebaFaucesVersus.value);
    return;
  }
  if (personaje === "guardian_alba") {
    void reproducirJuicioAmanecerVersus(victimaPruebaFaucesVersus.value);
    return;
  }
  if (personaje === "dragon_hielo") {
    void reproducirCeroAbsolutoVersus(victimaPruebaFaucesVersus.value);
    return;
  }
  if (personaje === "azrak") {
    void reproducirEclipseInfernalVersus(victimaPruebaFaucesVersus.value);
    return;
  }
  if (personaje === "kalamo") {
    void reproducirLibroPalabrasPerdidasVersus(victimaPruebaFaucesVersus.value);
    return;
  }
  if (personaje === "kairos") {
    void reproducirSiglosEnUnSegundoVersus(victimaPruebaFaucesVersus.value);
    return;
  }

  const reproducir = personaje === "mago"
    ? reproducirEclipseVioletaVersus
    : reproducirTrampaSelvaticaVersus;
  void reproducir(victimaPruebaFaucesVersus.value);
}

btnProbarCinematicaExplorador.addEventListener("click", () => {
  probarCinematicaVersus("explorador");
});

btnProbarCinematicaMago.addEventListener("click", () => {
  probarCinematicaVersus("mago");
});

btnProbarCinematicaGuardiana.addEventListener("click", () => {
  probarCinematicaVersus("guardiana");
});

btnProbarCinematicaDragon.addEventListener("click", () => {
  probarCinematicaVersus("dragon");
});

btnProbarCinematicaHombreLobo.addEventListener("click", () => {
  probarCinematicaVersus("hombre_lobo");
});

btnProbarCinematicaShadow.addEventListener("click", () => {
  probarCinematicaVersus("t_shadow");
});

btnProbarCinematicaGuardianAlba.addEventListener("click", () => {
  probarCinematicaVersus("guardian_alba");
});

btnProbarCinematicaDragonHielo.addEventListener("click", () => {
  probarCinematicaVersus("dragon_hielo");
});

btnProbarCinematicaAzrak.addEventListener("click", () => {
  probarCinematicaVersus("azrak");
});

btnProbarCinematicaKalamo.addEventListener("click", () => {
  probarCinematicaVersus("kalamo");
});

btnProbarCinematicaKairos.addEventListener("click", () => {
  probarCinematicaVersus("kairos");
});

btnProbarAtaqueElegido.addEventListener("click", () => {
  if (!modoPruebasActivo || demoVersus.partidaFinalizada) return;
  reproducirAtaqueJugadorVersus();
});

function probarHabilidadEspecialVersus(personaje) {
  if (!modoPruebasActivo || demoVersus.partidaFinalizada || !habilidadesVersus[personaje]) return;
  const desdeRival = origenHabilidadPruebaVersus.value === "rival";
  // The test view can show the selected player's Union attack landing on this keyboard.
  const descargaUnion = personaje === 'explorador' && (usaUnionVersus(desdeRival)
    || (desdeRival && personajeJugadorVersus === 'explorador' && usaUnionVersus(false)));
  actualizarPistaLupaVersus();
  aplicarEfectoVisualHabilidadVersus("", 0);

  reproducirAnimacionHabilidadVersus(personaje, {
    desdeRival,
    alImpactar: () => {
      const habilidad = habilidadesVersus[personaje];
      if (habilidad.efecto === "time_steal") {
        aplicarRoboTiempoLocalVersus(desdeRival, habilidad.segundos);
        if (!desdeRival) mostrarVistaImpactoRivalVersus(personaje);
      } else if (habilidad.efecto === "hint") {
        const teclasDisponibles = [...tecladoVersus.querySelectorAll("button:not(:disabled)")];
        const tecla = teclasDisponibles[Math.floor(Math.random() * teclasDisponibles.length)]
          || tecladoVersus.querySelector("button");
        actualizarPistaLupaVersus(tecla?.textContent || "A");
        if (descargaUnion) aplicarDescargaUnionVersus(desdeRival);
      } else if (habilidad.efecto === "forced_miss") {
        const letra = obtenerLetraIncorrectaDisponibleVersus(
          desdeRival ? obtenerPalabraActualJugadorVersus() : obtenerPalabraActualRivalVersus(),
          desdeRival ? demoVersus.letrasJugador : demoVersus.letrasRival,
        );
        if (desdeRival) {
          animarTeclaCalaveraIgneaVersus(letra, true);
          vibrarImpactoVersus();
        } else {
          mostrarVistaImpactoRivalVersus(personaje, letra);
        }
      } else if (desdeRival) {
        aplicarEfectoVisualHabilidadVersus(habilidad.efecto, habilidad.duracion);
      } else {
        mostrarVistaImpactoRivalVersus(personaje);
      }
      mostrarAvisoAvanceVersus(
        `${habilidad.nombre} · ${desdeRival ? "vista del rival" : "vista del jugador"}`,
        desdeRival ? "error" : "acierto",
      );
    },
  });
}

botonesProbarHabilidadVersus.forEach((boton) => {
  boton.addEventListener("click", () => probarHabilidadEspecialVersus(boton.dataset.habilidad));
});

btnSaltarEntradaVersus.addEventListener("click", finalizarEntradaDueloVersus);
btnRevanchaVersus.addEventListener("click", async () => {
  if (dueloAventuraActivo) {
    if (dueloAventuraActivo.resultado === "jugador") {
      btnRevanchaVersus.disabled = true;
      await completarDueloAventura();
    } else {
      reintentarDueloAventura();
    }
    return;
  }
  if (modoArcadeActivo) {
    if (ultimoResultadoArcade === "jugador") abrirTorreArcade();
    else iniciarCombateArcade();
    return;
  }
  if (adaptadorSalasVersus.proveedor !== "supabase") {
    prepararDueloVersus();
    return;
  }
  if (revanchaVersusEnCurso || btnRevanchaVersus.disabled) return;
  revanchaVersusEnCurso = true;
  btnRevanchaVersus.disabled = true;
  btnRevanchaVersus.textContent = "Enviando…";
  try {
    const sala = await adaptadorSalasVersus.pedirRevancha();
    actualizarEstadoMultijugador(sala);
  } catch (error) {
    btnRevanchaVersus.disabled = false;
    btnRevanchaVersus.textContent = "Reintentar revancha";
    detalleResultadoVersus.textContent = error.message || "No pudimos solicitar la revancha.";
  } finally {
    revanchaVersusEnCurso = false;
    const sala = adaptadorSalasVersus.obtenerSala();
    if (sala?.estado === "finished") actualizarEstadoRevanchaVersus(sala);
  }
});

// Control reutilizable para cualquier secuencia narrativa presente o futura.
function iniciarSecuenciaNarrativa(
  alSaltar = null,
  { saltarSoloCartel = false } = {},
) {
  const secuencia = {
    alSaltar,
    esperas: new Set(),
    saltada: false,
    saltarSoloCartel,
  };

  secuenciaNarrativaActual = secuencia;
  btnSaltarNarrativa.disabled = false;
  btnSaltarNarrativa.classList.remove("oculto");
  return secuencia;
}

function solicitarSaltoNarrativo() {
  const secuencia = secuenciaNarrativaActual;
  if (!secuencia || secuencia.saltada) return;

  secuencia.saltada = true;
  btnSaltarNarrativa.disabled = true;
  secuencia.esperas.forEach((resolver) => resolver());

  const selectoresNarrativos = [
    "#modalHistoria",
    "#modalPrologo",
    "#modalIntroduccionMundo2",
    ".presentacion-mision",
    ".cinematica-despertar-dragon",
    ".cinematica-santuario",
    ".capa-portal-magico",
    ".cierre-cinematica-mundo",
    ".corriente-energia-portal",
    ".cristal-volador-santuario",
  ].join(",");

  document.getAnimations().forEach((animacion) => {
    try {
      const objetivo = animacion.effect?.target;
      const perteneceALaSecuencia =
        objetivo instanceof Element &&
        (objetivo.matches(selectoresNarrativos) ||
          objetivo.closest(selectoresNarrativos) ||
          (objetivo === personajeImagen &&
            (transicionEscenaActiva ||
              cinematicaSantuarioActiva ||
              cinematicaPortalActiva)));
      const duracion = animacion.effect?.getComputedTiming().endTime;
      if (perteneceALaSecuencia && Number.isFinite(duracion)) {
        animacion.finish();
      }
    } catch (_error) {
      // Una animacion ya cancelada no impide completar la secuencia.
    }
  });

  secuencia.alSaltar?.();
}

function protegerTransicionTrasCartel(secuencia) {
  if (!secuencia?.saltarSoloCartel) return;

  secuencia.saltada = false;
  btnSaltarNarrativa.disabled = true;
  btnSaltarNarrativa.classList.add("oculto");
}

function finalizarSecuenciaNarrativa(secuencia) {
  if (!secuencia || secuenciaNarrativaActual !== secuencia) return;

  secuencia.esperas.forEach((resolver) => resolver());
  secuenciaNarrativaActual = null;
  btnSaltarNarrativa.disabled = false;
  btnSaltarNarrativa.classList.add("oculto");
}

function cancelarSecuenciaNarrativaActual() {
  const secuencia = secuenciaNarrativaActual;
  if (secuencia) finalizarSecuenciaNarrativa(secuencia);

  secuenciaHistoriaActiva = null;
  secuenciaPrologoActiva = null;
  secuenciaIntroduccionMundoActiva = null;
}

function saltoNarrativoSolicitado() {
  return Boolean(secuenciaNarrativaActual?.saltada);
}

function esperarAnimacionNarrativa(animacion) {
  const secuencia = secuenciaNarrativaActual;

  if (!secuencia) return animacion.finished.catch(() => {});
  if (secuencia.saltada) return Promise.resolve();

  return new Promise((resolve) => {
    let terminada = false;
    const completar = () => {
      if (terminada) return;
      terminada = true;
      secuencia.esperas.delete(completar);
      resolve();
    };

    secuencia.esperas.add(completar);
    animacion.finished.then(completar).catch(completar);
  });
}

function mostrarHistoriaMision({ misionYaCargada = false } = {}) {
  const historia = obtenerHistoriaMision();
  personajeImagen.classList.toggle("llegada-bosque-preparada", escenarioActual === 0 && misionActual === 0 && desafiosCompletados === 0);
  secuenciaPresentacionMision += 1;
  const esHistoriaDesierto = escenarioActual === 1;
  const esHistoriaCumbres = escenarioActual === 2;
  const esHistoriaHielo = escenarioActual === 3;
  const esHistoriaAzrak = escenarioActual === 4;
  modalHistoria.classList.toggle("historia-azrak", esHistoriaAzrak);

  presentacionMisionYaCargada = misionYaCargada;
  modalHistoria.classList.toggle("historia-desierto", esHistoriaDesierto);
  modalHistoria.classList.toggle("historia-cumbres", esHistoriaCumbres);
  modalHistoria.classList.toggle("historia-hielo", esHistoriaHielo);
  imagenSoporteMision.src = esHistoriaAzrak
    ? "assets/images/ui/presentacion-mision-azrak-v1.png"
    : esHistoriaDesierto
      ? "assets/images/ui/presentacion-mision-piedra-desierto-v2.png"
    : esHistoriaHielo
      ? "assets/images/ui/presentacion-mision-hielo-v1.png"
      : esHistoriaCumbres
        ? "assets/images/ui/presentacion-mision-cumbres-v2.png"
        : "assets/images/ui/presentacion-mision-tronco.png";
  numeroCapitulo.textContent = historia.capitulo;
  tituloCapitulo.textContent = historia.titulo;
  textoCapitulo.textContent = historia.texto;
  btnContinuarHistoria.disabled = false;
  modalHistoria.classList.remove("cerrando");
  modalHistoria.classList.remove("oculto");
  modalHistoria.classList.add("abriendo");
  finalizarSecuenciaNarrativa(secuenciaHistoriaActiva);
  secuenciaHistoriaActiva = iniciarSecuenciaNarrativa(
    () => {
      btnContinuarHistoria.click();
    },
    { saltarSoloCartel: true },
  );

  // El cartel permanece visible hasta que el jugador elige "Saltar".
  // No usamos un temporizador: cada persona puede leer la historia a su ritmo.
}

function navegarMisionDev(direccion) {
  if (
    !modoPruebasActivo ||
    transicionEscenaActiva ||
    navegacionDevPendiente
  ) {
    return;
  }

  const ultimaMision = obtenerCantidadMisiones(escenarioActual) - 1;
  const nuevaMision = Math.min(
    Math.max(misionActual + direccion, 0),
    ultimaMision,
  );

  if (nuevaMision === misionActual) return;

  detenerSonidos();
  misionActual = nuevaMision;
  sonidoNarrativoPendiente =
    escenarioActual === 0 ? sonidosNarrativosPorMision[misionActual] || "" : "";
  historiaMisionPendiente = true;
  navegacionDevPendiente = true;
  actualizarControlesDev();
  mostrarHistoriaMision();
}

function actualizarControlesDev() {
  herramientasPruebasJuego.classList.toggle("oculto", !modoPruebasActivo);
  btnMisionAnterior.disabled = misionActual === 0;
  btnMisionSiguiente.disabled =
    misionActual >= obtenerCantidadMisiones(escenarioActual) - 1;
  btnProbarPruebaBosque.disabled = !obtenerTipoPruebaEspecial(
    escenarioActual,
    misionActual,
  );
  btnProbarMuralSantuario.disabled = escenarioActual !== 0 || misionActual !== 8;
  btnProbarEscenaPersonaje.disabled = !(
    (escenarioActual === 0 && [5, 9].includes(misionActual)) ||
    (escenarioActual === 2 && [8, 9].includes(misionActual)) ||
    (escenarioActual === 4 && [7, 8].includes(misionActual))
  );
}

function actualizarModoPruebas(activar, { restaurarProgreso = true } = {}) {
  modoPruebasActivo = herramientasAutorDisponibles && Boolean(activar);
  modoPruebas.checked = modoPruebasActivo;
  panelModoPruebas.classList.toggle("oculto", !modoPruebasActivo);
  btnCompletarPalabrasPruebasVersus.classList.toggle("oculto", !modoPruebasActivo);
  herramientasPruebasVersus.classList.toggle("oculto", !modoPruebasActivo);
  herramientasHabilidadesPruebasVersus.classList.toggle("oculto", !modoPruebasActivo);
  localStorage.setItem(
    "modoPruebasAventuraGA",
    modoPruebasActivo ? "activo" : "inactivo",
  );

  if (modoPruebasActivo) {
    actualizarSelectoresPruebas();
  } else if (restaurarProgreso) {
    cargarPersonajesDesbloqueados();
    restaurarPartidaTrasPruebas();
  }

  actualizarControlesDev();
  actualizarDisponibilidadPersonajesVersus();
  window.dispatchEvent(new Event('costume-equipped'));
}

function actualizarSelectoresPruebas() {
  const mundoSeleccionado =
    selectorMundoPruebas.value === ""
      ? Number.NaN
      : Number(selectorMundoPruebas.value);
  const limiteDisponible = aventura.length - 1;

  selectorMundoPruebas.innerHTML = "";

  for (let indice = 0; indice <= limiteDisponible; indice++) {
    const opcion = document.createElement("option");
    opcion.value = `${indice}`;
    opcion.textContent = `Mundo ${indice + 1} · ${aventura[indice].nombre}`;
    selectorMundoPruebas.appendChild(opcion);
  }

  const mundoPreferido = Number.isInteger(mundoSeleccionado)
    ? mundoSeleccionado
    : escenarioActual;
  selectorMundoPruebas.value = `${Math.min(mundoPreferido, limiteDisponible)}`;
  actualizarSelectorMisionesPruebas();
}

function actualizarSelectorMisionesPruebas() {
  const mundo = Number(selectorMundoPruebas.value) || 0;
  const misionSeleccionada =
    selectorMisionPruebas.value === ""
      ? Number.NaN
      : Number(selectorMisionPruebas.value);
  const cantidadMisiones = obtenerCantidadMisiones(mundo);

  selectorMisionPruebas.innerHTML = "";

  for (let indice = 0; indice < cantidadMisiones; indice++) {
    const opcion = document.createElement("option");
    const historia =
      mundo === 0
        ? historiaBosque[indice]
        : mundo === 1
          ? historiaDesierto[indice]
          : mundo === 2
            ? historiaCumbres[indice]
            : mundo === 3 ? historiaHielo[indice] : historiaAzrak[indice];
    opcion.value = `${indice}`;
    opcion.textContent = historia
      ? `Misión ${indice + 1} · ${historia.titulo}`
      : `Misión ${indice + 1}`;
    selectorMisionPruebas.appendChild(opcion);
  }

  const misionPreferida = Number.isInteger(misionSeleccionada)
    ? misionSeleccionada
    : mundo === escenarioActual
      ? misionActual
      : 0;
  selectorMisionPruebas.value = `${Math.min(
    Math.max(misionPreferida, 0),
    cantidadMisiones - 1,
  )}`;
}

function obtenerCantidadMisiones(escenario) {
  if (escenario === 0) return historiaBosque.length;
  if (escenario === 1) return historiaDesierto.length;
  if (escenario === 2) return historiaCumbres.length;
  if (escenario === 3) return historiaHielo.length;
  if (escenario === 4) return historiaAzrak.length;
  return aventura[escenario]?.palabras.length || 1;
}

function iniciarMisionSeleccionadaPruebas() {
  if (!modoPruebasActivo) return;

  const mundoSeleccionado = Number(selectorMundoPruebas.value);
  const misionSeleccionada = Number(selectorMisionPruebas.value);

  if (
    !Number.isInteger(mundoSeleccionado) ||
    !Number.isInteger(misionSeleccionada) ||
    mundoSeleccionado < 0 ||
    mundoSeleccionado >= aventura.length ||
    misionSeleccionada < 0 ||
    misionSeleccionada >= obtenerCantidadMisiones(mundoSeleccionado)
  ) {
    return;
  }

  prepararMisionElegida(mundoSeleccionado, misionSeleccionada);
}

function prepararMisionElegida(mundoSeleccionado, misionSeleccionada) {
  cancelarSecuenciaNarrativaActual();
  detenerSonidos();
  escenarioActual = mundoSeleccionado;
  misionActual = misionSeleccionada;
  desafioActual = 1;
  desafiosCompletados = 0;
  palabrasUsadasEnMision = [];
  sonidoNarrativoPendiente = "";
  historiaMisionPendiente = false;
  portalAbierto = false;
  mundoDosCompletado = escenarioActual >= 2;
  mundoTresCompletado = escenarioActual >= 3;
  mundoCuatroCompletado = escenarioActual >= 4;
  estadoFinalAzrak = "shadow";
  estadoPrimerEncuentroShadow = AzrakWorld.shadowEncounterState(escenarioActual, misionActual);
  primerDueloNivorCompletado = escenarioActual >= 4 || (escenarioActual === 3 && misionActual > 5);
  estadoPruebaKairos = escenarioActual > 0 || misionActual > 1 ? "completo" : "pendiente";
  estadoEncuentroCalamo = escenarioActual > 1 || (escenarioActual === 1 && misionActual > 5) ? "completo" : "pendiente";
  if (escenarioActual === 4) cristalesObtenidos = 4;

  if (escenarioActual === 0 && misionActual >= 9) {
    cristalesObtenidos = Math.max(cristalesObtenidos, 1);
  }
  if (escenarioActual === 2) {
    cristalesObtenidos = Math.max(cristalesObtenidos, 2);
  }

  hombreLoboDescubierto = escenarioActual > 0 || misionActual > 5;
  muralSantuarioCompletado = escenarioActual > 0 || misionActual > 8;
  actualizarJugador();
  const repeticion = AventuraMapa.repeticion;
  void iniciarMisionAventura({ presentarMision: true, reiniciarIntento: true }).then(() => {
    if (AventuraMapa.repeticion !== repeticion || escenarioActual !== mundoSeleccionado || misionActual !== misionSeleccionada) return;
    mostrarHistoriaMision({ misionYaCargada: true });
  });
}

function restaurarPartidaTrasPruebas() {
  const progresoGuardado = leerProgresoAventuraV2();

  if (progresoGuardado) {
    cargarProgreso();
    return;
  }

  reiniciarEstadoAventura();
}

function actualizarCabeceraMision() {
  const temas = ['forestWordsTheme', 'desertWordsTheme', 'mountainWordsTheme', 'winterWordsTheme', 'azrakWordsTheme'];
  GameUI.text(categoriaActual, GameUI.key('adventure.combat.' + temas[escenarioActual]));
  GameUI.text(detalleMision, GameUI.key("adventure.combat.missionProgress", {replay: AventuraMapa.repeticion ? GameUI.key("adventure.combat.replayPrefix") : "", mission: misionActual + 1, challenge: desafioActual, total: obtenerCantidadDesafiosMision()}));
}

function actualizarVistaMisionDev() {
  detenerPolvoImpacto();
  detenerEfectos();
  actualizarAmbienteMision();

  actualizarCabeceraMision();

  cancelarRetornoEstadoBaseExplorador();
  actualizarEscenaPorMision();
  actualizarAmbientePuenteMision();
  actualizarAmbienteCristalMision();
  actualizarPortalMision();
  actualizarAmbienteHojasMision();
  actualizarTormentaMision();
  actualizarNieblaMision();
  actualizarMiradasLobosMision();
  actualizarPresenciaBosqueMision();
  actualizarAranaBosqueMision();
  mensajePersonaje.textContent = "";
  const portalFinalizado =
    escenarioActual === 0 && misionActual === 9 && portalAbierto;
  pantallaJuego.classList.toggle("portal-finalizado", portalFinalizado);

  if (portalFinalizado) {
    bloquearTeclado();
    btnPista.disabled = true;
    btnSiguiente.classList.add("oculto");
    mensajePersonaje.textContent = "El Portal de los Mundos está abierto.";
  }

  const finalDesiertoCompletado =
    mundoDosCompletado && escenarioActual === 1 && misionActual === 9;
  contenedorEscenario.classList.toggle(
    "final-desierto-activo",
    finalDesiertoCompletado,
  );

  if (finalDesiertoCompletado) {
    bloquearTeclado();
    btnPista.disabled = true;
    btnSiguiente.textContent = "☁️ Cumbres Celestes · Próximamente";
    btnSiguiente.classList.remove("oculto");
    mensajePersonaje.textContent =
      "✨ El Cristal Dorado está a salvo. Zafir abrió el portal hacia las Cumbres Celestes.";
  }

  actualizarControlesDev();
}

let preparandoPrologo = false;
async function mostrarPrologo() {
  if (preparandoPrologo) return;
  preparandoPrologo = true;
  solicitarOrientacion("portrait");
  try {
    await precargarRecursosCriticosMision();
    await GameResources.prepare([
      "./assets/images/intro/conceptos/prologo-cuatro-escenas-v1.png",
      "./assets/sounds/prologo.mp3",
    ]);
  } finally { preparandoPrologo = false; }
  btnComenzarPrologo.disabled = false;
  modalPrologo.classList.remove("cerrando", "oculto");
  modalPrologo.classList.add("abriendo");
  window.PrologueCinematic.open();
  reproducirMusicaPrologo();
  finalizarSecuenciaNarrativa(secuenciaPrologoActiva);
  secuenciaPrologoActiva = iniciarSecuenciaNarrativa(() => {
    btnComenzarPrologo.click();
  });
  btnSaltarNarrativa.classList.add("oculto");
}

async function mostrarIntroduccionMundoDos() {
  await precargarRecursosCriticosMision();
  btnComenzarMundo2.disabled = false;
  modalIntroduccionMundo2.classList.remove("cerrando", "oculto");
  modalIntroduccionMundo2.classList.add("abriendo");
  sonidos.comienzaMundo2.loop = true;
  sonidos.comienzaMundo2.volume = 1;
  reproducirSonido("comienzaMundo2");
  finalizarSecuenciaNarrativa(secuenciaIntroduccionMundoActiva);
  secuenciaIntroduccionMundoActiva = iniciarSecuenciaNarrativa(() => {
    btnComenzarMundo2.click();
  });

  return new Promise((resolve) => {
    resolverIntroduccionMundo2 = resolve;
  });
}

function reiniciarEstadoAventura() {
  globalThis.AdventureOnline?.clear();
  if(globalThis.AdventureRewards)void AdventureRewards.cancel().catch(()=>{});
  finalizarContextoPalabras();
  historialPalabrasAventura = {};
  historialPalabrasPorIdioma = {};
  cancelarSecuenciaNarrativaActual();
  detenerSonidos();
  cancelarRetornoEstadoBaseExplorador();
  secuenciaFundidoFondo++;
  contenedorEscenario
    .querySelectorAll(".fondo-escenario-fundido")
    .forEach((fondo) => fondo.remove());

  palabraSecreta = "";
  pistaActual = "";
  letrasElegidas = [];
  palabrasUsadasEnMision = [];
  intentos = 6;
  escenarioActual = 0;
  misionActual = 0;
  monedas = saldoTiendaOMonedas(0);
  experiencia = 0;
  cristalesObtenidos = 0;
  mundoDosCompletado = false;
  mundoTresCompletado = false;
  mundoCuatroCompletado = false;
  estadoFinalAzrak = "shadow";
  estadoPrimerEncuentroShadow = "pendiente";
  primerDueloNivorCompletado = false;
  estadoPruebaKairos = "pendiente";
  estadoEncuentroCalamo = "pendiente";
  hombreLoboDescubierto = false;
  dueloAventuraActivo = null;
  maximoEscenarioDesbloqueado = 0;
  portalAbierto = false;
  muralSantuarioCompletado = false;
  desafioActual = 1;
  desafiosCompletados = 0;
  sonidoNarrativoPendiente = "";
  historiaMisionPendiente = false;
  transicionEscenaActiva = false;
  navegacionDevPendiente = false;
  secuenciaPresentacionMision += 1;
  presentacionMisionYaCargada = false;
  transicionIntroduccionMundo2Activa = false;
  sonidos.comienzaMundo2.loop = false;
  sonidos.comienzaMundo2.volume = 1;
  modalIntroduccionMundo2.classList.add("oculto");
  modalIntroduccionMundo2.classList.remove("abriendo", "cerrando");

  contenedorEscenario.classList.remove(
    "cambiando-escena",
    "apareciendo-escena",
    "final-desierto-activo",
  );
  personajeImagen.classList.remove("caminando", "oculto-transicion");

  actualizarJugador();
  actualizarMenuPrincipal();
}

function obtenerHistoriaMision() {
  if (escenarioActual === 4) return historiaAzrak[misionActual] || historiaAzrak[0];
  if (escenarioActual === 0) {
    return (
      historiaBosque[misionActual] || {
        capitulo: `Misión ${misionActual + 1}`,
        titulo: "Más Profundo en el Bosque",
        texto:
          "Aren continúa su camino mientras el bosque guarda nuevos secretos.",
      }
    );
  }

  if (escenarioActual === 1) {
    return (
      historiaDesierto[misionActual] || {
        capitulo: `Misión ${misionActual + 1}`,
        titulo: "El Desierto Perdido",
        texto:
          "Aren avanza entre dunas mientras el viento oculta los secretos del Cristal Dorado.",
      }
    );
  }

  if (escenarioActual === 2) {
    return historiaCumbres[misionActual] || {
      capitulo: `Misión ${misionActual + 1}`,
      titulo: "Cumbres Celestes",
      texto: "Aren avanza entre islas flotantes mientras Nimbus busca a Aeralis.",
    };
  }

  if (escenarioActual === 3) {
    return historiaHielo[misionActual] || {
      capitulo: `Misión ${misionActual + 1}`,
      titulo: "Reino del Invierno Eterno",
      texto: "Aren avanza hacia la fortaleza mientras la ventisca oculta la verdad de Nivor.",
    };
  }

  return {
    capitulo: `Misión ${misionActual + 1}`,
    titulo: aventura[escenarioActual].nombre,
    texto: "Una nueva región se abre ante Aren.",
  };
}

function esperarTransicionHistoria() {
  return esperarMovimiento(duracionTransicionHistoria);
}

function esperarCierreHistoriaMision() {
  if (modalHistoria.classList.contains("oculto")) return Promise.resolve();

  return new Promise((resolve) => {
    const observador = new MutationObserver(() => {
      if (!modalHistoria.classList.contains("oculto")) return;
      observador.disconnect();
      resolve();
    });
    observador.observe(modalHistoria, {
      attributes: true,
      attributeFilter: ["class"],
    });
  });
}

function debeCruzarPuenteEnTransicion() {
  const fondoActual = fondoEscenario.currentSrc || fondoEscenario.src;

  return (
    escenarioActual === 0 &&
    misionActual === 8 &&
    fondoActual.includes("bosque-8-peligroso.png")
  );
}

async function ejecutarCrucePuente() {
  if (prefiereReducirMovimiento.matches || !personajeImagen.animate) return;

  const escena = contenedorEscenario.getBoundingClientRect();
  const explorador = personajeImagen.getBoundingClientRect();
  const origenX = explorador.left + explorador.width / 2;
  const origenY = explorador.bottom;
  const crearTransformacion = (x, y, escala) =>
    `translate3d(${escena.left + escena.width * x - origenX}px, ` +
    `${escena.top + escena.height * y - origenY}px, 0) scale(${escala})`;

  personajeImagen.classList.remove("caminando");
  personajeImagen.classList.add("explorador-cruzando-puente");
  iniciarCicloCaminata(escenarioActual, "portal");

  const cruce = personajeImagen.animate(
    [
      {
        offset: 0,
        transform: "translate3d(0, 0, 0) scale(1)",
      },
      {
        offset: 0.28,
        transform: crearTransformacion(0.49, 0.72, 0.9),
      },
      {
        offset: 0.55,
        transform: crearTransformacion(0.53, 0.58, 0.68),
      },
      {
        offset: 0.78,
        transform: crearTransformacion(0.57, 0.46, 0.46),
      },
      {
        offset: 1,
        transform: crearTransformacion(0.6, 0.33, 0.27),
      },
    ],
    {
      duration: duracionCrucePuente,
      easing: "linear",
      fill: "forwards",
    },
  );

  try {
    await esperarAnimacionNarrativa(cruce);
  } finally {
    personajeImagen.classList.add("oculto-transicion");
    detenerCicloCaminata();
    cruce.cancel();
    personajeImagen.classList.remove("explorador-cruzando-puente");
  }
}

async function cambiarEscenarioConTransicion() {
  contenedorEscenario.classList.add("cambiando-escena");
  await esperarFadeEscenarioSalida();

  console.log("[transicion] Se cambia el fondo");
  pantallaJuego.classList.add("presentacion-mision-preparada");
  if (navegacionDevPendiente) {
    actualizarVistaMisionDev();
  } else {
    await iniciarMisionAventura();
  }
  await esperarCargaFondoEscenario();

  contenedorEscenario.classList.remove("cambiando-escena");
  await presentarInicioMision();
}

function esperarFadeEscenarioSalida() {
  return esperarMovimiento(duracionFadeEscenarioSalida);
}

function esperarFadeEscenarioEntrada() {
  return esperarMovimiento(duracionFadeEscenarioEntrada);
}

function esperarMovimiento(duracion) {
  const secuencia = secuenciaNarrativaActual;
  const duracionFinal =
    prefiereReducirMovimiento.matches || secuencia?.saltada ? 0 : duracion;

  if (duracionFinal === 0) return Promise.resolve();

  return new Promise((resolve) => {
    let terminada = false;
    const completar = () => {
      if (terminada) return;
      terminada = true;
      clearTimeout(temporizador);
      secuencia?.esperas.delete(completar);
      resolve();
    };
    const temporizador = setTimeout(completar, duracionFinal);

    secuencia?.esperas.add(completar);
  });
}

function mostrarMensajeDesafioSuperado() {
  const secuencia = ++secuenciaMensajeDesafioSuperado;
  const duracion = prefiereReducirMovimiento.matches ? 1500 : 2200;

  mensajeDesafioSuperado.classList.remove("visible");
  void mensajeDesafioSuperado.offsetWidth;
  GameUI.text(mensajeDesafioSuperado,GameUI.key("adventure.controls.success"));
  mensajeDesafioSuperado.classList.add("visible");

  return new Promise((resolve) => {
    setTimeout(() => {
      if (secuencia !== secuenciaMensajeDesafioSuperado) {
        resolve(false);
        return;
      }

      mensajeDesafioSuperado.classList.remove("visible");
      mensajeDesafioSuperado.textContent = "";
      resolve(true);
    }, duracion);
  });
}

function ocultarMensajeDesafioSuperado() {
  secuenciaMensajeDesafioSuperado++;
  mensajeDesafioSuperado.classList.remove("visible");
  mensajeDesafioSuperado.textContent = "";
}

function esperarCargaFondoEscenario() {
  fondoEscenario.loading = "eager";
  if (fondoEscenario.complete && fondoEscenario.naturalWidth > 0) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const finalizar = () => {
      fondoEscenario.removeEventListener("load", finalizar);
      fondoEscenario.removeEventListener("error", finalizar);
      resolve();
    };

    fondoEscenario.addEventListener("load", finalizar, { once: true });
    fondoEscenario.addEventListener("error", finalizar, { once: true });
  });
}

function bloquearTeclado() {
  document.querySelectorAll(".letra").forEach((boton) => {
    boton.disabled = true;
  });
}

function actualizarVidas() {
  vidas.textContent = "❤️".repeat(intentos) + "🤍".repeat(6 - intentos);
  GameUI.attribute(vidas, "aria-label", GameUI.key("adventure.combat.lives", {subject: GameUI.key("adventure.combat.playerOne"), count: intentos}));
  window.ForestRootTrap.update(escenarioActual, misionActual, intentos);
  window.DesertSandTrap.update(escenarioActual, misionActual, intentos);
  window.WorldWordHazards.update(escenarioActual, misionActual, intentos);
}

function palabraCompleta() {
  if(globalThis.AdventureOnline?.handles(escenarioActual,misionActual,'word'))return AdventureOnline.view().phaseDone;
  return motorDePalabras().palabraCompletada(palabraSecreta, letrasElegidas);
}

function continuarPalabraAventuraSinConexion(){
  globalThis.AdventureOnline?.clear();
  const ayuda=globalThis.AdventureHints?.snapshot();
  if(ayuda&&ayuda.world===escenarioActual&&ayuda.mission===misionActual&&ayuda.phase===desafiosCompletados){
    AdventureHints.localOnly();palabraSecreta=motorDePalabras().reglas.display(ayuda.word);pistaActual=ayuda.hint;
    letrasElegidas=[...new Set([...ayuda.letters,...(ayuda.revealed||[])])];intentos=6-ayuda.errors;
  }else{
    const palabra=obtenerPalabraAleatoria();palabraSecreta=motorDePalabras().reglas.display(palabra.palabra);pistaActual=palabra.pista;
    letrasElegidas=[];intentos=6;
  }
  actualizarVidas();mostrarPalabra();teclado.innerHTML='';crearTeclado();
  teclado.querySelectorAll('.letra').forEach(b=>{if(letrasElegidas.includes(b.textContent))b.disabled=true;});
  actualizarAyudasAventura();
  GameUI.text(mensajePersonaje,GameUI.key('adventure.rewards.connectionLost'));
  mensajePersonaje.classList.remove('oculto');
}

function precargarSonidos() {
  Object.entries(sonidos).forEach(([nombre, sonido]) => {
    sonido.preload = "auto";
    sonido.addEventListener("loadedmetadata", () => {
      logAudio(`${nombre} metadata cargada`, {
        src: sonido.currentSrc || sonido.src,
        duration: sonido.duration,
        readyState: sonido.readyState,
        networkState: sonido.networkState,
      });
    });
    sonido.addEventListener("loadeddata", () => {
      logAudio(`${nombre} data cargada`, {
        readyState: sonido.readyState,
        networkState: sonido.networkState,
      });
    });
    sonido.addEventListener("canplay", () => {
      logAudio(`${nombre} puede reproducirse`, {
        readyState: sonido.readyState,
        networkState: sonido.networkState,
      });
    });
    sonido.addEventListener("canplaythrough", () => {
      logAudio(`${nombre} cargado completo`, {
        readyState: sonido.readyState,
        networkState: sonido.networkState,
      });
    });
    sonido.addEventListener("error", () => {
      logAudio(`${nombre} error de carga`, {
        src: sonido.currentSrc || sonido.src,
        readyState: sonido.readyState,
        networkState: sonido.networkState,
        error: sonido.error,
      });
    });
    sonido.load();
    logAudio(`${nombre} precargando`, sonido.src);
  });
}

function desbloquearAudio() {
  logAudio("desbloqueando audio por primer toque");

  const desbloqueos = Object.entries(sonidos).map(([nombre, audio]) => {
    if (esSonidoEventoBosque(nombre)) {
      logAudioEvento(`${nombre} incluido en desbloquearAudio`, {
        existeEnSonidos: Boolean(sonidos[nombre]),
        src: audio.src,
      });
    }

    audio.volume = 0;
    return audio
      .play()
      .then(() => {
        audio.pause();
        audio.currentTime = 0;
        audio.volume = 1;
        audioDesbloqueado = true;
        logAudio(`${nombre} desbloqueado`);

        if (esSonidoEventoBosque(nombre)) {
          logAudioEvento(`${nombre} desbloqueado`);
        }
      })
      .catch((error) => {
        audio.volume = 1;
        logAudio(`${nombre} no se pudo desbloquear`, error);

        if (esSonidoEventoBosque(nombre)) {
          logAudioEvento(`${nombre} fallo al desbloquear`, error);
        }
      });
  });

  Promise.allSettled(desbloqueos).then(() => {
    audioDesbloqueado = true;

    if (ambienteActual) {
      ambienteActual = "";
      actualizarAmbienteMision();
    }
  });
}

function reproducirMusicaPrologo() {
  pausarMusicaMenu();
  musicaPrologo.pause();
  musicaPrologo.currentTime = 0;
  musicaPrologo.volume = 0.25;
  musicaPrologo.play().catch((error) => {
    logAudio("musica del prologo bloqueada", error);
  });
}

function reproducirMusicaMenu() {
  if (document.hidden || !pantallaMenu.classList.contains('activa')
    || document.getElementById('selectorModosJuego')?.open
    || document.getElementById('mapaAventura')?.open) {
    pausarMusicaMenu();
    return;
  }
  if (!musicaMenu.paused) return;

  musicaMenu.play().catch((error) => {
    logAudio("melodía del menú bloqueada", error);
  });
}

function pausarMusicaMenu() {
  musicaMenu.pause();
}

function activarMusicaMenuPorInteraccion() {
  if (pantallaMenu.classList.contains("activa")) reproducirMusicaMenu();
}

document.addEventListener("pointerdown", activarMusicaMenuPorInteraccion, { once: true });
document.addEventListener("keydown", activarMusicaMenuPorInteraccion, { once: true });
document.addEventListener("visibilitychange", () => {
  sincronizarTemaCalamo();
  if (document.hidden) {
    pausarMusicaMenu();
    return;
  }

  if (
    pantallaMenu.classList.contains("activa")
    && !document.body.classList.contains("intro-pendiente")
  ) {
    reproducirMusicaMenu();
  }
});

function reproducirSonidoComenzarAventura() {
  sonidoComenzarAventura.currentTime = 0;
  sonidoComenzarAventura.play().catch((error) => {
    logAudio("sonido de comenzar aventura bloqueado", error);
  });
}

function reproducirSonidoSeleccionPersonaje() {
  sonidoSeleccionPersonaje.currentTime = 0;
  sonidoSeleccionPersonaje.play().catch((error) => {
    logAudio("sonido de selección de personaje bloqueado", error);
  });
}

function desvanecerMusicaPrologo(duracion) {
  if (musicaPrologo.paused || musicaPrologo.ended) {
    musicaPrologo.currentTime = 0;
    musicaPrologo.volume = 0.25;
    return Promise.resolve();
  }

  const volumenInicial = musicaPrologo.volume;
  const inicio = performance.now();

  return new Promise((resolve) => {
    const reducirVolumen = (ahora) => {
      if (saltoNarrativoSolicitado()) {
        musicaPrologo.pause();
        musicaPrologo.currentTime = 0;
        musicaPrologo.volume = 0.25;
        resolve();
        return;
      }

      const progreso = Math.min(
        Math.max((ahora - inicio) / duracion, 0),
        1,
      );
      musicaPrologo.volume = volumenInicial * (1 - progreso);

      if (progreso < 1) {
        requestAnimationFrame(reducirVolumen);
        return;
      }

      musicaPrologo.pause();
      musicaPrologo.currentTime = 0;
      musicaPrologo.volume = 0.25;
      resolve();
    };

    requestAnimationFrame(reducirVolumen);
  });
}

function detenerSonidos() {
  personajeImagen.classList.remove("llegada-bosque-preparada", "llegada-bosque-activa");
  ForestWildlife.stop();
  detenerTemaCalamo();
  detenerMusicaCinematica(musicaCinematicaFinalMundo4, 0.58);
  detenerMusicaCinematica(musicaMuralDragon, 0.58);
  detenerMusicaCinematica(musicaCaminaPortal, 0.62);
  detenerMusicaCinematica(musicaSegundoCristal, 0.52);
  detenerCicloCaminata();
  limpiarCinematicaSantuario();
  detenerPolvoImpacto();
  detenerAmbientePuente();
  detenerAmbienteCristal();
  detenerPortalMision();
  detenerAmbienteHojas();
  detenerBloqueoTronco();
  detenerTormenta();
  detenerNiebla();
  detenerMiradasLobos();
  detenerPresenciaBosque();
  detenerAranaBosque();
  detenerVientoArena();
  detenerVidaDesierto();
  detenerLlegadaDesiertoMision();
  detenerPersonajesNarrativosDesierto();
  detenerSonidosVersus();
  detenerEfectos();
  detenerAmbiente();
}

function detenerEfectos() {
  colaSonidos = [];

  Object.entries(sonidos).forEach(([nombre, sonido]) => {
    if (nombresAmbiente.has(nombre)) return;

    sonido.onended = null;
    sonido.pause();
    sonido.currentTime = 0;
  });
}

function detenerPolvoImpacto() {
  contenedorEscenario
    .querySelectorAll(".capa-polvo-impacto")
    .forEach((capa) => capa.remove());
}

function detenerAmbienteHojas() {
  secuenciaAmbienteHojas++;

  if (temporizadorRafagaHojas) {
    clearTimeout(temporizadorRafagaHojas);
    temporizadorRafagaHojas = null;
  }

  contenedorEscenario
    .querySelectorAll(".capa-hojas-viento")
    .forEach((capa) => capa.remove());
}

function detenerBloqueoTronco() {
  contenedorEscenario
    .querySelectorAll(".capa-tronco-bloqueo")
    .forEach((capa) => capa.remove());
}

function actualizarBloqueoTroncoMision() {
  detenerBloqueoTronco();

  if (escenarioActual !== 0 || misionActual !== 2) return;

  const capa = document.createElement("div");
  capa.className = "capa-tronco-bloqueo";
  capa.setAttribute("aria-hidden", "true");

  const sombra = document.createElement("span");
  sombra.className = "sombra-tronco-bloqueo";

  const tronco = document.createElement("img");
  tronco.className = "tronco-bloqueo";
  tronco.src = "assets/images/elementos/tronco-antiguo-caido-bosque.png";
  tronco.alt = "";

  const hojasImpacto = [
    ["-190px", "-82px", "-125deg", "0ms", 0],
    ["-132px", "-118px", "82deg", "45ms", 1],
    ["-74px", "-96px", "-70deg", "90ms", 0],
    ["-18px", "-132px", "145deg", "25ms", 1],
    ["52px", "-105px", "-110deg", "110ms", 0],
    ["116px", "-120px", "95deg", "60ms", 1],
    ["172px", "-78px", "160deg", "130ms", 0],
    ["224px", "-102px", "-85deg", "80ms", 1],
  ];

  capa.append(sombra, tronco);
  hojasImpacto.forEach(([x, y, rotacion, retraso, variante], indice) => {
    const hoja = document.createElement("img");
    hoja.className = "hoja-impacto-tronco";
    hoja.src = `assets/images/elementos/hoja-${variante + 1}.png`;
    hoja.alt = "";
    hoja.style.setProperty("--impacto-x", x);
    hoja.style.setProperty("--impacto-y", y);
    hoja.style.setProperty("--impacto-rotacion", rotacion);
    hoja.style.setProperty("--impacto-retraso", retraso);
    hoja.style.setProperty(
      "--impacto-escala",
      indice % 3 === 0 ? "0.78" : "0.58",
    );
    capa.appendChild(hoja);
  });

  contenedorEscenario.insertBefore(capa, personajeImagen);

  if (desafiosCompletados > 0 || prefiereReducirMovimiento.matches) {
    capa.classList.add("tronco-colocado");
    return;
  }

  const esperaSonidoNarrativo =
    historiaMisionPendiente && sonidoNarrativoPendiente === "ramas";

  if (!esperaSonidoNarrativo) {
    requestAnimationFrame(() => activarBloqueoTronco());
  }
}

function activarBloqueoTronco() {
  const capa = contenedorEscenario.querySelector(".capa-tronco-bloqueo");
  if (!capa || capa.classList.contains("tronco-activo")) return;

  capa.classList.remove("tronco-colocado");
  void capa.offsetWidth;
  capa.classList.add("tronco-activo");

  setTimeout(() => {
    if (!capa.isConnected || !capa.classList.contains("tronco-activo")) return;

    contenedorEscenario.classList.remove("temblor");
    void contenedorEscenario.offsetWidth;
    contenedorEscenario.classList.add("temblor");
    animarPolvoImpacto();
  }, 720);
}

function detenerVientoArena() {
  contenedorEscenario
    .querySelectorAll(".capa-viento-arena")
    .forEach((capa) => capa.remove());
}

function detenerVidaDesierto() {
  contenedorEscenario
    .querySelectorAll(".capa-vida-desierto")
    .forEach((capa) => capa.remove());
}

function detenerLlegadaDesiertoMision() {
  secuenciaLlegadaDesierto += 1;
  contenedorEscenario
    .querySelectorAll(".capa-llegada-desierto")
    .forEach((capa) => capa.remove());
  contenedorEscenario.classList.remove(
    "llegada-desierto-preparada",
    "llegada-desierto-activa",
  );
}

function actualizarLlegadaDesiertoMision() {
  detenerLlegadaDesiertoMision();

  const esLlegadaInicial =
    escenarioActual === 1 &&
    misionActual === 0 &&
    desafiosCompletados === 0;

  if (!esLlegadaInicial) return;

  const capa = document.createElement("div");
  const portal = document.createElement("span");
  const huellas = document.createElement("div");

  capa.className = "capa-llegada-desierto";
  capa.setAttribute("aria-hidden", "true");
  portal.className = "portal-llegada-desierto";
  huellas.className = "huellas-llegada-desierto";

  for (let indice = 0; indice < 7; indice++) {
    const huella = document.createElement("span");
    huella.style.setProperty("--indice-huella", indice);
    huella.style.setProperty(
      "--giro-huella",
      indice % 2 === 0 ? "-24deg" : "18deg",
    );
    huellas.appendChild(huella);
  }

  capa.append(portal, huellas);
  contenedorEscenario.insertBefore(capa, personajeImagen);
  contenedorEscenario.classList.add("llegada-desierto-preparada");
}

function activarLlegadaDesiertoMision() {
  const capa = contenedorEscenario.querySelector(".capa-llegada-desierto");
  if (!capa || !contenedorEscenario.classList.contains("llegada-desierto-preparada")) {
    return;
  }

  // Medir ambos centros evita depender de desplazamientos fijos en cada pantalla.
  const portal = capa.querySelector(".portal-llegada-desierto").getBoundingClientRect();
  const aren = personajeImagen.getBoundingClientRect();
  const escala = parseFloat(getComputedStyle(personajeImagen).scale) || 1;
  const origenX = (portal.left + portal.width / 2 - (aren.left + aren.width / 2)) / escala;
  const origenY = (portal.top + portal.height / 2 - (aren.bottom - aren.height * .34 / 2)) / escala;
  personajeImagen.style.setProperty("--salida-portal-x", `${origenX}px`);
  personajeImagen.style.setProperty("--salida-portal-y", `${origenY}px`);
  const secuencia = ++secuenciaLlegadaDesierto;
  contenedorEscenario.classList.remove("llegada-desierto-preparada");
  void contenedorEscenario.offsetWidth;
  contenedorEscenario.classList.add("llegada-desierto-activa");

  window.setTimeout(() => {
    if (secuencia !== secuenciaLlegadaDesierto) return;
    capa.remove();
    contenedorEscenario.classList.remove("llegada-desierto-activa");
  }, prefiereReducirMovimiento.matches ? 50 : 7600);
}

function detenerPersonajesNarrativosDesierto() {
  contenedorEscenario
    .querySelectorAll(".personaje-narrativo-desierto")
    .forEach((elemento) => elemento.remove());
}

function crearImagenNarrativaDesierto(src, clase, alt) {
  const imagen = document.createElement("img");
  imagen.className = `personaje-narrativo-desierto ${clase}`;
  imagen.src = src;
  imagen.alt = alt;
  imagen.decoding = "async";
  return imagen;
}

const misionesEmergenciaDevoradunas = new Set([3, 6, 8, 9]);

function activarEmergenciaDevoradunas() {
  if (
    escenarioActual !== 1 ||
    !misionesEmergenciaDevoradunas.has(misionActual)
  ) return;

  contenedorEscenario
    .querySelectorAll(
      ".devoradunas-entrada-arena, .arena-emergencia-devoradunas",
    )
    .forEach((elemento) => {
      elemento.classList.remove("emergencia-activa");
      void elemento.getBoundingClientRect();
      elemento.classList.add("emergencia-activa");
    });
}

function actualizarPersonajesNarrativosDesierto() {
  detenerPersonajesNarrativosDesierto();
  if (escenarioActual !== 1) return;

  if (misionActual >= 4) {
    const maguito = crearImagenNarrativaDesierto(
      "assets/images/personajes/versus/mago-base.png",
      misionActual === 4
        ? "maguito-desierto maguito-espejismo"
        : misionActual === 6
          ? "maguito-desierto maguito-corriendo"
          : "maguito-desierto",
      misionActual === 4
        ? "Zafir atrapado dentro de una prisión de espejismo"
        : "Zafir acompañando a Aren",
    );

    if (misionActual === 4) {
      const trampa = document.createElement("div");
      trampa.className = "personaje-narrativo-desierto trampa-espejismo-maguito";
      trampa.setAttribute("role", "img");
      trampa.setAttribute(
        "aria-label",
        "Zafir está encerrado dentro de una prisión de agua ilusoria",
      );

      for (let indice = 0; indice < 3; indice += 1) {
        const onda = document.createElement("span");
        onda.className = `onda-trampa-espejismo onda-trampa-${indice + 1}`;
        onda.setAttribute("aria-hidden", "true");
        trampa.appendChild(onda);
      }

      for (let indice = 0; indice < 2; indice += 1) {
        const aro = document.createElement("span");
        aro.className = `aro-prision-espejismo aro-prision-${indice + 1}`;
        aro.setAttribute("aria-hidden", "true");
        trampa.appendChild(aro);
      }

      trampa.appendChild(maguito);
      contenedorEscenario.appendChild(trampa);
    } else {
      contenedorEscenario.appendChild(maguito);
    }
  }

  const estadoEmergenciaDevoradunas =
    desafiosCompletados > 0
      ? "emergencia-finalizada"
      : "esperando-emergencia";

  const configuracionDevoradunas = {
    3: {
      src: "assets/images/personajes/aventura/devoradunas-emerge-v1.png",
      clase: `devoradunas-desierto devoradunas-emerge devoradunas-entrada-arena ${estadoEmergenciaDevoradunas}`,
      alt: "El Devoradunas emergiendo de la arena",
    },
    6: {
      src: "assets/images/personajes/aventura/devoradunas-persigue-v1.png",
      clase: `devoradunas-desierto devoradunas-persigue devoradunas-entrada-arena ${estadoEmergenciaDevoradunas}`,
      alt: "El Devoradunas persiguiendo a los viajeros",
    },
    8: {
      src: "assets/images/personajes/aventura/devoradunas-persigue-v1.png",
      clase: `devoradunas-desierto devoradunas-irrumpe devoradunas-entrada-arena ${estadoEmergenciaDevoradunas}`,
      alt: "El Devoradunas irrumpiendo en la Cámara del Sol",
    },
    9: {
      src: "assets/images/personajes/aventura/devoradunas-pacifico-v1.png",
      clase: `devoradunas-desierto devoradunas-pacifico devoradunas-entrada-arena ${estadoEmergenciaDevoradunas}`,
      alt: "El Devoradunas descansando en paz",
    },
  }[misionActual];

  if (configuracionDevoradunas) {
    const devoradunas = crearImagenNarrativaDesierto(
      configuracionDevoradunas.src,
      configuracionDevoradunas.clase,
      configuracionDevoradunas.alt,
    );
    const arenaEmergencia = document.createElement("span");
    arenaEmergencia.className =
      `personaje-narrativo-desierto arena-emergencia-devoradunas arena-emergencia-mision-${misionActual + 1}`;
    arenaEmergencia.setAttribute("aria-hidden", "true");
    contenedorEscenario.insertBefore(arenaEmergencia, personajeImagen);
    contenedorEscenario.insertBefore(devoradunas, personajeImagen);
  }

  if (misionActual === 9 && mundoDosCompletado) {
    const cristal = document.createElement("img");
    cristal.className = "personaje-narrativo-desierto cristal-dorado-desierto";
    cristal.src = "assets/images/elements/cristal-sabiduria-dorado-v2.png";
    cristal.alt = "Cristal Dorado del Desierto";
    contenedorEscenario.appendChild(cristal);
  }
}

function actualizarVientoArenaMision() {
  const configuracionViento = escenarioActual === 1
    ? configuracionesVientoDesierto[misionActual]
    : null;
  const capaExistente = contenedorEscenario.querySelector(
    ".capa-viento-arena",
  );

  if (!configuracionViento || prefiereReducirMovimiento.matches) {
    capaExistente?.remove();
    return;
  }

  // Keep the animation within a mission, but replace weather inherited from
  // the preceding scene when the player arrives through the normal walk.
  const claseMision = `viento-desierto-mision-${misionActual + 1}`;
  if (capaExistente?.classList.contains(claseMision)) return;
  capaExistente?.remove();

  const capa = document.createElement("div");
  const esMovil = window.matchMedia("(max-width: 600px)").matches;
  const cantidadParticulas = esMovil
    ? configuracionViento.particulasMovil
    : configuracionViento.particulasEscritorio;
  const tormentaDensa = configuracionViento.densa === true;

  capa.className =
    `capa-viento-arena viento-desierto-mision-${misionActual + 1} viento-desierto-${configuracionViento.tipo}`;
  capa.setAttribute("aria-hidden", "true");

  for (let indice = 0; indice < cantidadParticulas; indice++) {
    const particula = document.createElement("span");
    const tamano = 1 + Math.random() * 1.6;

    particula.className = "particula-arena";
    particula.style.setProperty("--y-arena", `${tormentaDensa ? 2 + Math.random() * 96 : 12 + Math.random() * 76}%`);
    particula.style.setProperty(
      "--duracion-arena",
      `${configuracionViento.duracionMinima + Math.random() * configuracionViento.variacionDuracion}s`,
    );
    particula.style.setProperty(
      "--retraso-arena",
      `${-Math.random() * 18}s`,
    );
    particula.style.setProperty(
      "--deriva-arena",
      `${tormentaDensa ? 10 + Math.random() * 26 : -8 + Math.random() * 16}px`,
    );
    particula.style.setProperty("--tamano-arena", `${tamano}px`);
    particula.style.setProperty(
      "--opacidad-arena",
      `${tormentaDensa ? 0.45 + Math.random() * 0.3 : 0.28 + Math.random() * 0.3}`,
    );
    capa.appendChild(particula);
  }

  contenedorEscenario.appendChild(capa);
}

const configuracionesVientoDesierto = Object.freeze({
  0: { tipo: "brisa", particulasMovil: 7, particulasEscritorio: 12, duracionMinima: 12, variacionDuracion: 8 },
  1: { tipo: "ventisca", densa: true, particulasMovil: 72, particulasEscritorio: 112, duracionMinima: 2.6, variacionDuracion: 2.2 },
  3: { tipo: "remolino", particulasMovil: 14, particulasEscritorio: 22, duracionMinima: 6, variacionDuracion: 4 },
  6: { tipo: "ventisca", particulasMovil: 16, particulasEscritorio: 26, duracionMinima: 4.8, variacionDuracion: 3.8 },
});

const configuracionesAvesDesierto = Object.freeze({
  0: { cantidad: 1, bandada: false },
  2: { cantidad: 4, bandada: true },
});
const cantidadesEscorpionesDesierto = Object.freeze({ 5: 2 });
const misionesLagartijaDesierto = new Set([7]);
const misionesPastoDesierto = new Set([0, 5, 7]);
const misionesCalorDesierto = new Set([0, 2, 3, 4, 5, 7]);

function crearAnimalAnimadoDesierto(clase, cuadros, alt) {
  const animal = document.createElement("span");
  animal.className = clase;
  animal.setAttribute("role", "img");
  animal.setAttribute("aria-label", alt);

  cuadros.forEach((src, indice) => {
    const imagen = document.createElement("img");
    imagen.className = `cuadro-fauna-desierto cuadro-fauna-${indice + 1}`;
    imagen.src = src;
    imagen.alt = "";
    imagen.decoding = "async";
    imagen.draggable = false;
    animal.appendChild(imagen);
  });

  return animal;
}

function actualizarVidaDesiertoMision() {
  detenerVidaDesierto();

  if (escenarioActual !== 1 || prefiereReducirMovimiento.matches) return;

  const capa = document.createElement("div");
  capa.className = "capa-vida-desierto";
  capa.setAttribute("aria-hidden", "true");

  if (misionesCalorDesierto.has(misionActual)) {
    const calor = document.createElement("span");
    calor.className = "espejismo-calor-desierto";
    capa.appendChild(calor);
  }

  const configuracionAves = configuracionesAvesDesierto[misionActual];
  if (configuracionAves) {
    const retrasoBandada = -Math.random() * 24;
    const alturaBandada = 9 + Math.random() * 7;
    const duracionBandada = 22 + Math.random() * 5;
    for (let indice = 0; indice < configuracionAves.cantidad; indice += 1) {
      const ave = crearAnimalAnimadoDesierto(
        `ave-desierto-ambiente${configuracionAves.bandada ? " ave-bandada-desierto" : " ave-desierto-ocasional"}`,
        [
          "assets/images/ambiente/desierto/halcon-alas-arriba.png",
          "assets/images/ambiente/desierto/halcon-alas-abajo.png",
        ],
        configuracionAves.bandada
          ? "Bandada de halcones cruzando a lo lejos"
          : "Halcón del desierto volando",
      );
      ave.style.setProperty(
        "--altura-ave",
        `${configuracionAves.bandada ? alturaBandada + indice * 2.2 : 12 + Math.random() * 8}%`,
      );
      ave.style.setProperty(
        "--duracion-ave",
        `${configuracionAves.bandada ? duracionBandada : 85 + Math.random() * 25}s`,
      );
      ave.style.setProperty(
        "--retraso-ave",
        `${configuracionAves.bandada ? retrasoBandada - indice * 0.65 : 12 + Math.random() * 13}s`,
      );
      ave.style.setProperty(
        "--escala-ave",
        `${configuracionAves.bandada ? 0.38 + indice * 0.045 : 0.76 + Math.random() * 0.25}`,
      );
      ave.style.setProperty("--retraso-aleteo", `${-Math.random() * 0.7}s`);
      capa.appendChild(ave);
    }
  }

  const cantidadEscorpiones = cantidadesEscorpionesDesierto[misionActual] || 0;
  if (cantidadEscorpiones > 0) {
    const retrasoPareja = -Math.random() * 25;
    for (let indice = 0; indice < cantidadEscorpiones; indice += 1) {
      const escorpion = crearAnimalAnimadoDesierto(
        `escorpion-desierto-ambiente${cantidadEscorpiones > 1 ? " pareja-escorpiones-desierto" : ""}`,
        [
          "assets/images/ambiente/desierto/alacran-camina-1.png",
          "assets/images/ambiente/desierto/alacran-camina-2.png",
        ],
        cantidadEscorpiones > 1
          ? "Pareja de alacranes caminando por la arena"
          : "Alacrán caminando por la arena",
      );
      escorpion.style.setProperty("--retraso-escorpion", `${retrasoPareja - indice * 0.85}s`);
      escorpion.style.setProperty("--altura-escorpion", `${1.2 + indice * 2.4}%`);
      escorpion.style.setProperty("--escala-escorpion", `${0.72 - indice * 0.08}`);
      capa.appendChild(escorpion);
    }
  }

  if (misionesLagartijaDesierto.has(misionActual)) {
    const lagartija = crearAnimalAnimadoDesierto(
      "lagartija-desierto-ambiente",
      [
        "assets/images/ambiente/desierto/lagartija-camina-1.png",
        "assets/images/ambiente/desierto/lagartija-camina-2.png",
        "assets/images/ambiente/desierto/lagartija-camina-3.png",
        "assets/images/ambiente/desierto/lagartija-camina-4.png",
      ],
      "Lagartija corriendo entre las dunas",
    );
    lagartija.style.setProperty("--retraso-lagartija", `${-Math.random() * 18}s`);
    capa.appendChild(lagartija);
  }

  if (misionesPastoDesierto.has(misionActual)) {
    const cantidadMatas = window.matchMedia("(max-width: 600px)").matches ? 1 : 2;
    for (let indice = 0; indice < cantidadMatas; indice += 1) {
      const pasto = document.createElement("img");
      pasto.className = "pasto-seco-desierto-ambiente";
      pasto.src = "assets/images/ambiente/desierto/pasto-seco-viento.png";
      pasto.alt = "";
      pasto.decoding = "async";
      pasto.draggable = false;
      pasto.style.setProperty("--posicion-pasto", `${indice === 0 ? 7 + Math.random() * 10 : 76 + Math.random() * 10}%`);
      pasto.style.setProperty("--escala-pasto", `${0.72 + Math.random() * 0.34}`);
      pasto.style.setProperty("--retraso-pasto", `${-Math.random() * 3}s`);
      capa.appendChild(pasto);
    }
  }

  if (capa.childElementCount > 0) {
    contenedorEscenario.insertBefore(capa, personajeImagen);
  }
}

async function liberarMaguitoDeTrampaEspejismo() {
  const trampa = contenedorEscenario.querySelector(
    ".trampa-espejismo-maguito",
  );
  if (!trampa) return;

  trampa.classList.add("liberandose");
  trampa.setAttribute(
    "aria-label",
    "La prisión de espejismo se rompe y Zafir queda libre",
  );

  await esperarPruebaBosque(prefiereReducirMovimiento.matches ? 250 : 1850);
  if (!trampa.isConnected) return;
  trampa.classList.add("liberada");
  await esperarPruebaBosque(prefiereReducirMovimiento.matches ? 100 : 650);
  if (!trampa.isConnected) return;
  await mostrarDialogoEnEscenario('zafir', [
    { nombre: 'Zafir', texto: 'zafirThanks' },
    { nombre: 'Aren', texto: 'arenWelcome' },
    { nombre: 'Zafir', texto: 'zafirIntroduction' },
  ]);
}

async function presentarConversacionNimbus() {
  if (escenarioActual !== 2 || misionActual !== 2 || desafiosCompletados !== 0) return;
  await mostrarDialogoEnEscenario('nimbus', [
    { nombre: 'Nimbus', texto: 'nimbusWarning' },
    { nombre: 'Aren', texto: 'arenPromise' },
    { nombre: 'Nimbus', texto: 'nimbusDoubt' },
  ]);
}

async function mostrarDialogoEnEscenario(encuentro, lineas) {
  const dialogo = document.createElement('dialog');
  dialogo.className = `dialogo-personajes dialogo-personajes-${encuentro}`;
  const burbuja = document.createElement('div');
  burbuja.className = 'burbuja-personaje';
  const nombre = document.createElement('strong');
  const texto = document.createElement('p');
  const continuar = document.createElement('button');
  continuar.type = 'button';
  const progreso = document.createElement('small');
  const pie = document.createElement('div');
  pie.className = 'burbuja-personaje-pie';
  pie.append(progreso, continuar);
  burbuja.append(nombre, texto, pie);
  dialogo.append(burbuja);
  dialogo.setAttribute('aria-labelledby', 'dialogo-personaje-nombre');
  dialogo.setAttribute('aria-describedby', 'dialogo-personaje-texto');
  nombre.id = 'dialogo-personaje-nombre';
  texto.id = 'dialogo-personaje-texto';
  texto.setAttribute('aria-live', 'polite');
  contenedorEscenario.appendChild(dialogo);
  const focoAnterior = document.activeElement;
  let indice = 0;
  const colocar = () => {
    const rect = contenedorEscenario.getBoundingClientRect();
    dialogo.style.left = `${rect.left}px`;
    dialogo.style.top = `${rect.top}px`;
    dialogo.style.width = `${rect.width}px`;
    dialogo.style.height = `${rect.height}px`;
  };
  const mostrarLinea = () => {
    const linea = lineas[indice];
    dialogo.dataset.hablante = linea.nombre === 'Aren' ? 'aren' : encuentro;
    nombre.textContent = linea.nombre;
    GameUI.text(texto, GameUI.key(`adventure.sceneDialogue.${linea.texto}`));
    GameUI.text(continuar, GameUI.key(`adventure.sceneDialogue.${indice === lineas.length - 1 ? 'finish' : 'continue'}`));
    progreso.textContent = `${indice + 1} / ${lineas.length}`;
  };
  const terminada = new Promise(resolve => {
    continuar.addEventListener('click', () => {
      if (indice === lineas.length - 1) resolve();
      else { indice += 1; mostrarLinea(); }
    });
    dialogo.addEventListener('cancel', evento => { evento.preventDefault(); resolve(); });
  });
  const tamano = new ResizeObserver(colocar);
  try {
    colocar();
    mostrarLinea();
    dialogo.showModal();
    continuar.focus({ preventScroll: true });
    tamano.observe(contenedorEscenario);
    window.addEventListener('resize', colocar);
    window.addEventListener('scroll', colocar, true);
    await terminada;
  } finally {
    tamano.disconnect();
    window.removeEventListener('resize', colocar);
    window.removeEventListener('scroll', colocar, true);
    dialogo.close();
    dialogo.remove();
    if (focoAnterior?.isConnected) focoAnterior.focus({ preventScroll: true });
  }
}

function detenerAmbientePuente() {
  contenedorEscenario
    .querySelectorAll(".capa-puente-antiguo")
    .forEach((capa) => capa.remove());
}

function detenerAmbienteCristal() {
  secuenciaAmbienteCristal++;

  if (temporizadorPulsoCristal) {
    clearTimeout(temporizadorPulsoCristal);
    temporizadorPulsoCristal = null;
  }

  contenedorEscenario
    .querySelectorAll(".capa-energia-cristal")
    .forEach((capa) => capa.remove());
}

function detenerAmbiente() {
  cancelarCrujidoPuente();

  nombresAmbiente.forEach((nombre) => {
    const ambiente = sonidos[nombre];
    ambiente.pause();
    ambiente.currentTime = 0;
  });

  ambienteActual = "";
}

function actualizarAmbienteMision() {
  const nuevoAmbiente =
    escenarioActual === 0 ? ambientesPorMision[misionActual] || "" : "";

  if (nuevoAmbiente === ambienteActual) {
    if (nuevoAmbiente === "ambientePuente") programarCrujidoPuente();
    return;
  }

  detenerAmbiente();

  if (!nuevoAmbiente) return;

  const ambiente = sonidos[nuevoAmbiente];
  ambienteActual = nuevoAmbiente;
  ambiente.loop =
    nuevoAmbiente === "bosqueProhibido" || nuevoAmbiente === "ambientePuente";
  ambiente.currentTime = 0;

  ambiente
    .play()
    .then(() => {
      logAudio(
        `${nuevoAmbiente} reproduciendo${ambiente.loop ? " en loop" : " una vez"}`,
      );

      if (nuevoAmbiente === "ambientePuente") programarCrujidoPuente();
    })
    .catch((error) => {
      logAudio(`${nuevoAmbiente} play bloqueado`, error);
    });
}

function programarCrujidoPuente() {
  if (temporizadorCrujidoPuente || ambienteActual !== "ambientePuente") return;

  const demora = 12000 + Math.random() * 18000;
  temporizadorCrujidoPuente = setTimeout(() => {
    temporizadorCrujidoPuente = null;

    if (ambienteActual !== "ambientePuente") return;

    reproducirEfectoAmbiental("crujidoPuente", animarCrujidoPuente);
    programarCrujidoPuente();
  }, demora);
}

function cancelarCrujidoPuente() {
  if (!temporizadorCrujidoPuente) return;

  clearTimeout(temporizadorCrujidoPuente);
  temporizadorCrujidoPuente = null;
}

function reproducirEfectoAmbiental(nombre, alReproducir = null) {
  const sonido = sonidos[nombre];
  if (!sonido) return;

  sonido.currentTime = 0;
  sonido
    .play()
    .then(() => alReproducir?.())
    .catch((error) => {
      logAudio(`${nombre} play bloqueado`, error);
    });
}

function animarCrujidoPuente() {
  if (escenarioActual !== 0 || misionActual !== 7) return;

  const capaPuente = contenedorEscenario.querySelector(".capa-puente-antiguo");
  if (!capaPuente || prefiereReducirMovimiento.matches) return;

  capaPuente.classList.remove("crujiendo");
  void capaPuente.offsetWidth;
  capaPuente.classList.add("crujiendo");

  capaPuente.addEventListener(
    "animationend",
    (evento) => {
      if (evento.target === capaPuente) capaPuente.classList.remove("crujiendo");
    },
    { once: true },
  );
}

function reproducirSonido(nombre) {
  const sonido = sonidos[nombre];
  const esEvento = esSonidoEventoBosque(nombre);

  if (esEvento) {
    logAudioEvento(`intento reproducir ${nombre}`, {
      existeEnSonidos: Boolean(sonido),
      audioDesbloqueado,
    });
  }

  if (!sonido) {
    if (esEvento) {
      logAudioEvento(`${nombre} no existe en sonidos`);
    }

    return;
  }

  detenerEfectos();
  sonido.currentTime = 0;

  if (esEvento) {
    logAudioEvento(`${nombre} ejecutando play()`, {
      readyState: sonido.readyState,
      networkState: sonido.networkState,
      src: sonido.currentSrc || sonido.src,
    });
  }

  sonido
    .play()
    .then(() => {
      logAudio(`${nombre} reproduciendo`, {
        audioDesbloqueado,
        readyState: sonido.readyState,
        networkState: sonido.networkState,
      });

      if (esEvento) {
        logAudioEvento(`${nombre} play() ejecutado correctamente`, {
          readyState: sonido.readyState,
          networkState: sonido.networkState,
        });
      }
    })
    .catch((error) => {
      // Algunos navegadores bloquean audio hasta la primera interaccion.
      logAudio(`${nombre} play bloqueado`, {
        audioDesbloqueado,
        readyState: sonido.readyState,
        networkState: sonido.networkState,
        error: sonido.error,
      });

      if (esEvento) {
        logAudioEvento(`${nombre} play() fallo`, {
          audioDesbloqueado,
          readyState: sonido.readyState,
          networkState: sonido.networkState,
          mediaError: sonido.error,
          playError: error,
        });
      }
    });
}

function detenerSonido(nombre) {
  const sonido = sonidos[nombre];
  if (!sonido) return;

  sonido.onended = null;
  sonido.pause();
  sonido.currentTime = 0;
}

function desvanecerSonido(nombre, duracion) {
  const sonido = sonidos[nombre];

  if (!sonido || sonido.paused || sonido.ended) {
    if (sonido) sonido.volume = 1;
    return Promise.resolve();
  }

  const volumenInicial = sonido.volume;
  const inicio = performance.now();

  return new Promise((resolve) => {
    const reducirVolumen = (ahora) => {
      if (saltoNarrativoSolicitado()) {
        detenerSonido(nombre);
        sonido.volume = 1;
        resolve();
        return;
      }

      const progreso = Math.min(
        Math.max((ahora - inicio) / duracion, 0),
        1,
      );
      sonido.volume = volumenInicial * (1 - progreso);

      if (progreso < 1 && !sonido.paused && !sonido.ended) {
        requestAnimationFrame(reducirVolumen);
        return;
      }

      detenerSonido(nombre);
      sonido.volume = 1;
      resolve();
    };

    requestAnimationFrame(reducirVolumen);
  });
}

function reproducirSecuenciaSonidos(nombres) {
  colaSonidos = [...nombres];
  detenerEfectos();
  colaSonidos = [...nombres];
  reproducirSiguienteSonido();
}

function reproducirSiguienteSonido() {
  const nombre = colaSonidos.shift();
  const sonido = sonidos[nombre];

  if (!sonido) return;

  sonido.currentTime = 0;
  sonido.onended = reproducirSiguienteSonido;
  sonido
    .play()
    .then(() => {
      logAudio(`${nombre} reproduciendo en secuencia`, {
        audioDesbloqueado,
        readyState: sonido.readyState,
        networkState: sonido.networkState,
      });
    })
    .catch((error) => {
      logAudio(`${nombre} play de secuencia bloqueado`, {
        audioDesbloqueado,
        readyState: sonido.readyState,
        networkState: sonido.networkState,
        error,
      });
      reproducirSiguienteSonido();
    });
}

function animarPersonajeTemporal(claseAnimacion) {
  personajeImagen.classList.remove(...clasesAnimacionExplorador);
  void personajeImagen.offsetWidth;
  personajeImagen.classList.add(claseAnimacion);

  personajeImagen.addEventListener(
    "animationend",
    () => {
      personajeImagen.classList.remove(claseAnimacion);
    },
    { once: true },
  );
}

function reproducirEntradaNarrativaMision() {
  const sonido = sonidoNarrativoPendiente;
  sonidoNarrativoPendiente = "";
  if (!sonido) return;
  if (sonido === "piedra") animarImpactoPiedra();
  if (sonido === "ramas") activarBloqueoTronco();
  reproducirSonido(sonido);
}

function animarImpactoPiedra() {
  contenedorEscenario.classList.remove("temblor");

  if (prefiereReducirMovimiento.matches) return;

  void contenedorEscenario.offsetWidth;
  contenedorEscenario.classList.add("temblor");
  animarPolvoImpacto();

  const finalizarTemblor = (evento) => {
    if (
      evento.target !== contenedorEscenario ||
      evento.animationName !== "temblorEscenario"
    ) {
      return;
    }

    contenedorEscenario.classList.remove("temblor");
    contenedorEscenario.removeEventListener("animationend", finalizarTemblor);
  };

  contenedorEscenario.addEventListener("animationend", finalizarTemblor);
}

function animarPolvoImpacto() {
  detenerPolvoImpacto();

  const capaPolvo = document.createElement("div");
  capaPolvo.className = "capa-polvo-impacto";
  capaPolvo.setAttribute("aria-hidden", "true");

  const nubes = [
    { x: "-155px", y: "-24px", escala: 1.25, retraso: "40ms" },
    { x: "-105px", y: "-48px", escala: 0.95, retraso: "90ms" },
    { x: "-52px", y: "-38px", escala: 1.15, retraso: "20ms" },
    { x: "18px", y: "-54px", escala: 1.05, retraso: "75ms" },
    { x: "78px", y: "-35px", escala: 1.2, retraso: "35ms" },
    { x: "132px", y: "-46px", escala: 0.9, retraso: "105ms" },
    { x: "175px", y: "-20px", escala: 1.15, retraso: "55ms" },
  ];

  nubes.forEach(({ x, y, escala, retraso }) => {
    const nube = document.createElement("span");
    nube.className = "nube-polvo";
    nube.style.setProperty("--desplazamiento-x", x);
    nube.style.setProperty("--desplazamiento-y", y);
    nube.style.setProperty("--escala-polvo", escala);
    nube.style.setProperty("--retraso-polvo", retraso);
    capaPolvo.appendChild(nube);
  });

  contenedorEscenario.appendChild(capaPolvo);

  let temporizadorLimpieza;
  const eliminarPolvo = (evento) => {
    if (
      evento &&
      (evento.target !== capaPolvo ||
        evento.animationName !== "completarPolvoImpacto")
    ) {
      return;
    }

    clearTimeout(temporizadorLimpieza);
    capaPolvo.removeEventListener("animationend", eliminarPolvo);
    capaPolvo.remove();
  };

  capaPolvo.addEventListener("animationend", eliminarPolvo);
  temporizadorLimpieza = setTimeout(eliminarPolvo, 1500);
}

function obtenerEstadoBaseExplorador(
  escenario = escenarioActual,
  mision = misionActual,
) {
  const estadoConfigurado =
    estadosExploradorPorEscenario[escenario]?.[mision];

  if (estadoConfigurado) return estadoConfigurado;

  if (mision <= 1) return "feliz";

  if (mision <= 3) return "nervioso";

  if (mision <= 5) return "preocupado";

  if (escenario === 0 && mision <= 9) return "feliz";

  return "triste";
}

function volverEstadoBaseExplorador() {
  cambiarPersonaje(obtenerEstadoBaseExplorador());
}

function cancelarRetornoEstadoBaseExplorador() {
  secuenciaReaccionExplorador++;

  if (!temporizadorReaccionExplorador) return;

  clearTimeout(temporizadorReaccionExplorador);
  temporizadorReaccionExplorador = null;
}

async function mostrarReaccionExplorador(estado, claseAnimacion = "") {
  cancelarRetornoEstadoBaseExplorador();
  const secuenciaActual = secuenciaReaccionExplorador;

  await cargarImagenExplorador(estado);

  if (secuenciaActual !== secuenciaReaccionExplorador) return;

  cambiarPersonaje(estado);

  if (claseAnimacion) {
    animarPersonajeTemporal(claseAnimacion);
  }

  temporizadorReaccionExplorador = setTimeout(() => {
    volverEstadoBaseExplorador();
    temporizadorReaccionExplorador = null;
  }, duracionReaccionExplorador);
}

function esSonidoEventoBosque(nombre) {
  return sonidosEventoBosque.has(nombre);
}

function logAudio(mensaje, detalle = "") {
  if (!debugAudio) return;

  console.log(`[audio] ${mensaje}`, detalle);
}

function logAudioEvento(mensaje, detalle = "") {
  if (!debugAudio) return;

  console.log(`[audio-evento] ${mensaje}`, detalle);
}

async function iniciarMisionAventura({ presentarMision = false, reiniciarIntento = false } = {}) {
  if (presentarMision && desafiosCompletados === 0) {
    historiaMisionPendiente = true;
    sonidoNarrativoPendiente = escenarioActual === 0 ? sonidosNarrativosPorMision[misionActual] || "" : "";
  }
  await globalThis.AdventureOnline?.flush();
  if (reiniciarIntento && !modoPruebasActivo && desafiosCompletados === 0) {
    // An explicit restart is a new run. Continuing a saved word takes the normal path below.
    await AdventureRewards.recover().catch(() => {});
    await AdventureRewards.cancel();
    globalThis.AdventureOnline?.clear();
    // Retire every old word in this run, including a later phase interrupted previously.
    // This only uses the existing local word lifecycle; inventory and refill stay on the server.
    for (const idioma of ["es", "en", "pt-BR"]) {
      for (let fase = 0; fase < obtenerCantidadDesafiosMision(); fase++) {
        const slot = [escenarioActual, misionActual, fase, idioma, Boolean(globalThis.AventuraMapa?.repeticion)].join(':');
        globalThis.AdventureHints?.restore(slot);
        globalThis.AdventureHints?.abandon();
      }
    }
  }
  iniciarContextoPalabras("adventure");
  const slotAyuda=[escenarioActual,misionActual,desafiosCompletados,contextoPalabrasCombate.language,Boolean(globalThis.AventuraMapa?.repeticion)].join(':');
  let guardadaAyuda=null;
  if(!modoPruebasActivo&&!globalThis.AdventureAccountV2?.installed){try{guardadaAyuda=globalThis.AdventureHints?.restore(slotAyuda);if(guardadaAyuda?.finished)guardadaAyuda=null;}catch{}}
  const ayudaOnlineVigente=guardadaAyuda&&!guardadaAyuda.localOnly&&guardadaAyuda.attemptId===globalThis.AdventureOnline?.view()?.attemptId
    &&globalThis.AdventureOnline?.handles(escenarioActual,misionActual,'word');
  if(guardadaAyuda&&!ayudaOnlineVigente){globalThis.AdventureOnline?.clear();try{globalThis.AdventureHints?.localOnly();}catch{globalThis.AdventureHints?.disable();}}
  let intentoOnline;
  if(!guardadaAyuda&&!modoPruebasActivo&&(desafiosCompletados===0||globalThis.AdventureAccountV2?.installed&&!globalThis.AdventureOnline?.view()))intentoOnline=await AdventureRewards.begin(escenarioActual,misionActual).catch(()=>{});
  if(modoPruebasActivo)globalThis.AdventureOnline?.clear();
  const desafioOnline=(!guardadaAyuda||ayudaOnlineVigente)&&!modoPruebasActivo?await globalThis.AdventureOnline?.prepare(intentoOnline,escenarioActual,misionActual,desafiosCompletados,contextoPalabrasCombate.language,prefiereReducirMovimiento.matches):null;
  ocultarMensajeDesafioSuperado();
  detenerPolvoImpacto();
  detenerAmbientePuente();
  detenerAmbienteCristal();
  detenerAmbienteHojas();
  detenerTormenta();
  detenerEfectos();
  await precargarRecursosCriticosMision();
  actualizarAmbienteMision();

  desafioActual = desafiosCompletados + 1;
  actualizarControlesDev();

  actualizarCabeceraMision();

  const pruebaEspecial = obtenerPruebaEspecialBosquePendiente();
  const dueloAventura = obtenerDueloAventuraPendiente();
  const finalMundoCuatroCompletado =
    escenarioActual === 3 && misionActual === 9 && mundoCuatroCompletado;
  const cierreAzrak = escenarioActual === 4 && misionActual === 9
    && ["traicion", "final", "completo"].includes(estadoFinalAzrak);
  const sinPalabraNormal = Boolean(
    pruebaEspecial || dueloAventura || finalMundoCuatroCompletado || cierreAzrak,
  );
  const palabraSeleccionada = sinPalabraNormal ? null : guardadaAyuda ? {palabra:guardadaAyuda.word,pista:guardadaAyuda.hint} : obtenerPalabraAleatoria();

  palabraSecreta = motorDePalabras().reglas.display(palabraSeleccionada?.palabra || "");

  pistaActual = palabraSeleccionada?.pista || "";
  if(desafioOnline?.kind==='word'){
    palabraSecreta=desafioOnline.mask.map(l=>l||'_').join('');pistaActual=desafioOnline.hint;
  }

  letrasElegidas = desafioOnline?.kind==='word' ? [...desafioOnline.letters] : guardadaAyuda ? [...new Set([...guardadaAyuda.letters,...(guardadaAyuda.revealed||[])])] : [];
  intentos = desafioOnline?.kind==='word' ? 6-desafioOnline.errors : guardadaAyuda ? 6-guardadaAyuda.errors : 6;
  if(!sinPalabraNormal&&!modoPruebasActivo){
    const bancoAyuda=obtenerBancoPalabrasAventura();
    const entradaAyuda=desafioOnline?.kind==='word'?bancoAyuda.find(p=>p.pista===desafioOnline.hint):palabraSeleccionada;
    try{globalThis.AdventureHints?.start(slotAyuda,{world:escenarioActual,mission:misionActual,phase:desafiosCompletados,
      language:contextoPalabrasCombate.language,wordId:bancoAyuda.indexOf(entradaAyuda),word:entradaAyuda?.palabra||palabraSecreta,
      hint:pistaActual,attemptId:desafioOnline?.attemptId||null});}catch{globalThis.AdventureHints?.disable(); /* Story stays playable without paid help. */ }
  }
  cancelarRetornoEstadoBaseExplorador();

  actualizarVidas();
  personaje.textContent = "😄";
  actualizarEscenaPorMision();
  await Promise.all([
    esperarCargaFondoEscenario(),
    esperarCargaImagen(personajeImagen),
  ]);
  actualizarAmbientePuenteMision();
  actualizarAmbienteCristalMision();
  actualizarPortalMision();
  actualizarAmbienteHojasMision();
  actualizarTormentaMision();
  actualizarNieblaMision();
  actualizarMiradasLobosMision();
  actualizarPresenciaBosqueMision();
  actualizarAranaBosqueMision();
  mensajePersonaje.textContent = "";
  mensajePersonaje.classList.remove("oculto");
  teclado.innerHTML = "";
  textoPista.classList.add("oculto");
  textoPista.textContent = "";
  btnPista.disabled = sinPalabraNormal;
  btnSiguiente.classList.add("oculto");

  palabraOculta.classList.toggle("oculto", sinPalabraNormal);
  btnPista.classList.toggle("oculto", sinPalabraNormal);
  teclado.classList.toggle("oculto", sinPalabraNormal);

  if (!pruebaEspecial) {
    mostrarPalabra();
    crearTeclado();
    if (desafioOnline?.kind === 'word') sincronizarPalabraAventuraOnline(desafioOnline);
    else teclado.querySelectorAll('.letra').forEach(b=>{if(letrasElegidas.includes(b.textContent)){b.disabled=true;b.classList.add(motorDePalabras().obtenerClavePalabra(palabraSecreta).includes(b.textContent)?'correcta':'incorrecta');}});
    actualizarAyudasAventura();
    void refrescarSaldoPistasAventura();
  }
  const portalFinalizado =
    escenarioActual === 0 && misionActual === 9 && portalAbierto;
  pantallaJuego.classList.toggle("portal-finalizado", portalFinalizado);

  if (portalFinalizado) {
    bloquearTeclado();
    btnPista.disabled = true;
    mensajePersonaje.textContent = "El Portal de los Mundos está abierto.";
  }

  mostrarPantalla(pantallaJuego);
  programarPrecargaRecursosSecundarios();

  if (cierreAzrak) {
    await continuarFinalMundoCinco();
    return;
  }

  if (finalMundoCuatroCompletado) {
    bloquearTeclado();
    btnPista.disabled = true;
    btnSiguiente.textContent = "🔥 Entrar al Reino de Azrak";
    btnSiguiente.classList.remove("oculto");
    mensajePersonaje.textContent =
      "🔥 Los cuatro cristales mantienen abierta la grieta hacia el reino final de Azrak.";
    return Promise.resolve();
  }

  if (pruebaEspecial) {
    mensajePersonaje.textContent = escenarioActual === 4
      ? "Los mecanismos de Azrak protegen el camino al trono."
      : escenarioActual === 3
      ? "El hielo antiguo preparó una prueba para revelar el camino hacia Nivor."
      : escenarioActual === 2
        ? "Las Cumbres prepararon una prueba especial para dominar el viento."
      : escenarioActual === 1
        ? "El desierto preparó una prueba especial para revelar el camino."
        : "El bosque preparó una prueba especial para abrir el camino.";
    abrirPruebaEspecialBosque(pruebaEspecial);
    return Promise.resolve();
  }

  if (dueloAventura) {
    mensajePersonaje.textContent = dueloAventura === "calamo_desierto"
      ? "Cálamo robó las palabras del mapa. Vencelo para recuperar el camino al templo."
      : dueloAventura === "kairos_bosque"
      ? "Kairós detuvo el tiempo en el sendero. Demostrá que podés seguir adelante."
      : dueloAventura === "shadow_primero"
      ? "Shadow te cierra el paso frente a la torre. Vencelo para continuar."
      : dueloAventura === "shadow_final"
      ? "Shadow protege el último umbral. Tu próxima batalla será contra Azrak."
      : dueloAventura === "azrak_final"
        ? "Azrak te espera. Los guardianes cuentan con vos."
      : dueloAventura === "guardiana"
      ? "La Guardiana del Bosque espera frente al portal apagado."
      : dueloAventura === "mago_desierto"
        ? "Zafir te espera para la prueba final del Cristal Dorado."
      : dueloAventura === "nimbus_cumbres"
          ? "Nimbus te espera para el juramento final del Cristal Celeste."
          : dueloAventura === "nivor_glacial"
            ? "Nivor desciende sobre la arena. No habrá acertijos: esta vez deberás enfrentarlo."
            : dueloAventura === "nivor_cero_absoluto"
              ? "Nivor convoca el Cero Absoluto. La verdad se decidirá en una última batalla."
          : "El Guardián de la Luna te desafía a demostrar tu valor.";
    if (presentarMision) await presentarInicioMision();
    requestAnimationFrame(() => void presentarDueloAventura(dueloAventura));
    return Promise.resolve();
  }

  if (portalFinalizado) {
    requestAnimationFrame(() => {
      void reanudarCinematicaFinalPortal();
    });
  }

  if (presentarMision) {
    return presentarInicioMision();
  }

  return Promise.resolve();
}

function otorgarRecompensaMision(){
  if(modoPruebasActivo)return;
  const mundo=escenarioActual,mision=misionActual;
  void Promise.resolve(globalThis.AdventureOnline?.flush()).then(()=>AdventureRewards.complete(mundo,mision)).catch(()=>{});
}
function avanzarMision() {
  desafiosCompletados++;

  if (desafiosCompletados < obtenerCantidadDesafiosMision()) {
    historiaMisionPendiente = false;
    return "";
  }

  desafiosCompletados = 0;
  palabrasUsadasEnMision = [];
  historiaMisionPendiente = true;
  detenerAmbiente();
  detenerAmbientePuente();
  detenerAmbienteCristal();
  detenerPortalMision();
  detenerAmbienteHojas();
  detenerTormenta();
  detenerNiebla();
  detenerMiradasLobos();
  detenerPresenciaBosque();
  detenerAranaBosque();

  otorgarRecompensaMision();
  if (globalThis.AventuraMapa?.repeticion) {
    AventuraMapa.repeticion.completa = true;
    historiaMisionPendiente = false;
    return "";
  }

  misionActual++;
  mensajePersonaje.textContent = "🏆 ¡Misión completada!";
  let sonidoNarrativo =
    escenarioActual === 0 ? sonidosNarrativosPorMision[misionActual] || "" : "";

  if (misionActual >= obtenerCantidadMisiones(escenarioActual)) {
    misionActual = 0;
    sonidoNarrativo = "";

    escenarioActual++;

    if (!modoPruebasActivo) {
      maximoEscenarioDesbloqueado = Math.max(
        maximoEscenarioDesbloqueado,
        Math.min(escenarioActual, aventura.length - 1),
      );
    }

    if (escenarioActual >= aventura.length) {
      escenarioActual = 0;

      mensajePersonaje.textContent = "🏆 ¡Completaste toda la aventura!";

      return "";
    }

    mensajePersonaje.textContent = `🔓 Nuevo escenario desbloqueado: ${aventura[escenarioActual].nombre}`;
  }

  return sonidoNarrativo;
}

function actualizarJugador() {
  textoMonedas.textContent = `🪙 ${monedas}`;

  const xpGeneral=globalThis.PlayerXP?.read();
  textoXP.textContent=xpGeneral?`⭐ ${xpGeneral.total} XP`:'⭐ XP · —';
  textoXP.title=xpGeneral?PlayerXP.text('heading')+' · '+PlayerXP.text('level',{n:xpGeneral.level}):globalThis.PlayerXP?.text('connect')||'';
  textoXP.setAttribute('aria-label',textoXP.title+' · '+textoXP.textContent);
  textoXP.dataset.xpSource=xpGeneral?'server':'unavailable';

  textoCristales.textContent = `💎 ${cristalesObtenidos}`;
  actualizarPanelCristales();
}

window.addEventListener('player-xp-updated',actualizarJugador);
window.addEventListener('wallet-session-ended',actualizarJugador);
globalThis.I18n?.subscribe(actualizarJugador);

function actualizarPanelCristales() {
  const unionObtenida = estadoFinalAzrak === "completo";
  document.getElementById("ranuraCristalAzrak").classList.toggle("bloqueada", !unionObtenida);
  document.getElementById("ranuraCristalAzrak").classList.toggle("obtenida", unionObtenida);
  document.getElementById("ranuraCristalAzrak").setAttribute("aria-label", unionObtenida ? "Cristal de la Unión obtenido" : "Cristal de la Unión bloqueado");
  document.getElementById("cristalPanelAzrak").classList.toggle("oculto", !unionObtenida);
  const cristalBosqueObtenido = cristalesObtenidos > 0;
  const cristalDesiertoObtenido = cristalesObtenidos > 1;
  const cristalCumbresObtenido = cristalesObtenidos > 2;
  const cristalHieloObtenido = cristalesObtenidos > 3;

  cristalPanelBosque.classList.toggle("oculto", !cristalBosqueObtenido);
  ranuraCristalBosque.classList.toggle("obtenida", cristalBosqueObtenido);
  ranuraCristalBosque.setAttribute(
    "aria-label",
    cristalBosqueObtenido
      ? "Cristal del Bosque Encantado obtenido"
      : "Espacio del Cristal del Bosque Encantado vacío",
  );
  cristalPanelDesierto.classList.toggle("oculto", !cristalDesiertoObtenido);
  ranuraCristalDesierto.classList.toggle("obtenida", cristalDesiertoObtenido);
  ranuraCristalDesierto.classList.toggle("bloqueada", !cristalDesiertoObtenido);
  ranuraCristalDesierto.setAttribute(
    "aria-label",
    cristalDesiertoObtenido
      ? "Cristal Dorado del Desierto obtenido"
      : "Cristal Dorado del Desierto bloqueado",
  );
  cristalPanelCumbres?.classList.toggle("oculto", !cristalCumbresObtenido);
  ranuraCristalCumbres?.classList.toggle("obtenida", cristalCumbresObtenido);
  ranuraCristalCumbres?.classList.toggle("bloqueada", !cristalCumbresObtenido);
  ranuraCristalCumbres?.setAttribute(
    "aria-label",
    cristalCumbresObtenido
      ? "Cristal Celeste de Cumbres Celestes obtenido"
      : "Cristal Celeste de Cumbres Celestes bloqueado",
  );
  cristalPanelHielo?.classList.toggle("oculto", !cristalHieloObtenido);
  ranuraCristalHielo?.classList.toggle("obtenida", cristalHieloObtenido);
  ranuraCristalHielo?.classList.toggle("bloqueada", !cristalHieloObtenido);
  ranuraCristalHielo?.setAttribute(
    "aria-label",
    cristalHieloObtenido
      ? "Cristal Glacial Violeta del Reino del Invierno Eterno obtenido"
      : "Cristal Glacial Violeta del Reino del Invierno Eterno bloqueado",
  );
}

function guardarProgreso() {
  if (modoPruebasActivo || globalThis.AventuraMapa?.repeticion) return;

  const progreso = {
    historialPalabrasAventura,
    versionHistorialPalabras: 1,
    historialPalabrasPorIdioma: {...historialPalabrasPorIdioma, es: WordGameplay.encodeHistory(historialPalabrasAventura, aventura)},
    escenarioActual,
    misionActual,
    desafioActual,
    desafiosCompletados,
    monedas,
    currencyVersion: 2,
    experiencia,
    cristalesObtenidos,
    muralSantuarioCompletado,
    portalAbierto,
    mundoDosCompletado,
    mundoTresCompletado,
    mundoCuatroCompletado,
    estadoFinalAzrak,
    primerDueloNivorCompletado,
    estadoPrimerEncuentroShadow,
    estadoPruebaKairos,
    estadoEncuentroCalamo,
    hombreLoboDescubierto,
    maximoEscenarioDesbloqueado,
  };

  if(globalThis.AdventureAccountV2?.installed){AdventureAccountV2.capture(progreso);actualizarMenuPrincipal();return;}
  localStorage.setItem("progresoAventuraGA", JSON.stringify(progreso));
  globalThis.PlayerAvatar?.desbloquear(progreso);

  actualizarMenuPrincipal();
}

function cargarProgreso() {
  if(globalThis.AdventureAccountV2?.installed){aplicarProgresoCuentaV2();return;}
  historialPalabrasAventura = {};
  historialPalabrasPorIdioma = {};
  const progresoGuardado = leerProgresoAventuraV2();

  if (!progresoGuardado) {
    maximoEscenarioDesbloqueado = 0;
    actualizarMenuPrincipal();
    return;
  }

  let progreso;

  try {
    progreso = JSON.parse(progresoGuardado);
  } catch {
    localStorage.removeItem("progresoAventuraGA");
    maximoEscenarioDesbloqueado = 0;
    actualizarMenuPrincipal();
    return;
  }

  historialPalabrasPorIdioma = progreso.versionHistorialPalabras === 1 && progreso.historialPalabrasPorIdioma && typeof progreso.historialPalabrasPorIdioma === 'object' && !Array.isArray(progreso.historialPalabrasPorIdioma)
    ? {...progreso.historialPalabrasPorIdioma} : {};
  const historialEspanol = WordGameplay.decodeHistory(historialPalabrasPorIdioma.es, aventura) ?? progreso.historialPalabrasAventura;
  escenarioActual = progreso.escenarioActual ?? 0;
  for (let mundo = 0; mundo < aventura.length; mundo++) {
    const anterior = historialEspanol?.[mundo];
    if (!anterior || typeof anterior !== "object") continue;
    const validas = new Set(aventura[mundo].palabras.map(item => item.palabra));
    const limpiar = lista => Array.isArray(lista)
      ? [...new Set(lista.filter(palabra => validas.has(palabra)))] : [];
    historialPalabrasAventura[mundo] = {
      usadas: limpiar(anterior.usadas),
      mision: Number.isInteger(anterior.mision) ? anterior.mision : -1,
      enMision: limpiar(anterior.enMision),
    };
  }
  misionActual = progreso.misionActual ?? 0;
  desafiosCompletados =
    progreso.desafiosCompletados ??
    Math.max((progreso.desafioActual ?? 1) - 1, 0);
  escenarioActual = Math.min(Math.max(escenarioActual, 0), aventura.length - 1);
  misionActual = Math.max(misionActual, 0);
  desafiosCompletados = Math.min(
    Math.max(desafiosCompletados, 0),
    obtenerCantidadDesafiosMision() - 1,
  );
  desafioActual = desafiosCompletados + 1;
  monedas = typeof saldoTiendaOMonedas === 'function' ? saldoTiendaOMonedas(progreso.monedas ?? 0) : progreso.monedas ?? 0;
  experiencia = progreso.experiencia ?? 0;
  cristalesObtenidos = Math.min(
    Math.max(progreso.cristalesObtenidos ?? 0, 0),
    5,
  );
  muralSantuarioCompletado =
    progreso.muralSantuarioCompletado === true || cristalesObtenidos > 0;
  portalAbierto = progreso.portalAbierto === true;
  mundoDosCompletado =
    progreso.mundoDosCompletado === true || cristalesObtenidos > 1;
  mundoTresCompletado =
    progreso.mundoTresCompletado === true || cristalesObtenidos > 2;
  mundoCuatroCompletado =
    progreso.mundoCuatroCompletado === true || cristalesObtenidos > 3;
  estadoFinalAzrak = ["shadow", "traicion", "azrak", "final", "completo"].includes(progreso.estadoFinalAzrak)
    ? progreso.estadoFinalAzrak : "shadow";
  estadoPrimerEncuentroShadow = AzrakWorld.shadowEncounterState(escenarioActual, misionActual, progreso.estadoPrimerEncuentroShadow);
  primerDueloNivorCompletado =
    progreso.primerDueloNivorCompletado === true
    || mundoCuatroCompletado
    || (escenarioActual === 3 && misionActual > 5);
  hombreLoboDescubierto = progreso.hombreLoboDescubierto === true
    || escenarioActual > 0
    || (escenarioActual === 0 && misionActual > 5);
  estadoEncuentroCalamo = escenarioActual > 1 || (escenarioActual === 1 && misionActual > 5)
    ? "completo" : progreso.estadoEncuentroCalamo === "huida" ? "huida" : "pendiente";
  estadoPruebaKairos = escenarioActual > 0 || misionActual > 1
    ? "completo" : progreso.estadoPruebaKairos === "informe" ? "informe" : "pendiente";
  maximoEscenarioDesbloqueado = Math.min(
    Math.max(
      progreso.maximoEscenarioDesbloqueado ?? escenarioActual,
      escenarioActual,
      0,
    ),
    aventura.length - 1,
  );

  // Migra partidas anteriores que ya habían llegado al Mundo 2 antes de que
  // existiera el sistema de personajes desbloqueables.
  if (escenarioActual >= 1 || maximoEscenarioDesbloqueado >= 1) {
    guardarDesbloqueoGuardiana();
  }
  if (mundoDosCompletado) {
    guardarDesbloqueoMago();
  }
  if (mundoTresCompletado) {
    guardarDesbloqueoNimbus();
  }
  if (mundoCuatroCompletado) {
    guardarDesbloqueoNivor();
  }

  if (estadoFinalAzrak === "completo") guardarDesbloqueoAzrak();

  actualizarJugador();
  actualizarMenuPrincipal();
}

function actualizarMenuPrincipal() {
  const progresoGuardado = leerProgresoAventuraV2();

  if (!progresoGuardado) {
    btnNuevaAventura.classList.add("oculto");

    return;
  }

  btnNuevaAventura.classList.remove("oculto");
}

function cargarHistorialPalabrasPruebas() {
  if (historialPalabrasPruebasPorIdioma !== null) return;
  historialPalabrasPruebasPorIdioma = {};
  try {
    const datos = JSON.parse(localStorage.getItem('historialPalabrasPruebasAventuraV1'));
    if (datos?.version === 1 && datos.idiomas && typeof datos.idiomas === 'object' && !Array.isArray(datos.idiomas)) {
      historialPalabrasPruebasPorIdioma = datos.idiomas;
    }
  } catch { /* Keep a session history if local storage is unavailable. */ }
}

function obtenerPalabraAleatoria() {
  const idioma = contextoPalabrasCombate?.language || 'es';
  const banco = obtenerBancoPalabrasAventura();
  const mundosIdioma = obtenerMundosPalabrasIdioma(idioma);
  if (modoPruebasActivo) cargarHistorialPalabrasPruebas();
  // Test runs keep their own per-world history across missions and reloads.
  const historialIdioma = modoPruebasActivo
    ? WordGameplay.decodeHistory(historialPalabrasPruebasPorIdioma[idioma], mundosIdioma, idioma) || {}
    : idioma === 'es' ? historialPalabrasAventura
      : WordGameplay.decodeHistory(historialPalabrasPorIdioma[idioma], mundosIdioma, idioma) || {};
  const historial = (historialIdioma[escenarioActual] ??= { usadas: [], mision: misionActual, enMision: [] });
  if (historial.mision !== misionActual) {
    historial.mision = misionActual;
    historial.enMision = [];
  }
  let palabrasDisponibles = banco.filter(item => !historial.usadas.includes(item.palabra));
  if (!palabrasDisponibles.length) {
    const ultima = historial.usadas.at(-1);
    historial.usadas = [];
    palabrasDisponibles = banco.filter(item =>
      !historial.enMision.includes(item.palabra) && item.palabra !== ultima);
    // Sólo puede ocurrir tras agotar el banco entero en una misma misión.
    if (!palabrasDisponibles.length) {
      historial.enMision = [];
      palabrasDisponibles = banco.filter(item => item.palabra !== ultima);
    }
  } else {
    const sinRepetirMision = palabrasDisponibles.filter(item => !historial.enMision.includes(item.palabra));
    if (sinRepetirMision.length) palabrasDisponibles = sinRepetirMision;
  }
  const indice = Math.floor(Math.random() * palabrasDisponibles.length);
  const palabraSeleccionada = palabrasDisponibles[indice];
  historial.usadas.push(palabraSeleccionada.palabra);
  if (!historial.enMision.includes(palabraSeleccionada.palabra)) historial.enMision.push(palabraSeleccionada.palabra);
  palabrasUsadasEnMision = [...historial.enMision];
  if (modoPruebasActivo) {
    historialPalabrasPruebasPorIdioma[idioma] = {...historialPalabrasPruebasPorIdioma[idioma],
      [escenarioActual]: WordGameplay.encodeHistory(historialIdioma, mundosIdioma, idioma)[escenarioActual]};
    try {
      localStorage.setItem('historialPalabrasPruebasAventuraV1', JSON.stringify({version: 1, idiomas: historialPalabrasPruebasPorIdioma}));
    } catch { /* The separate history remains available for this session. */ }
  } else if (idioma !== 'es') {
    historialPalabrasPorIdioma[idioma] = {...historialPalabrasPorIdioma[idioma],
      [escenarioActual]: WordGameplay.encodeHistory(historialIdioma, mundosIdioma, idioma)[escenarioActual]};
  }
  guardarProgreso();
  return palabraSeleccionada;
}

cargarPersonajesDesbloqueados();
cargarProgreso();
const restaurarPruebasDeAutor = localStorage.getItem("modoPruebasAventuraGA") === "activo";
actualizarModoPruebas(
  restaurarPruebasDeAutor,
  { restaurarProgreso: false },
);
globalThis.AventuraDeveloper?.ready.then(autorizado => {
  if (autorizado && restaurarPruebasDeAutor && !modoPruebasActivo) {
    actualizarModoPruebas(true, { restaurarProgreso: false });
  }
});
actualizarControlesDev();
crearTecladoVersus();
actualizarOrientacionPantalla(pantallaMenu);
// Scene resources are prepared on entry, rather than competing with the menu.

function cambiarPersonaje(estado) {
  personajeImagen.src = obtenerSrcExplorador(estado);

  personajeImagen.classList.remove(...clasesAnimacionExplorador);
  personajeImagen.classList.remove(...clasesEstadoExplorador);
  personajeImagen.classList.add(`expresion-${estado}`);

  if (estado === "celebrando") {
    personajeImagen.classList.add("celebrando");
  }
}

function obtenerEscenaMision(
  escenario = escenarioActual,
  mision = misionActual,
) {
  const escenasPorMision =
    escenasPorEscenario[escenario] || escenasPorEscenario[0];

  return escenasPorMision[Math.min(mision, escenasPorMision.length - 1)];
}

function obtenerNombreFondoMision(
  escenario = escenarioActual,
  mision = misionActual,
  escena = obtenerEscenaMision(escenario, mision),
) {
  let variante = 0;

  if (escenario === 0 && mision === 0 && desafiosCompletados > 0) {
    variante = 1;
  }

  if (escenario === 0 && mision === 9 && portalAbierto) {
    variante = 1;
  }

  return escena.fondos[variante] || escena.fondos[0];
}

function actualizarEscenaPorMision() {
  WorldMusic.configure(() => ({
    world: escenarioActual, mission: misionActual, screen: pantallaJuego,
    dialogue: Boolean(secuenciaNarrativaActual),
    cinematic: cinematicaSantuarioActiva || cinematicaPortalActiva || temaCalamoActivo
      || [musicaMuralDragon, musicaCaminaPortal, musicaSegundoCristal, musicaCinematicaFinalMundo3, musicaCinematicaFinalMundo4].some(audio => !audio.paused && !audio.ended),
  }));
  ForestWildlife.configure({scene: contenedorEscenario, screen: pantallaJuego, world: escenarioActual, mission: misionActual});
  const escena = obtenerEscenaMision();
  const nombreFondo = obtenerNombreFondoMision(
    escenarioActual,
    misionActual,
    escena,
  );

  contenedorEscenario.classList.remove("final-desierto-activo");
  contenedorEscenario.classList.toggle(
    "escenario-desierto",
    escenarioActual === 1,
  );
  contenedorEscenario.classList.toggle(
    "escenario-cumbres",
    escenarioActual === 2,
  );
  contenedorEscenario.classList.toggle(
    "escenario-hielo",
    escenarioActual === 3,
  );
  if (escenarioActual === 1) {
    contenedorEscenario.dataset.misionDesierto = `${misionActual + 1}`;
  } else {
    delete contenedorEscenario.dataset.misionDesierto;
  }
  if (escenarioActual === 2) {
    contenedorEscenario.dataset.misionCumbres = `${misionActual + 1}`;
  } else {
    delete contenedorEscenario.dataset.misionCumbres;
  }
  if (escenarioActual === 3) {
    contenedorEscenario.dataset.misionHielo = `${misionActual + 1}`;
  } else {
    delete contenedorEscenario.dataset.misionHielo;
  }
  fondoEscenario.src = `assets/images/fondos/${nombreFondo}`;
  contenedorEscenario.classList.toggle("escenario-azrak", escenarioActual === 4);
  fondoEscenario.alt = escenarioActual === 4
    ? `Reino de Azrak · ${historiaAzrak[misionActual].titulo}`
    : escenarioActual === 3
    ? "Reino del Invierno Eterno"
    : escenarioActual === 2
      ? "Cumbres Celestes"
      : escenarioActual === 1
        ? "Desierto Perdido"
        : "Bosque Encantado";
  actualizarBloqueoTroncoMision();
  actualizarVientoArenaMision();
  actualizarVidaDesiertoMision();
  actualizarLlegadaDesiertoMision();
  actualizarPersonajesNarrativosDesierto();
  actualizarPersonajesNarrativosCumbres();
  actualizarPersonajesNarrativosHielo();
  AzrakWorld.mountScene(contenedorEscenario, escenarioActual === 4 ? misionActual : -1, desafiosCompletados);
  volverEstadoBaseExplorador();
}

function iniciarFaunaHieloCuandoLaEscenaEsteLibre(fauna, misionFauna) {
  let temporizadorInicio = null;
  const observador = new MutationObserver(programarInicio);

  function detenerEspera() {
    if (temporizadorInicio) window.clearTimeout(temporizadorInicio);
    temporizadorInicio = null;
    observador.disconnect();
  }

  function escenaBloqueada() {
    return (
      !modalHistoria.classList.contains("oculto") ||
      pantallaJuego.classList.contains("presentacion-mision-preparada") ||
      pantallaJuego.classList.contains("presentacion-mision-activa") ||
      pantallaJuego.classList.contains("interfaz-revelandose")
    );
  }

  function programarInicio() {
    if (
      escenarioActual !== 3 ||
      misionActual !== misionFauna ||
      !fauna.isConnected
    ) {
      detenerEspera();
      return;
    }

    if (temporizadorInicio) window.clearTimeout(temporizadorInicio);
    temporizadorInicio = null;
    if (escenaBloqueada()) return;

    temporizadorInicio = window.setTimeout(() => {
      temporizadorInicio = null;
      if (escenaBloqueada()) {
        programarInicio();
        return;
      }
      fauna.classList.add("en-marcha");
      observador.disconnect();
    }, 650);
  }

  observador.observe(modalHistoria, { attributes: true, attributeFilter: ["class"] });
  observador.observe(pantallaJuego, { attributes: true, attributeFilter: ["class"] });
  programarInicio();
}

function actualizarPersonajesNarrativosHielo() {
  contenedorEscenario
    .querySelectorAll(".personaje-narrativo-hielo, .ambiente-hielo")
    .forEach((elemento) => elemento.remove());
  if (escenarioActual !== 3) return;

  const ambiente = document.createElement("div");
  ambiente.className = "ambiente-hielo";
  ambiente.setAttribute("aria-hidden", "true");
  ambiente.innerHTML = "<i></i><i></i><i></i><i></i>";
  contenedorEscenario.appendChild(ambiente);

  const faunaAnimadaPorMision = {
    0: {
      clase: "fauna-yeti-hielo",
      presentacion: "assets/images/personajes/mundo-hielo/yeti-camina-paso-1-v2.png",
      cuadros: [
        "assets/images/personajes/mundo-hielo/yeti-camina-paso-1-v2.png",
        "assets/images/personajes/mundo-hielo/yeti-brazos-arriba-v6.png",
      ],
      descripcion: "Yeti respirando y levantando los brazos desde la colina",
    },
    2: {
      clase: "fauna-zorro-hielo",
      presentacion: "assets/images/personajes/mundo-hielo/zorro-hielo-camina-paso-1-v2.png",
      cuadros: [
        "assets/images/personajes/mundo-hielo/zorro-hielo-camina-paso-2-v2.png",
        "assets/images/personajes/mundo-hielo/zorro-hielo-camina-paso-alto-v4.png",
      ],
      descripcion: "Zorro boreal caminando por el sendero",
    },
  };
  const faunaAnimada = faunaAnimadaPorMision[misionActual];
  if (faunaAnimada) {
    const misionFauna = misionActual;
    const fauna = document.createElement("div");
    fauna.className = `personaje-narrativo-hielo fauna-hielo ${faunaAnimada.clase}`;
    fauna.setAttribute("role", "img");
    fauna.setAttribute("aria-label", faunaAnimada.descripcion);
    const presentacion = document.createElement("img");
    presentacion.className = "fauna-hielo-presentacion";
    presentacion.src = faunaAnimada.presentacion;
    presentacion.alt = "";
    presentacion.setAttribute("aria-hidden", "true");
    fauna.appendChild(presentacion);
    faunaAnimada.cuadros.forEach((src, indice) => {
      const cuadro = document.createElement("img");
      cuadro.className = `fauna-hielo-cuadro fauna-hielo-cuadro-${indice + 1}`;
      cuadro.src = src;
      cuadro.alt = "";
      cuadro.setAttribute("aria-hidden", "true");
      fauna.appendChild(cuadro);
    });
    contenedorEscenario.appendChild(fauna);

    if (!prefiereReducirMovimiento.matches) {
      const imagenesFauna = [faunaAnimada.presentacion, ...faunaAnimada.cuadros];
      void Promise.all(imagenesFauna.map((src) => precargarImagen(src))).then(() => {
        if (
          escenarioActual !== 3 ||
          misionActual !== misionFauna ||
          !fauna.isConnected
        ) return;
        iniciarFaunaHieloCuandoLaEscenaEsteLibre(fauna, misionFauna);
      });
    }
  }

  if (![5, 9].includes(misionActual)) return;
  const nivor = document.createElement("img");
  nivor.className = `personaje-narrativo-hielo nivor-hielo nivor-hielo-${misionActual + 1}`;
  nivor.src = misionActual === 9
    ? srcDragonHieloAtaqueVersus
    : srcDragonHieloBaseVersus;
  nivor.alt = misionActual === 9
    ? "Nivor invocando el Cero Absoluto"
    : "Nivor, guardián del Reino del Invierno Eterno";
  contenedorEscenario.appendChild(nivor);
}

function actualizarPersonajesNarrativosCumbres() {
  contenedorEscenario
    .querySelectorAll(".personaje-narrativo-cumbres, .ambiente-cumbres")
    .forEach((elemento) => elemento.remove());
  if (escenarioActual !== 2) return;

  const ambiente = document.createElement("div");
  ambiente.className = "ambiente-cumbres";
  ambiente.setAttribute("aria-hidden", "true");
  ambiente.innerHTML = "<i></i><i></i><i></i>";
  contenedorEscenario.appendChild(ambiente);

  const faunaPorMision = {
    0: {
      clase: "nubelun-cumbres",
      src: "assets/images/ambiente/cumbres/nubelun-cumbres-v1.png",
      srcMovil: "assets/images/ambiente/cumbres/nubelun-cumbres-movil-v2.png",
      srcMovilPaso: "assets/images/ambiente/cumbres/nubelun-cumbres-movil-paso-v3.png",
      cuadros: [
        "assets/images/ambiente/cumbres/nubelun-cumbres-v1.png",
        "assets/images/ambiente/cumbres/nubelun-cumbres-paso-v2.png",
      ],
      alt: "Nubelún, una criatura de nubes que observa el camino",
    },
    1: {
      clase: "velario-cumbres",
      src: "assets/images/ambiente/cumbres/velario-cumbres-v1.png",
      cuadros: [
        "assets/images/ambiente/cumbres/velario-cumbres-v1.png",
        "assets/images/ambiente/cumbres/velario-cumbres-aleteo-v2.png",
      ],
      alt: "Velario, una criatura celeste que planea a lo lejos",
    },
    4: {
      clase: "lumiri-cumbres",
      src: "assets/images/ambiente/cumbres/lumiri-cumbres-v1.png",
      alt: "Lúmiri, una criatura de constelaciones que descansa junto al sendero",
    },
  };
  const faunaMision = faunaPorMision[misionActual];
  if (faunaMision) {
    const nubelunEnMovil = faunaMision.clase === "nubelun-cumbres"
      && window.matchMedia("(max-width: 640px)").matches;
    const usarCuadrosAnimados = Boolean(faunaMision.cuadros) && !nubelunEnMovil;
    const usarContenedorFauna = usarCuadrosAnimados || nubelunEnMovil;
    const criatura = document.createElement(usarContenedorFauna ? "span" : "img");
    criatura.className = `personaje-narrativo-cumbres fauna-cumbres ${faunaMision.clase}`;
    if (usarContenedorFauna) {
      criatura.classList.add("fauna-cumbres-animada");
      criatura.classList.toggle("fauna-cumbres-un-cuadro", nubelunEnMovil);
      criatura.setAttribute("role", "img");
      criatura.setAttribute("aria-label", faunaMision.alt);
      const cuadrosMoviles = [faunaMision.srcMovil, faunaMision.srcMovilPaso].filter(Boolean);
      const cuadrosVisibles = nubelunEnMovil
        ? [cuadrosMoviles[0] || faunaMision.src]
        : faunaMision.cuadros;
      cuadrosVisibles.forEach((src, indice) => {
        const cuadro = document.createElement("img");
        cuadro.className = `fauna-cumbres-cuadro fauna-cumbres-cuadro-${indice + 1}`;
        cuadro.src = src;
        cuadro.alt = "";
        criatura.appendChild(cuadro);
      });
      if (nubelunEnMovil && cuadrosMoviles.length > 1) {
        const precargas = cuadrosMoviles.map((src) => {
          const imagen = new Image();
          imagen.src = src;
          return imagen;
        });
        Promise.all(precargas.map((imagen) => imagen.decode().catch(() => {})))
          .then(() => {
            const cuadroMovil = criatura.querySelector(".fauna-cumbres-cuadro-1");
            if (!cuadroMovil || !criatura.isConnected) return;
            let indiceCuadro = 0;
            const intervaloPaso = window.setInterval(() => {
              if (!criatura.isConnected) {
                window.clearInterval(intervaloPaso);
                return;
              }
              indiceCuadro = (indiceCuadro + 1) % cuadrosMoviles.length;
              cuadroMovil.src = cuadrosMoviles[indiceCuadro];
            }, 360);
          });
      }
    } else {
      criatura.src = faunaMision.src;
      criatura.alt = faunaMision.alt;
    }
    contenedorEscenario.appendChild(criatura);
  }

  if (misionActual >= 2) {
    const nimbus = document.createElement("img");
    nimbus.className = "personaje-narrativo-cumbres nimbus-cumbres";
    nimbus.src = misionActual === 9
      ? "assets/images/personajes/versus/dragon-victoria.png"
      : misionActual === 2
        ? "assets/images/personajes/versus/dragon-ataque.png"
        : "assets/images/personajes/versus/dragon-base.png";
    nimbus.alt = "Nimbus, el pequeño dragón guardián";
    contenedorEscenario.appendChild(nimbus);
  }

  if (misionActual === 9 && mundoTresCompletado) {
    const aeralis = document.createElement("img");
    aeralis.className = "personaje-narrativo-cumbres aeralis-cumbres";
    aeralis.src = "assets/images/personajes/aventura/aeralis-liberada-v1.png";
    aeralis.alt = mundoTresCompletado
      ? "Aeralis liberada de la tormenta"
      : "Aeralis atrapada por los sellos del firmamento";
    contenedorEscenario.appendChild(aeralis);
  }
}

async function presentarInicioMision() {
  if (transicionCinematicaActiva) return;

  transicionCinematicaActiva = true;
  pantallaJuego.classList.remove("presentacion-mision-preparada");
  pantallaJuego.classList.add("presentacion-mision-activa");

  const presentacion = document.createElement("div");
  const imagen = document.createElement("img");
  presentacion.className = "presentacion-mision";
  presentacion.setAttribute("aria-hidden", "true");
  imagen.className = "presentacion-mision-imagen";
  imagen.alt = "";
  imagen.src = fondoEscenario.currentSrc || fondoEscenario.src;
  presentacion.appendChild(imagen);
  document.body.appendChild(presentacion);

  try {
    await esperarCargaImagen(imagen);
    await esperarMovimiento(duracionNegroPresentacion);

    presentacion.classList.add("mostrando-fondo");
    await esperarMovimiento(duracionVistaPresentacion);

    const destino = contenedorEscenario.getBoundingClientRect();
    pantallaJuego.classList.add("interfaz-revelandose");
    presentacion.classList.add("haciendo-zoom");

    if (
      prefiereReducirMovimiento.matches ||
      saltoNarrativoSolicitado() ||
      !imagen.animate
    ) {
      await esperarMovimiento(180);
    } else {
      const zoom = imagen.animate(
        [
          {
            top: "0px",
            left: "0px",
            width: `${window.innerWidth}px`,
            height: `${window.innerHeight}px`,
            borderRadius: "0px",
          },
          {
            top: `${destino.top}px`,
            left: `${destino.left}px`,
            width: `${destino.width}px`,
            height: `${destino.height}px`,
            borderRadius: getComputedStyle(contenedorEscenario).borderRadius,
          },
        ],
        {
          duration: duracionZoomPresentacion,
          easing: "cubic-bezier(0.22, 0.75, 0.2, 1)",
          fill: "forwards",
        },
      );

      await esperarAnimacionNarrativa(zoom);
    }
  } finally {
    presentacion.remove();
    pantallaJuego.classList.remove(
      "presentacion-mision-activa",
      "presentacion-mision-preparada",
      "interfaz-revelandose",
    );
    transicionCinematicaActiva = false;
  }
}

async function cambiarFondoMisionConFundido(nombreFondo) {
  const secuenciaActual = ++secuenciaFundidoFondo;
  const siguienteFondo = document.createElement("img");
  siguienteFondo.className = "fondo-escenario fondo-escenario-fundido";
  siguienteFondo.alt = "";
  siguienteFondo.src = `assets/images/fondos/${nombreFondo}`;

  await esperarCargaImagen(siguienteFondo);
  if (secuenciaActual !== secuenciaFundidoFondo) return;

  contenedorEscenario.insertBefore(siguienteFondo, personajeImagen);
  void siguienteFondo.offsetWidth;
  siguienteFondo.classList.add("visible");
  await esperarMovimiento(duracionFundidoFondo);

  if (secuenciaActual !== secuenciaFundidoFondo) {
    siguienteFondo.remove();
    return;
  }

  fondoEscenario.src = siguienteFondo.src;
  siguienteFondo.remove();
}

function esperarCargaImagen(imagen) {
  imagen.loading = "eager";
  if (imagen.complete && imagen.naturalWidth > 0) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    imagen.addEventListener("load", resolve, { once: true });
    imagen.addEventListener("error", resolve, { once: true });
  });
}

function actualizarAmbientePuenteMision() {
  detenerAmbientePuente();

  if (
    escenarioActual !== 0 ||
    misionActual !== 7 ||
    prefiereReducirMovimiento.matches
  ) {
    return;
  }

  const capaPuente = document.createElement("div");
  capaPuente.className = "capa-puente-antiguo";
  capaPuente.setAttribute("aria-hidden", "true");

  ["tablas", "soga-izquierda", "soga-derecha"].forEach((parte) => {
    const recorte = document.createElement("img");
    recorte.className = `recorte-puente recorte-puente-${parte}`;
    recorte.alt = "";
    recorte.draggable = false;
    recorte.src = "assets/images/fondos/bosque-8-peligroso.png";
    capaPuente.appendChild(recorte);
  });

  contenedorEscenario.insertBefore(capaPuente, personajeImagen);
}

function actualizarAmbienteCristalMision() {
  detenerAmbienteCristal();

  if (
    escenarioActual !== 0 ||
    misionActual !== 8 ||
    prefiereReducirMovimiento.matches
  ) {
    return;
  }

  const capaCristal = document.createElement("div");
  const halo = document.createElement("div");
  const brillo = document.createElement("img");
  capaCristal.className = "capa-energia-cristal";
  capaCristal.setAttribute("aria-hidden", "true");
  halo.className = "halo-base-cristal";
  brillo.className = "brillo-cristal";
  brillo.alt = "";
  brillo.draggable = false;
  brillo.src = "assets/images/fondos/bosque-9.png";
  capaCristal.append(halo, brillo);

  const particulas = [
    [50.2, 2.5, 7.8, -1.4, -5],
    [51.5, 3, 9.2, -4.8, 5],
    [52.8, 2, 8.5, -6.2, -3],
    [54.1, 3.5, 10.4, -2.1, 4],
    [55.2, 2.5, 9.7, -7.6, -4],
    [56.3, 2, 8.9, -3.5, 3],
    [57.1, 3, 10.8, -9.1, -5],
  ];

  particulas.forEach(([x, tamano, duracion, retraso, deriva]) => {
    const particula = document.createElement("span");
    particula.className = "particula-cristal";
    particula.style.setProperty("--particula-x", `${x}%`);
    particula.style.setProperty("--tamano-particula", `${tamano}px`);
    particula.style.setProperty("--duracion-particula", `${duracion}s`);
    particula.style.setProperty("--retraso-particula", `${retraso}s`);
    particula.style.setProperty("--deriva-particula", `${deriva}px`);
    capaCristal.appendChild(particula);
  });

  [
    [50.8, 34, 9.5, -2.8],
    [56.5, 38, 12, -7.2],
    [53.8, 27, 14, -10.5],
  ].forEach(([x, y, duracion, retraso]) => {
    const destello = document.createElement("span");
    destello.className = "destello-cristal";
    destello.style.left = `${x}%`;
    destello.style.top = `${y}%`;
    destello.style.setProperty("--duracion-destello", `${duracion}s`);
    destello.style.setProperty("--retraso-destello", `${retraso}s`);
    capaCristal.appendChild(destello);
  });

  contenedorEscenario.insertBefore(capaCristal, personajeImagen);
  programarPulsoCristal(secuenciaAmbienteCristal, capaCristal);
}

function programarPulsoCristal(secuencia, capaCristal) {
  const demora = aleatorioEntre(8000, 12000);

  temporizadorPulsoCristal = setTimeout(() => {
    temporizadorPulsoCristal = null;

    if (
      secuencia !== secuenciaAmbienteCristal ||
      escenarioActual !== 0 ||
      misionActual !== 8 ||
      !pantallaJuego.classList.contains("activa") ||
      !capaCristal.isConnected
    ) {
      detenerAmbienteCristal();
      return;
    }

    capaCristal.classList.add("pulsando");
    capaCristal.addEventListener(
      "animationend",
      (evento) => {
        if (evento.target === capaCristal) {
          capaCristal.classList.remove("pulsando");
        }
      },
      { once: true },
    );

    programarPulsoCristal(secuencia, capaCristal);
  }, demora);
}

function actualizarPortalMision() {
  detenerPortalMision();

  if (escenarioActual !== 0 || misionActual !== 9) return;

  const capaPortal = document.createElement("div");
  const remolino = document.createElement("div");
  const resplandor = document.createElement("div");
  const neblina = document.createElement("div");

  capaPortal.className = "capa-portal-magico";
  capaPortal.setAttribute("aria-hidden", "true");
  remolino.className = "remolino-portal";
  resplandor.className = "resplandor-portal";
  neblina.className = "neblina-portal";
  capaPortal.append(remolino, resplandor);

  const particulas = [
    [35, 38, 2, 10.8, -2.4, -8, -13, "verde"],
    [38, 29, 3, 12.6, -7.1, 7, -16, "celeste"],
    [43, 22, 2, 9.8, -5.6, -5, -12, "verde"],
    [50, 18, 3, 13.4, -9.3, 6, -15, "celeste"],
    [57, 22, 2, 11.7, -4.2, 8, -11, "verde"],
    [63, 30, 3, 12.9, -8.4, -6, -15, "celeste"],
    [66, 40, 2, 10.3, -1.8, -8, -12, "verde"],
    [63, 51, 3, 14.1, -10.5, 6, -14, "celeste"],
    [57, 58, 2, 11.2, -6.7, -7, -10, "verde"],
    [43, 58, 3, 13.7, -11.2, 8, -14, "celeste"],
    [37, 51, 2, 10.6, -3.5, 6, -12, "verde"],
    [69, 47, 2, 12.1, -8.9, -5, -10, "celeste"],
  ];

  particulas.forEach(
    ([x, y, tamano, duracion, retraso, derivaX, derivaY, color]) => {
      const particula = document.createElement("span");
      particula.className = `particula-portal particula-portal-${color}`;
      particula.style.setProperty("--portal-x", `${x}%`);
      particula.style.setProperty("--portal-y", `${y}%`);
      particula.style.setProperty("--portal-tamano", `${tamano}px`);
      particula.style.setProperty("--portal-duracion", `${duracion}s`);
      particula.style.setProperty("--portal-retraso", `${retraso}s`);
      particula.style.setProperty("--portal-deriva-x", `${derivaX}px`);
      particula.style.setProperty("--portal-deriva-y", `${derivaY}px`);
      capaPortal.appendChild(particula);
    },
  );

  [
    [50, 20, 8.8, -3.1],
    [62, 28, 11.6, -8.4],
    [66, 43, 10.2, -5.7],
    [57, 58, 12.8, -10.3],
    [39, 54, 9.7, -6.5],
    [34, 38, 13.1, -11.8],
  ].forEach(([x, y, duracion, retraso]) => {
    const destello = document.createElement("span");
    destello.className = "destello-aro-portal";
    destello.style.left = `${x}%`;
    destello.style.top = `${y}%`;
    destello.style.setProperty("--destello-portal-duracion", `${duracion}s`);
    destello.style.setProperty("--destello-portal-retraso", `${retraso}s`);
    capaPortal.appendChild(destello);
  });

  capaPortal.appendChild(neblina);
  contenedorEscenario.insertBefore(capaPortal, personajeImagen);

  if (portalAbierto) {
    capaPortal.classList.add("portal-abierto");
    agregarRefuerzoPortal(capaPortal);
    mostrarMensajePortal(
      capaPortal,
      "El Portal de los Mundos está abierto.",
      true,
    );
    ranuraCristalBosque.classList.add("portal-conectado");
  }
}

function detenerPortalMision() {
  secuenciaAperturaPortal++;
  cinematicaPortalActiva = false;
  pantallaJuego.classList.remove("secuencia-apertura-portal-activa");
  ranuraCristalBosque.classList.remove(
    "energizando-portal",
    "portal-conectado",
  );
  document
    .querySelectorAll(".corriente-energia-portal")
    .forEach((corriente) => corriente.remove());
  contenedorEscenario
    .querySelectorAll(".capa-portal-magico")
    .forEach((capa) => capa.remove());
}

function agregarRefuerzoPortal(capaPortal) {
  if (capaPortal.querySelector(".refuerzo-portal")) return;

  const refuerzo = document.createElement("div");
  refuerzo.className = "refuerzo-portal";

  [
    [40, 31, 2, 7.8, -1.2, 8, -16, "verde"],
    [46, 24, 3, 8.6, -5.3, -6, -18, "celeste"],
    [55, 25, 2, 7.4, -3.7, 7, -15, "verde"],
    [61, 34, 3, 9.1, -6.4, -8, -17, "celeste"],
    [60, 49, 2, 8.2, -2.8, 7, -14, "verde"],
    [53, 55, 3, 9.5, -7.2, -6, -17, "celeste"],
    [45, 54, 2, 7.7, -4.6, 8, -14, "verde"],
    [38, 44, 3, 8.9, -6.9, -7, -16, "celeste"],
  ].forEach(([x, y, tamano, duracion, retraso, derivaX, derivaY, color]) => {
    const particula = document.createElement("span");
    particula.className =
      `particula-portal particula-portal-${color} particula-portal-refuerzo`;
    particula.style.setProperty("--portal-x", `${x}%`);
    particula.style.setProperty("--portal-y", `${y}%`);
    particula.style.setProperty("--portal-tamano", `${tamano}px`);
    particula.style.setProperty("--portal-duracion", `${duracion}s`);
    particula.style.setProperty("--portal-retraso", `${retraso}s`);
    particula.style.setProperty("--portal-deriva-x", `${derivaX}px`);
    particula.style.setProperty("--portal-deriva-y", `${derivaY}px`);
    refuerzo.appendChild(particula);
  });

  [
    [45, 21, 6.8, -2.1],
    [57, 24, 8.1, -5.6],
    [65, 36, 7.4, -3.8],
    [63, 50, 8.8, -6.9],
    [53, 59, 7.1, -4.4],
    [41, 56, 8.5, -7.3],
  ].forEach(([x, y, duracion, retraso]) => {
    const destello = document.createElement("span");
    destello.className = "destello-aro-portal destello-portal-refuerzo";
    destello.style.left = `${x}%`;
    destello.style.top = `${y}%`;
    destello.style.setProperty("--destello-portal-duracion", `${duracion}s`);
    destello.style.setProperty("--destello-portal-retraso", `${retraso}s`);
    refuerzo.appendChild(destello);
  });

  capaPortal.appendChild(refuerzo);
}

function mostrarMensajePortal(capaPortal, texto, final = false) {
  let mensaje = capaPortal.querySelector(".mensaje-apertura-portal");

  if (!mensaje) {
    mensaje = document.createElement("p");
    mensaje.className = "mensaje-apertura-portal";
    capaPortal.appendChild(mensaje);
  }

  mensaje.textContent = texto;
  mensaje.classList.toggle("mensaje-final", final);
  mensaje.classList.add("visible");
  return mensaje;
}

function crearCorrienteEnergiaPortal() {
  const origen = cristalPanelBosque.getBoundingClientRect();
  const escena = contenedorEscenario.getBoundingClientRect();
  const inicioX = origen.left + origen.width / 2;
  const inicioY = origen.top + origen.height / 2;
  const destinoX = escena.left + escena.width * 0.5;
  const destinoY = escena.top + escena.height * 0.4;
  const distancia = Math.hypot(destinoX - inicioX, destinoY - inicioY);
  const angulo =
    (Math.atan2(destinoY - inicioY, destinoX - inicioX) * 180) / Math.PI;
  const corriente = document.createElement("span");

  corriente.className = "corriente-energia-portal";
  corriente.setAttribute("aria-hidden", "true");
  corriente.style.left = `${inicioX}px`;
  corriente.style.top = `${inicioY}px`;
  corriente.style.setProperty("--corriente-longitud", `${distancia}px`);
  corriente.style.setProperty("--corriente-angulo", `${angulo}deg`);
  document.body.appendChild(corriente);
  return corriente;
}

async function encuadrarCorrientePortalEnMovil() {
  if (!window.matchMedia("(max-width: 700px)").matches) return;

  const cristal = cristalPanelBosque.getBoundingClientRect();
  const escena = contenedorEscenario.getBoundingClientRect();
  const viewport = window.visualViewport;
  const limiteSuperior = viewport?.offsetTop ?? 0;
  const limiteInferior =
    limiteSuperior + (viewport?.height ?? window.innerHeight);
  const centroPortal = escena.top + escena.height * 0.4;
  const cristalVisible =
    cristal.top >= limiteSuperior + 6 &&
    cristal.bottom <= limiteInferior - 6;
  const portalVisible =
    centroPortal >= limiteSuperior + 6 &&
    centroPortal <= limiteInferior - 6;

  if (cristalVisible && portalVisible) return;

  const destinoScroll = Math.max(
    0,
    window.scrollY + panelCristales.getBoundingClientRect().top - 8,
  );

  window.scrollTo({
    top: destinoScroll,
    behavior: prefiereReducirMovimiento.matches ? "auto" : "smooth",
  });
  await esperarMovimiento(600);
}

function bloquearControlesAperturaPortal() {
  const estados = Array.from(pantallaJuego.querySelectorAll("button")).map(
    (boton) => [boton, boton.disabled],
  );

  estados.forEach(([boton]) => {
    boton.disabled = true;
  });
  pantallaJuego.classList.add("secuencia-apertura-portal-activa");

  return () => {
    if (escenarioActual === 0 && misionActual === 9) {
      estados.forEach(([boton, estabaDeshabilitado]) => {
        if (boton.isConnected) boton.disabled = estabaDeshabilitado;
      });
    }

    pantallaJuego.classList.remove("secuencia-apertura-portal-activa");
  };
}

async function completarAperturaPortal() {
  if (cinematicaPortalActiva) return;

  let capaPortal = contenedorEscenario.querySelector(".capa-portal-magico");

  if (!capaPortal) {
    actualizarPortalMision();
    capaPortal = contenedorEscenario.querySelector(".capa-portal-magico");
  }

  if (!capaPortal) return;

  cinematicaPortalActiva = true;
  const secuenciaNarrativa = iniciarSecuenciaNarrativa();
  const secuencia = ++secuenciaAperturaPortal;
  const restaurarControles = bloquearControlesAperturaPortal();
  let corriente = null;

  ranuraCristalBosque.classList.add("energizando-portal");
  capaPortal.classList.remove("portal-abierto");
  capaPortal.classList.add("portal-despertando");

  try {
    await esperarMovimiento(650);
    if (secuencia !== secuenciaAperturaPortal || !capaPortal.isConnected) return;

    await encuadrarCorrientePortalEnMovil();
    if (secuencia !== secuenciaAperturaPortal || !capaPortal.isConnected) return;

    corriente = crearCorrienteEnergiaPortal();
    requestAnimationFrame(() => corriente?.classList.add("activa"));
    await esperarMovimiento(1250);
    if (secuencia !== secuenciaAperturaPortal || !capaPortal.isConnected) return;

    capaPortal.classList.add("recibiendo-energia");
    agregarRefuerzoPortal(capaPortal);
    reproducirEfectoAmbiental("ambientePortal");
    void cambiarFondoMisionConFundido("bosque-10.png");

    const onda = document.createElement("span");
    onda.className = "onda-apertura-portal";
    capaPortal.appendChild(onda);
    requestAnimationFrame(() => onda.classList.add("activa"));

    mostrarMensajePortal(
      capaPortal,
      "El Cristal de la Sabiduría ha despertado el portal.",
    );
    await esperarMovimiento(1900);
    onda.remove();
    if (secuencia !== secuenciaAperturaPortal || !capaPortal.isConnected) return;

    const mensaje = capaPortal.querySelector(".mensaje-apertura-portal");
    mensaje?.classList.add("cambiando");
    await esperarMovimiento(280);

    capaPortal.classList.remove("portal-despertando", "recibiendo-energia");
    capaPortal.classList.add("portal-abierto");
    ranuraCristalBosque.classList.remove("energizando-portal");
    ranuraCristalBosque.classList.add("portal-conectado");
    mostrarMensajePortal(
      capaPortal,
      "El Portal de los Mundos está abierto.",
      true,
    ).classList.remove("cambiando");
    mensajePersonaje.textContent = "El Portal de los Mundos está abierto.";
    corriente?.classList.add("desvaneciendo");
    await esperarMovimiento(1000);
    if (secuencia !== secuenciaAperturaPortal || !capaPortal.isConnected) return;

    await ejecutarCinematicaFinalPortal(capaPortal, secuencia);
  } catch (error) {
    console.error("[portal] No se pudo completar la apertura", error);
    capaPortal.classList.remove("portal-despertando", "recibiendo-energia");
    capaPortal.classList.add("portal-abierto");
    fondoEscenario.src = "assets/images/fondos/bosque-10.png";
    agregarRefuerzoPortal(capaPortal);
    mostrarMensajePortal(
      capaPortal,
      "El Portal de los Mundos está abierto.",
      true,
    );
  } finally {
    corriente?.remove();
    restaurarControles();

    if (secuencia === secuenciaAperturaPortal) {
      cinematicaPortalActiva = false;
      pantallaJuego.classList.add("portal-finalizado");
      ranuraCristalBosque.classList.remove("energizando-portal");
      ranuraCristalBosque.classList.add("portal-conectado");
    }

    finalizarSecuenciaNarrativa(secuenciaNarrativa);
  }
}

async function presentarDesbloqueoGuardianaBosque() {
  if (escenarioActual !== 0 || misionActual !== 9) return;

  const yaEstabaDesbloqueada = guardianaDesbloqueada;
  const capa = document.createElement("div");
  const aura = document.createElement("span");
  const guardiana = document.createElement("img");
  const mensaje = document.createElement("div");
  const titulo = document.createElement("strong");
  const texto = document.createElement("p");

  capa.className = "encuentro-guardiana-bosque";
  capa.setAttribute("aria-live", "polite");
  aura.className = "aura-encuentro-guardiana";
  guardiana.className = "figura-encuentro-guardiana";
  guardiana.src = srcGuardianaBaseVersus;
  guardiana.alt = "Guardiana del Bosque";
  mensaje.className = "mensaje-encuentro-guardiana";
  titulo.textContent = yaEstabaDesbloqueada
    ? "La Guardiana del Bosque"
    : "¡Guardiana desbloqueada!";
  texto.textContent = yaEstabaDesbloqueada
    ? "Volviste a demostrar que sos digno de atravesar el portal."
    : "Superaste su prueba. La Guardiana autoriza tu paso y se une a tus campeones del modo versus.";
  mensaje.append(titulo, texto);
  capa.append(aura, guardiana, mensaje);
  contenedorEscenario.appendChild(capa);

  try {
    requestAnimationFrame(() => capa.classList.add("visible"));
    await esperarMovimiento(prefiereReducirMovimiento.matches ? 180 : 850);
    guardarDesbloqueoGuardiana();
    actualizarDisponibilidadPersonajesVersus();
    capa.classList.add("revelada");
    await esperarMovimiento(prefiereReducirMovimiento.matches ? 500 : 3300);
    capa.classList.add("saliendo");
    await esperarMovimiento(prefiereReducirMovimiento.matches ? 120 : 650);
  } finally {
    capa.remove();
  }
}

const escenasDesafioGuardianaBosque = Object.freeze([
  {
    imagen: "assets/images/cinematicas/bosque-mision-10/01-encuentro-guardiana-v1.png",
    titulo: "Una voz entre las hojas",
    texto:
      "—¡Alto, viajero! Soy la Guardiana de este bosque. He observado cada prueba que superaste para llegar hasta el portal.",
  },
  {
    imagen: "assets/images/cinematicas/bosque-mision-10/02-desafio-guardiana-v1.png",
    titulo: "La prueba del portal",
    texto:
      "—El cristal respondió a tu valor, pero no dejaré que su poder cruce el portal sin una última prueba. Te desafío a un duelo.",
  },
]);

async function presentarDesafioGuardianaBosque() {
  if (escenarioActual !== 0 || misionActual !== 9 || portalAbierto) return;
  const tema = CharacterMusic.startScene("guardiana");

  const capa = document.createElement("div");
  const imagen = document.createElement("img");
  const relato = document.createElement("div");
  const titulo = document.createElement("strong");
  const texto = document.createElement("p");
  const progreso = document.createElement("span");
  const continuar = document.createElement("button");
  const saltar = document.createElement("button");
  let indice = 0;
  let resolverCinematica;
  const cinematicaTerminada = new Promise((resolve) => {
    resolverCinematica = resolve;
  });

  capa.className = "cinematica-desafio-guardiana";
  capa.setAttribute("role", "dialog");
  capa.setAttribute("aria-modal", "true");
  capa.setAttribute("aria-label", "Encuentro con la Guardiana del Bosque");
  imagen.className = "imagen-cinematica-desafio-guardiana";
  relato.className = "relato-cinematica-desafio-guardiana";
  progreso.className = "progreso-cinematica-desafio-guardiana";
  continuar.className = "continuar-cinematica-desafio-guardiana";
  continuar.type = "button";
  saltar.className = "saltar-cinematica-desafio-guardiana";
  saltar.type = "button";
  saltar.textContent = "Saltar cinemática";
  relato.append(titulo, texto, progreso, continuar);
  capa.append(imagen, relato, saltar);
  document.body.appendChild(capa);

  const terminar = () => resolverCinematica();
  const mostrarPlano = async () => {
    const escena = escenasDesafioGuardianaBosque[indice];
    capa.classList.remove("plano-visible");
    imagen.src = escena.imagen;
    imagen.alt = `${escena.titulo}. ${escena.texto}`;
    titulo.textContent = escena.titulo;
    texto.textContent = escena.texto;
    progreso.textContent = `${indice + 1} / ${escenasDesafioGuardianaBosque.length}`;
    continuar.textContent = indice === escenasDesafioGuardianaBosque.length - 1
      ? "Aceptar desafío"
      : "Continuar";
    await esperarCargaImagen(imagen);
    requestAnimationFrame(() => capa.classList.add("plano-visible"));
  };

  continuar.addEventListener("click", () => {
    if (indice >= escenasDesafioGuardianaBosque.length - 1) {
      terminar();
      return;
    }
    indice += 1;
    void mostrarPlano();
  });
  saltar.addEventListener("click", terminar, { once: true });

  try {
    void mostrarPlano();
    requestAnimationFrame(() => capa.classList.add("visible"));
    continuar.focus();
    await cinematicaTerminada;
    capa.classList.add("saliendo");
    await esperarMovimiento(prefiereReducirMovimiento.matches ? 100 : 450);
  } finally {
    capa.remove();
    tema.close();
  }
}

async function presentarDesafioMagoDesierto() {
  if (escenarioActual !== 1 || misionActual !== 9 || mundoDosCompletado) return;
  const tema = CharacterMusic.startScene("mago");

  const capa = document.createElement("div");
  const mago = document.createElement("img");
  const mensaje = document.createElement("div");
  const titulo = document.createElement("strong");
  const texto = document.createElement("p");
  const continuar = document.createElement("button");
  const focoAnterior = document.activeElement;
  const lecturaTerminada = new Promise(resolve => {
    continuar.addEventListener('click', () => {
      continuar.disabled = true;
      resolve();
    }, { once: true });
  });

  capa.className = "encuentro-mago-desierto desafio-mago-desierto";
  capa.setAttribute("aria-live", "polite");
  mago.className = "figura-encuentro-mago";
  mago.src = srcMagoBaseVersus;
  mago.alt = "Zafir frente al Cristal Dorado";
  mensaje.className = "mensaje-encuentro-mago";
  titulo.textContent = "La prueba final del desierto";
  texto.textContent =
    "Liberaste al Devoradunas, pero el cristal exige un guardián preparado. Venceme en un duelo de palabras y te ayudaré a llevarlo al siguiente mundo.";
  continuar.type = 'button';
  continuar.className = 'continuar-desafio-mago';
  GameUI.text(continuar, GameUI.key('adventure.narrative.extra37'));
  mensaje.append(titulo, texto, continuar);
  capa.append(mago, mensaje);
  contenedorEscenario.appendChild(capa);

  try {
    requestAnimationFrame(() => capa.classList.add("visible"));
    continuar.focus();
    // Reading is controlled by the player, independently of animation settings.
    await lecturaTerminada;
    capa.classList.add("saliendo");
    await esperarMovimiento(prefiereReducirMovimiento.matches ? 120 : 650);
  } finally {
    const devolverFoco = document.activeElement === continuar;
    capa.remove();
    tema.close();
    if (devolverFoco && focoAnterior?.isConnected) focoAnterior.focus();
  }
}

const escenasCinematicaFinalDesierto = Object.freeze([
  {
    imagen: "assets/images/cinematicas/desierto-final/01-devoradunas-revela-cristal-v1.png",
    titulo: "El secreto bajo la arena",
    texto: "Ya libre de la corrupción, el Devoradunas revela el Cristal Dorado que custodiaba bajo su cuerpo.",
  },
  {
    imagen: "assets/images/cinematicas/desierto-final/02-devoradunas-entrega-cristal-v1.png",
    titulo: "Una entrega voluntaria",
    texto: "La criatura empuja el cristal hacia Aren. La persecución terminó: ahora confía en él.",
  },
  {
    imagen: "assets/images/cinematicas/desierto-final/03-mago-purifica-cristal-v1.png",
    titulo: "La última sombra",
    texto: "Zafir hace levitar el cristal y desprende con su magia los últimos restos de arena corrupta.",
  },
  {
    imagen: "assets/images/cinematicas/desierto-final/04-mago-entrega-cristal-v1.png",
    titulo: "El Cristal Dorado",
    texto: "Limpio y luminoso, el segundo Cristal de la Sabiduría pasa por fin a manos de Aren.",
  },
  {
    imagen: "assets/images/cinematicas/desierto-final/05-mago-abre-portal-cumbres-v1.png",
    titulo: "Rumbo a las Cumbres Celestes",
    texto: "Zafir abre un portal entre las nubes. Detrás aguarda un mundo de montañas e islas flotantes.",
  },
]);

const duracionPlanoCinematicaFinalDesierto = 6000;
const duracionDesbloqueoMagoDesierto = 4300;

async function reproducirCinematicaFinalDesierto() {
  if (escenarioActual !== 1 || misionActual !== 9) return;

  const capa = document.createElement("div");
  const imagen = document.createElement("img");
  const relato = document.createElement("div");
  const titulo = document.createElement("strong");
  const texto = document.createElement("p");
  const progreso = document.createElement("span");
  const saltar = document.createElement("button");
  let omitida = false;
  let resolverSalto;
  const saltoSolicitado = new Promise((resolver) => {
    resolverSalto = resolver;
  });

  capa.className = "cinematica-final-desierto";
  capa.setAttribute("role", "dialog");
  capa.setAttribute("aria-label", "Cinemática final del Desierto Perdido");
  imagen.className = "imagen-cinematica-final-desierto";
  relato.className = "relato-cinematica-final-desierto";
  progreso.className = "progreso-cinematica-final-desierto";
  saltar.className = "saltar-cinematica-final-desierto";
  saltar.type = "button";
  saltar.textContent = "Saltar cinemática";
  saltar.addEventListener("click", () => {
    omitida = true;
    resolverSalto();
  }, { once: true });
  relato.append(titulo, texto, progreso);
  capa.append(imagen, relato, saltar);
  document.body.appendChild(capa);

  try {
    reproducirMusicaCinematica(
      musicaSegundoCristal,
      "Música del segundo cristal",
      0.52,
    );
    requestAnimationFrame(() => capa.classList.add("visible"));
    for (let indice = 0; indice < escenasCinematicaFinalDesierto.length; indice += 1) {
      const escena = escenasCinematicaFinalDesierto[indice];
      capa.classList.remove("plano-visible");
      imagen.src = escena.imagen;
      imagen.alt = `${escena.titulo}. ${escena.texto}`;
      titulo.textContent = escena.titulo;
      texto.textContent = escena.texto;
      progreso.textContent = `${indice + 1} / ${escenasCinematicaFinalDesierto.length}`;
      await esperarCargaImagen(imagen);
      requestAnimationFrame(() => capa.classList.add("plano-visible"));
      await Promise.race([
        esperarMovimiento(duracionPlanoCinematicaFinalDesierto),
        saltoSolicitado,
      ]);
      if (omitida) break;
    }
    capa.classList.add("saliendo");
    await esperarMovimiento(prefiereReducirMovimiento.matches ? 100 : 500);
  } finally {
    detenerMusicaCinematica(musicaSegundoCristal, 0.52);
    capa.remove();
  }
}

async function presentarDesbloqueoMagoDesierto() {
  const capa = document.createElement("div");
  const mago = document.createElement("img");
  const mensaje = document.createElement("div");
  const titulo = document.createElement("strong");
  const texto = document.createElement("p");

  capa.className = "encuentro-mago-desierto desbloqueo-mago-desierto";
  capa.setAttribute("aria-live", "polite");
  mago.className = "figura-encuentro-mago";
  mago.src = srcMagoBaseVersus;
  mago.alt = "Zafir desbloqueado";
  mensaje.className = "mensaje-encuentro-mago";
  titulo.textContent = "¡Zafir desbloqueado!";
  texto.textContent =
    "Superaste su prueba y recuperaste el Cristal Dorado. Zafir se une a tus campeones del modo versus.";
  mensaje.append(titulo, texto);
  capa.append(mago, mensaje);
  contenedorEscenario.appendChild(capa);

  try {
    requestAnimationFrame(() => capa.classList.add("visible"));
    await esperarMovimiento(duracionDesbloqueoMagoDesierto);
    capa.classList.add("saliendo");
    await esperarMovimiento(prefiereReducirMovimiento.matches ? 120 : 650);
  } finally {
    capa.remove();
  }
}

async function ejecutarCinematicaFinalPortal(capaPortal, secuencia) {
  if (
    secuencia !== secuenciaAperturaPortal ||
    !capaPortal?.isConnected ||
    escenarioActual !== 0 ||
    misionActual !== 9
  ) {
    return;
  }

  const escena = contenedorEscenario.getBoundingClientRect();
  const explorador = personajeImagen.getBoundingClientRect();
  const destinoX =
    escena.left + escena.width * 0.5 - (explorador.left + explorador.width / 2);
  const destinoY =
    escena.top + escena.height * 0.43 - (explorador.top + explorador.height);
  const duracionCaminata = prefiereReducirMovimiento.matches ? 0 : 4800;
  const duracionAbsorcion = prefiereReducirMovimiento.matches ? 0 : 900;
  const luz = document.createElement("span");
  const destello = document.createElement("span");
  const cierre = document.createElement("div");
  const titulo = document.createElement("h2");
  const subtitulo = document.createElement("p");

  luz.className = "luz-absorcion-portal";
  destello.className = "destello-final-portal";
  cierre.className = "cierre-cinematica-mundo";
  cierre.setAttribute("aria-hidden", "true");
  titulo.className = "titulo-mundo-siguiente";
  titulo.textContent = "Mundo 2";
  subtitulo.className = "nombre-mundo-siguiente";
  subtitulo.textContent = "Desierto Perdido";
  cierre.append(titulo, subtitulo);
  contenedorEscenario.append(luz, destello, cierre);

  const mensajePortal = capaPortal.querySelector(".mensaje-apertura-portal");
  mensajePortal?.classList.add("saliendo-cinematica");
  pantallaJuego.classList.add("cinematica-final-portal-activa");
  personajeImagen.classList.remove(
    "celebrando",
    "reaccion-acierto",
    "reaccion-error",
    "reaccion-derrota",
    "caminando",
  );
  personajeImagen.classList.add("explorador-viajando-portal");
  reproducirMusicaCinematica(
    musicaCaminaPortal,
    "música de caminata al portal",
    0.62,
  );

  let caminata = null;
  let absorcion = null;

  try {
    if (
      duracionCaminata > 0 &&
      !saltoNarrativoSolicitado() &&
      personajeImagen.animate
    ) {
      iniciarCicloCaminata(escenarioActual, "portal");
      const pasos = Array.from({ length: 11 }, (_, indice) => {
        const progreso = indice / 10;
        const oscilacion =
          indice === 0 || indice === 10 ? 0 : indice % 2 === 0 ? 2 : -2;
        const escala = 1 - progreso * 0.72;

        return {
          offset: progreso,
          transform:
            `translate3d(${destinoX * progreso}px, ` +
            `${destinoY * progreso + oscilacion}px, 0) scale(${escala})`,
        };
      });

      caminata = personajeImagen.animate(pasos, {
        duration: duracionCaminata,
        easing: "linear",
        fill: "forwards",
      });
      await esperarAnimacionNarrativa(caminata);
      detenerCicloCaminata();
    } else {
      personajeImagen.style.transform =
        `translate3d(${destinoX}px, ${destinoY}px, 0) scale(0.28)`;
    }

    if (
      secuencia !== secuenciaAperturaPortal ||
      !capaPortal.isConnected ||
      escenarioActual !== 0 ||
      misionActual !== 9
    ) {
      return;
    }

    capaPortal.classList.add("absorbiendo-explorador");
    luz.classList.add("activa");

    const transformacionFinal =
      `translate3d(${destinoX}px, ${destinoY}px, 0) scale(0.28)`;
    const transformacionAbsorbida =
      `translate3d(${destinoX}px, ${destinoY - 2}px, 0) scale(0.12)`;

    if (
      duracionAbsorcion > 0 &&
      !saltoNarrativoSolicitado() &&
      personajeImagen.animate
    ) {
      absorcion = personajeImagen.animate(
        [
          {
            opacity: 1,
            filter: "brightness(1) blur(0)",
            transform: transformacionFinal,
          },
          {
            opacity: 0,
            filter: "brightness(2.2) blur(2px)",
            transform: transformacionAbsorbida,
          },
        ],
        {
          duration: duracionAbsorcion,
          easing: "cubic-bezier(0.4, 0, 0.3, 1)",
          fill: "forwards",
        },
      );
      await esperarAnimacionNarrativa(absorcion);
    } else {
      personajeImagen.style.opacity = "0";
      personajeImagen.style.filter = "brightness(2.2) blur(2px)";
      personajeImagen.style.transform = transformacionAbsorbida;
    }

    capaPortal.classList.remove("absorbiendo-explorador");
    destello.classList.add("activo");
    await esperarMovimiento(850);

    cierre.classList.add("visible");
    await esperarMovimiento(1200);
    cierre.classList.add("mostrando-titulo");
    await esperarMovimiento(3200);

    if (
      secuencia !== secuenciaAperturaPortal ||
      escenarioActual !== 0 ||
      misionActual !== 9
    ) {
      return;
    }

    portalAbierto = false;
    sonidoNarrativoPendiente = avanzarMision();
    historiaMisionPendiente = false;
    guardarProgreso();

    caminata?.cancel();
    absorcion?.cancel();
    limpiarEstadoExploradorPortal();

    cierre.remove();
    luz.remove();
    destello.remove();

    detenerMusicaCinematica(musicaCaminaPortal, 0.62);
    if (globalThis.AventuraMapa?.repeticion) {
      continuarAventura();
      return;
    }
    await mostrarIntroduccionMundoDos();
    await iniciarMisionAventura({ presentarMision: true });
    mostrarHistoriaMision({ misionYaCargada: true });
    guardarProgreso();
    restablecerControlesTrasPortal();
  } finally {
    detenerMusicaCinematica(musicaCaminaPortal, 0.62);
    detenerCicloCaminata();
    caminata?.cancel();
    absorcion?.cancel();
    limpiarEstadoExploradorPortal();
    capaPortal?.classList.remove("absorbiendo-explorador");
    luz.remove();
    destello.remove();
    cierre.remove();
    pantallaJuego.classList.remove("cinematica-final-portal-activa");

    if (escenarioActual !== 0) {
      restablecerControlesTrasPortal();
    }
  }
}

function limpiarEstadoExploradorPortal() {
  personajeImagen.classList.remove("explorador-viajando-portal");
  personajeImagen.style.removeProperty("filter");
  personajeImagen.style.removeProperty("opacity");
  personajeImagen.style.removeProperty("transform");
}

function restablecerControlesTrasPortal() {
  cinematicaPortalActiva = false;
  transicionCinematicaActiva = false;
  pantallaJuego.classList.remove(
    "portal-finalizado",
    "secuencia-apertura-portal-activa",
    "cinematica-final-portal-activa",
  );

  btnPista.disabled = false;
  btnSalirJuego.disabled = false;
  btnSiguiente.disabled = false;
  btnReintentar.disabled = false;
  teclado.querySelectorAll(".letra").forEach((boton) => {
    boton.disabled = false;
  });
  actualizarControlesDev();
}

async function reanudarCinematicaFinalPortal() {
  if (
    cinematicaPortalActiva ||
    !portalAbierto ||
    escenarioActual !== 0 ||
    misionActual !== 9
  ) {
    return;
  }

  const capaPortal = contenedorEscenario.querySelector(".capa-portal-magico");
  if (!capaPortal) return;

  cinematicaPortalActiva = true;
  const secuenciaNarrativa = iniciarSecuenciaNarrativa();
  const secuencia = ++secuenciaAperturaPortal;
  const restaurarControles = bloquearControlesAperturaPortal();

  try {
    await esperarMovimiento(1000);
    await ejecutarCinematicaFinalPortal(capaPortal, secuencia);
  } catch (error) {
    console.error("[portal] No se pudo completar el viaje al Mundo 2", error);
  } finally {
    restaurarControles();

    if (secuencia === secuenciaAperturaPortal) {
      cinematicaPortalActiva = false;
    }

    finalizarSecuenciaNarrativa(secuenciaNarrativa);
  }
}

function obtenerTipoPruebaEspecial(escenario, mision) {
  if (escenario === 4) return historiaAzrak[mision]?.puzzle || "";
  if (escenario === 0 && mision === 2) return "ramas";
  if (escenario === 0 && mision === 5) return "lobos";
  if (escenario === 1 && mision === 2) return "vientos";
  if (escenario === 1 && mision === 4) return "oasis";
  if (escenario === 1 && mision === 7) return "espejos";
  if (escenario === 2 && mision === 1) return "sopa-celeste";
  if (escenario === 2 && mision === 3) return "campanas-celestes";
  if (escenario === 2 && mision === 8) return "sellos-aeralis";
  if (escenario === 3 && mision === 2) return "corrientes-hielo";
  if (escenario === 3 && mision === 6) return "laberinto-hielo";
  if (escenario === 3 && mision === 7) return "corazon-termico";
  return "";
}

function obtenerPruebaEspecialBosquePendiente() {
  if (escenarioActual === 0 && misionActual === 5) {
    return desafiosCompletados === 0 ? "lobos" : "";
  }
  if (desafiosCompletados !== 2) return "";
  return obtenerTipoPruebaEspecial(escenarioActual, misionActual);
}

function obtenerDueloAventuraPendiente() {
  if (escenarioActual === 4 && misionActual === 2 && estadoPrimerEncuentroShadow !== "completo") return "shadow_primero";
  if (escenarioActual === 1 && misionActual === 5 && desafiosCompletados >= desafiosPorMision && estadoEncuentroCalamo !== "completo") {
    return "calamo_desierto";
  }
  if (escenarioActual === 0 && misionActual === 1 && desafiosCompletados >= desafiosPorMision && estadoPruebaKairos !== "completo") {
    return "kairos_bosque";
  }
  if (escenarioActual === 4 && misionActual === 9) {
    return estadoFinalAzrak === "shadow" ? "shadow_final" : estadoFinalAzrak === "azrak" ? "azrak_final" : "";
  }
  if (escenarioActual === 0 && misionActual === 9 && !portalAbierto) {
    return "guardiana";
  }
  if (escenarioActual === 1 && misionActual === 9 && !mundoDosCompletado) {
    return "mago_desierto";
  }
  if (escenarioActual === 2 && misionActual === 9 && !mundoTresCompletado) {
    return "nimbus_cumbres";
  }
  if (escenarioActual === 3 && misionActual === 5 && !primerDueloNivorCompletado) {
    return "nivor_glacial";
  }
  if (escenarioActual === 3 && misionActual === 9 && !mundoCuatroCompletado) {
    return "nivor_cero_absoluto";
  }
  return "";
}

function iniciarPuzzleAzrak(tipo) {
  cerrarPuzzleAzrak?.();
  etiquetaPruebaBosque.textContent = "REINO DE AZRAK · PUZZLE";
  tituloPruebaBosque.textContent = { "runas-azrak": "El puente de las runas", "sellos-azrak": "Los cuatro juramentos", "eclipse-azrak": "Luz entre las sombras" }[tipo];
  instruccionPruebaBosque.textContent = tipo === "runas-azrak"
    ? "Encontrá las cinco runas. Usá los botones o dos dedos para ampliar y arrastrá la escena para explorar."
    : tipo === "eclipse-azrak" ? "Encontrá siete diferencias. Ampliá las imágenes y arrastrá para comparar cada rincón."
    : "Resolvé el mecanismo para continuar. Podés reiniciarlo sin perder corazones.";
  btnRepetirPruebaBosque.textContent = "↻ Reiniciar puzzle";
  cerrarPuzzleAzrak = AzrakWorld.mountPuzzle(puzzleCumbres, tipo, () => void completarPruebaEspecialBosque(tipo), { sound: reproducirSonido, record:registrarAccionPuzzleOnline });
}

let idiomaPuzzle = 'es';
let liberarIdiomaPuzzle = null;
function estadoPuzzleOnline(kind){return globalThis.AdventureOnline?.handles(escenarioActual,misionActual,kind)?AdventureOnline.view().detail:null;}
function registrarAccionPuzzleOnline(kind,payload){
  if(estadoPuzzleOnline(kind))void AdventureOnline.action('puzzle',payload);
}
function obtenerDatosSopaCumbres() { return PuzzleLessons.search(idiomaPuzzle, letrasSopaCumbres, palabrasSopaCumbres); }
function obtenerRondasSellosAeralis() { return PuzzleLessons.seals[idiomaPuzzle] || rondasSellosAeralis; }

function abrirPruebaEspecialBosque(tipo) {
  if (!tipo || pruebaEspecialBosqueActiva) return;

  idiomaPuzzle = contextoPalabrasCombate?.language || I18n.language;
  liberarIdiomaPuzzle = I18n.lockLanguage();
  pruebaEspecialBosqueActiva = tipo;
  estadoPruebaBosque.textContent = "";
  focoPrevioPruebaBosque = document.activeElement;
  modalPruebaBosque.classList.remove("oculto", "prueba-completada");
  modalPruebaBosque.classList.toggle(
    "prueba-desierto",
    ["vientos", "oasis", "espejos"].includes(tipo),
  );
  const esPruebaCumbres = [
    "sopa-celeste",
    "campanas-celestes",
    "sellos-aeralis",
  ].includes(tipo);
  const esPruebaHielo = ["corrientes-hielo", "laberinto-hielo", "corazon-termico"].includes(tipo);
  const esPruebaAzrak = tipo.endsWith("-azrak");
  modalPruebaBosque.classList.toggle("prueba-azrak", esPruebaAzrak);
  modalPruebaBosque.classList.toggle("prueba-cumbres", esPruebaCumbres);
  modalPruebaBosque.classList.toggle("prueba-hielo", esPruebaHielo);
  pantallaJuego.classList.add("prueba-bosque-activa");
  puzzleRamasDeslizante.classList.toggle("oculto", tipo !== "ramas");
  puzzleMemoriaLobos.classList.toggle("oculto", tipo !== "lobos");
  puzzleVientosDesierto.classList.toggle("oculto", tipo !== "vientos");
  puzzleOasisDesierto.classList.toggle("oculto", tipo !== "oasis");
  puzzleEspejosDesierto.classList.toggle("oculto", tipo !== "espejos");
  puzzleCumbres.classList.toggle("oculto", !(esPruebaCumbres || esPruebaHielo || esPruebaAzrak));
  btnRepetirPruebaBosque.disabled = false;
  btnSalirPruebaBosque.disabled = false;

  if (esPruebaAzrak) {
    iniciarPuzzleAzrak(tipo);
    return;
  }

  if (tipo === "ramas") {
    etiquetaPruebaBosque.textContent = "PRUEBA DEL SENDERO";
    tituloPruebaBosque.textContent = "Abrí un paso junto al árbol caído";
    instruccionPruebaBosque.textContent =
      "Armá las filas 1-2-3, 4-5-6 y 7-8-vacío. Tocá solamente una pieza iluminada para moverla al espacio que dice ACÁ.";
    btnRepetirPruebaBosque.textContent = "↻ Reiniciar fácil";
    iniciarPuzzleRamasDeslizante();
    return;
  }

  if (tipo === "vientos") {
    etiquetaPruebaBosque.textContent = "PRUEBA DEL CIRCUITO SOLAR";
    tituloPruebaBosque.textContent = "Llevá la energía al núcleo";
    instruccionPruebaBosque.textContent =
      "Girá los canales de piedra para llevar la luz al núcleo central. El tablero tiene desvíos y callejones sin salida: que un canal se ilumine no significa que vayas por el camino correcto.";
    btnRepetirPruebaBosque.textContent = "↻ Desordenar canales";
    iniciarPuzzleVientosDesierto();
    return;
  }

  if (tipo === "oasis") {
    etiquetaPruebaBosque.textContent = "PRUEBA DEL ESPEJISMO";
    tituloPruebaBosque.textContent = "Encontrá el oasis verdadero";
    instruccionPruebaBosque.textContent =
      "Superá tres rondas. En cada una compará ondas, cantidad de palmeras y color del destello entre cuatro oasis.";
    btnRepetirPruebaBosque.textContent = "↻ Cambiar los espejismos";
    iniciarPuzzleOasisDesierto();
    return;
  }

  if (tipo === "espejos") {
    etiquetaPruebaBosque.textContent = "PRUEBA DEL TEMPLO SOLAR";
    tituloPruebaBosque.textContent = "Conducí el rayo hasta la puerta";
    instruccionPruebaBosque.textContent =
      "Alineá cinco espejos vinculados. Al girar uno también cambia el siguiente, así que deberás pensar la secuencia.";
    btnRepetirPruebaBosque.textContent = "↻ Desordenar espejos";
    iniciarPuzzleEspejosDesierto();
    return;
  }

  if (esPruebaHielo) {
    iniciarPuzzleCumbres(tipo);
    return;
  }

  if (esPruebaCumbres) {
    iniciarPuzzleCumbres(tipo);
    return;
  }

  etiquetaPruebaBosque.textContent = "PRUEBA DE LOS AULLIDOS";
  tituloPruebaBosque.textContent = "Recordá el orden de las miradas";
  instruccionPruebaBosque.textContent =
    "Observá qué ojos brillan y después repetí la secuencia. Superá tres rondas para alejar a la manada.";
  btnRepetirPruebaBosque.textContent = "👁 Volver a observar";
  iniciarPuzzleMemoriaLobos();
}

function cerrarPruebaEspecialBosque() {
  if (!pruebaEspecialBosqueActiva) return;
  cerrarPuzzleAzrak?.();
  cerrarPuzzleAzrak = null;
  puzzleCumbres.setAttribute("role", "grid");
  modalPruebaBosque.classList.remove("prueba-azrak");

  detenerLaberintoHielo();
  secuenciaPruebaBosque += 1;
  secuenciaRedHielo += 1;
  punteroRedHieloActivo = false;
  secuenciaCampanasCumbres += 1;
  punteroSopaCumbresActivo = false;
  memoriaLobosAceptandoEntrada = false;
  botonesMemoriaLobos.forEach((boton) => {
    boton.disabled = true;
    boton.classList.remove("iluminado", "elegido", "error");
  });
  botonesVientosDesierto.forEach((boton) => (boton.disabled = true));
  botonesOasisDesierto.forEach((boton) => (boton.disabled = true));
  botonesEspejosDesierto.forEach((boton) => (boton.disabled = true));
  botonesPuzzleCumbres.forEach((boton) => (boton.disabled = true));
  modalPruebaBosque.classList.add("oculto");
  modalPruebaBosque.classList.remove(
    "prueba-completada",
    "prueba-desierto",
    "prueba-cumbres",
    "prueba-hielo",
  );
  pantallaJuego.classList.remove("prueba-bosque-activa");
  const focoAnterior = focoPrevioPruebaBosque;
  focoPrevioPruebaBosque = null;
  pruebaEspecialBosqueActiva = "";
  liberarIdiomaPuzzle?.();liberarIdiomaPuzzle = null;
  pruebaBosqueEnModoDemo = false;
  focoAnterior?.focus?.();
}

const ladoSopaCumbres = 10;
const letrasSopaCumbres = [
  "JGQSCSNMFG",
  "PCUITENENR",
  "BDEOFUBUÑV",
  "SLBORABBPJ",
  "OINROEOOTV",
  "BCHUWTADAI",
  "JXACNCSZXA",
  "SUZEIZJUGQ",
  "SMIVXEEDFY",
  "EVIJWJMVFH",
].join("");
const palabrasSopaCumbres = Object.freeze([
  { palabra: "NUBE", indices: [18, 27, 36, 45] },
  { palabra: "VIENTO", indices: [91, 82, 73, 64, 55, 46] },
  { palabra: "CIELO", indices: [4, 13, 22, 31, 40] },
]);

const rondasCampanasCumbres = Object.freeze([
  Object.freeze({ intercambios: 5, duracionPaso: 650 }),
  Object.freeze({ intercambios: 7, duracionPaso: 500 }),
  Object.freeze({ intercambios: 9, duracionPaso: 380 }),
]);

const rondasSellosAeralis = Object.freeze([
  {
    palabra: "AIRE",
    pista: "Lo que llena las Cumbres Celestes.",
    opciones: [["E", "O", "A", "U", "I"], ["A", "E", "O", "I", "U"], ["N", "R", "L", "S", "T"], ["A", "O", "E", "U", "I"]],
  },
  {
    palabra: "NUBE",
    pista: "Flota alrededor de las islas.",
    opciones: [["V", "C", "N", "M", "L"], ["A", "U", "O", "I", "E"], ["P", "D", "G", "B", "R"], ["O", "A", "E", "I", "U"]],
  },
  {
    palabra: "LIBRE",
    pista: "Así debe quedar Aeralis.",
    opciones: [["I", "T", "L", "R", "A"], ["A", "I", "E", "O", "U"], ["P", "B", "D", "G", "R"], ["N", "S", "R", "L", "T"], ["A", "O", "U", "E", "I"]],
  },
]);

let punteroSopaCumbresActivo = false;

function iniciarPuzzleCumbres(tipo) {
  if (pruebaEspecialBosqueActiva !== tipo) return;
  puzzleCumbres.className = `puzzle-cumbres puzzle-${tipo}`;
  puzzleCumbres.setAttribute(
    "aria-label",
    ["corrientes-hielo", "laberinto-hielo", "corazon-termico"].includes(tipo)
      ? "Prueba del Reino del Invierno Eterno"
      : "Prueba de Cumbres Celestes",
  );
  puzzleCumbres.replaceChildren();
  botonesPuzzleCumbres = [];
  btnRepetirPruebaBosque.textContent = "↻ Reiniciar prueba";

  if (tipo === "sopa-celeste") {
    iniciarSopaCeleste();
  } else if (tipo === "campanas-celestes") {
    iniciarCampanasCelestes();
  } else if (tipo === "sellos-aeralis") {
    iniciarSellosAeralis();
  } else if (tipo === "corrientes-hielo") {
    iniciarCorrientesHielo();
  } else if (tipo === "laberinto-hielo") {
    iniciarLaberintoHielo();
  } else if (tipo === "corazon-termico") {
    iniciarCorazonTermico();
  }
}

const mapaLaberintoHielo = Object.freeze([
  "111111111111111111111",
  "100010100000000010001",
  "111010101111101010101",
  "100010000000101000101",
  "101111111111101111101",
  "101000000000001010001",
  "101010111111111010111",
  "101010001000000010001",
  "101011101011111011101",
  "101010101000001000101",
  "101010101111111011101",
  "101000100000001000001",
  "101111101111101111101",
  "100000101000100000101",
  "111110101110111110101",
  "100010100000100000101",
  "111010111110101111101",
  "100010000010101000101",
  "101111111011101010101",
  "100000000000001010001",
  "111111111111111111111",
]);
const ladoLaberintoHielo = mapaLaberintoHielo.length;
const estadoLaberintoHielo = { x: 1.5, y: 1.5, vx: 0, vy: 0, ultimoTiempo: 0 };
let acumuladorLaberintoHielo=0,intervaloAutoridadLaberinto=null,entradaLaberintoPendiente=false;
let prediccionOnlineLaberinto=null,generacionOnlineLaberinto=0;

function esperarPuzzleHielo(milisegundos) {
  return new Promise((resolver) => window.setTimeout(resolver, milisegundos));
}

function detenerLaberintoHielo() {
  generacionOnlineLaberinto++;prediccionOnlineLaberinto=null;
  clearInterval(intervaloAutoridadLaberinto);intervaloAutoridadLaberinto=null;
  if (cuadroLaberintoHielo) cancelAnimationFrame(cuadroLaberintoHielo);
  cuadroLaberintoHielo = null;
  window.removeEventListener("deviceorientation", leerInclinacionLaberintoHielo);
  window.removeEventListener("keydown", manejarTeclaLaberintoHielo);
  window.removeEventListener("keyup", manejarTeclaLaberintoHielo);
  escuchandoInclinacionLaberinto = false;
  controlesLaberintoHielo = { x: 0, y: 0 };
  inclinacionLaberintoHielo = { x: 0, y: 0 };
}

function leerInclinacionLaberintoHielo(evento) {
  const beta = Math.max(-35, Math.min(35, Number(evento.beta) || 0)) / 24;
  const gamma = Math.max(-35, Math.min(35, Number(evento.gamma) || 0)) / 24;
  const angulo = Number(screen.orientation?.angle || window.orientation || 0);
  if (angulo === 90) inclinacionLaberintoHielo = { x: beta, y: -gamma };
  else if (angulo === -90 || angulo === 270) inclinacionLaberintoHielo = { x: -beta, y: gamma };
  else if (Math.abs(angulo) === 180) inclinacionLaberintoHielo = { x: -gamma, y: -beta };
  else inclinacionLaberintoHielo = { x: gamma, y: beta };
}

function manejarTeclaLaberintoHielo(evento) {
  if (pruebaEspecialBosqueActiva !== "laberinto-hielo") return;
  const valor = evento.type === "keydown" ? 1 : 0;
  if (evento.key === "ArrowLeft") controlesLaberintoHielo.x = -valor;
  else if (evento.key === "ArrowRight") controlesLaberintoHielo.x = valor;
  else if (evento.key === "ArrowUp") controlesLaberintoHielo.y = -valor;
  else if (evento.key === "ArrowDown") controlesLaberintoHielo.y = valor;
  else return;
  evento.preventDefault();
}

function hayChoqueLaberintoHielo(x, y) {
  const radio = 0.27;
  for (let fila = Math.floor(y - radio); fila <= Math.floor(y + radio); fila += 1) {
    for (let columna = Math.floor(x - radio); columna <= Math.floor(x + radio); columna += 1) {
      if (mapaLaberintoHielo[fila]?.[columna] !== "1") continue;
      const cercanoX = Math.max(columna, Math.min(x, columna + 1));
      const cercanoY = Math.max(fila, Math.min(y, fila + 1));
      if ((x - cercanoX) ** 2 + (y - cercanoY) ** 2 < radio ** 2) return true;
    }
  }
  return false;
}

function dibujarHuevoLaberintoHielo() {
  const huevo = puzzleCumbres.querySelector(".huevo-laberinto-hielo");
  if (!huevo) return;
  huevo.style.setProperty("--huevo-x", `${(estadoLaberintoHielo.x / ladoLaberintoHielo) * 100}%`);
  huevo.style.setProperty("--huevo-y", `${(estadoLaberintoHielo.y / ladoLaberintoHielo) * 100}%`);
  huevo.style.setProperty("--giro-huevo", `${estadoLaberintoHielo.vx * 16}deg`);
}

function animarLaberintoHielo(tiempo) {
  if (pruebaEspecialBosqueActiva !== "laberinto-hielo" || laberintoHieloCompletado) return;
  const delta = estadoLaberintoHielo.ultimoTiempo ? Math.min(.25,(tiempo-estadoLaberintoHielo.ultimoTiempo)/1000) : 1/60;
  estadoLaberintoHielo.ultimoTiempo=tiempo;acumuladorLaberintoHielo+=delta;
  const fuerza={x:controlesLaberintoHielo.x||inclinacionLaberintoHielo.x,y:controlesLaberintoHielo.y||inclinacionLaberintoHielo.y};
  if(prediccionOnlineLaberinto&&estadoPuzzleOnline('maze')){
    Object.assign(estadoLaberintoHielo,prediccionOnlineLaberinto.frame(tiempo,fuerza));
    acumuladorLaberintoHielo=0;
  }else{
    prediccionOnlineLaberinto=null;
    while(acumuladorLaberintoHielo>=AdventureMazePhysics.DT){
      Object.assign(estadoLaberintoHielo,AdventureMazePhysics.step(estadoLaberintoHielo,fuerza,mapaLaberintoHielo));
      acumuladorLaberintoHielo-=AdventureMazePhysics.DT;
    }
  }
  dibujarHuevoLaberintoHielo();

  if (Math.hypot(
    estadoLaberintoHielo.x - (ladoLaberintoHielo - 1.5),
    estadoLaberintoHielo.y - (ladoLaberintoHielo - 1.5),
  ) < 0.42 && (!estadoPuzzleOnline('maze') || estadoPuzzleOnline('maze').done)) {
    laberintoHieloCompletado = true;
    puzzleCumbres.querySelector(".meta-laberinto-hielo")?.classList.add("rescatado");
    estadoPruebaBosque.textContent = "¡El huevo llegó a salvo al nido boreal!";
    detenerLaberintoHielo();
    window.setTimeout(() => void completarPruebaEspecialBosque("laberinto-hielo"), 650);
    return;
  }
  cuadroLaberintoHielo = requestAnimationFrame(animarLaberintoHielo);
}

async function activarInclinacionLaberintoHielo(boton) {
  try {
    if (typeof window.DeviceOrientationEvent?.requestPermission === "function") {
      const permiso = await window.DeviceOrientationEvent.requestPermission();
      if (permiso !== "granted") throw new Error("permiso-denegado");
    }
    if (!escuchandoInclinacionLaberinto) {
      window.addEventListener("deviceorientation", leerInclinacionLaberintoHielo, { passive: true });
      escuchandoInclinacionLaberinto = true;
    }
    boton.textContent = "✓ Inclinación activa";
    boton.disabled = true;
    estadoPruebaBosque.textContent = "Incliná suavemente el teléfono y llevá el huevo hasta el nido.";
  } catch (_error) {
    estadoPruebaBosque.textContent = "No se pudo activar el sensor. Usá las flechas para guiar el huevo.";
  }
}

function iniciarLaberintoHielo() {
  detenerLaberintoHielo();
  etiquetaPruebaBosque.textContent = "PRUEBA DEL ÚLTIMO HUEVO";
  tituloPruebaBosque.textContent = "Guiá el huevo por el laberinto";
  instruccionPruebaBosque.textContent =
    "Incliná el celular para hacerlo rodar hasta el nido. También podés usar las flechas de la pantalla o del teclado.";
  btnRepetirPruebaBosque.textContent = "↻ Volver al inicio";
  laberintoHieloCompletado = false;
  Object.assign(estadoLaberintoHielo, { x: 1.5, y: 1.5, vx: 0, vy: 0, ultimoTiempo: 0 });
  acumuladorLaberintoHielo=0;entradaLaberintoPendiente=false;
  if(estadoPuzzleOnline('maze')){
    const intento=AdventureOnline.view().attemptId,generacion=generacionOnlineLaberinto;
    const predictor=AdventureMazeOnline.create({map:mapaLaberintoHielo,initial:estadoPuzzleOnline('maze'),now:performance.now()});
    prediccionOnlineLaberinto=predictor;
    let pendiente=false;
    intervaloAutoridadLaberinto=setInterval(async()=>{
      if(generacion!==generacionOnlineLaberinto)return;
      if(pruebaEspecialBosqueActiva!=='laberinto-hielo'||!estadoPuzzleOnline('maze')){clearInterval(intervaloAutoridadLaberinto);return;}
      if(pendiente)return;pendiente=true;
      const enviado=performance.now();
      try{
        const vista=await AdventureOnline.action('puzzle',{op:'input',x:controlesLaberintoHielo.x||inclinacionLaberintoHielo.x,y:controlesLaberintoHielo.y||inclinacionLaberintoHielo.y});
        if(generacion===generacionOnlineLaberinto&&prediccionOnlineLaberinto===predictor&&vista&&vista.attemptId===intento&&pruebaEspecialBosqueActiva==='laberinto-hielo'){
          predictor.reconcile(vista.detail,{sentAt:enviado,receivedAt:performance.now(),sequence:vista.sequence});
        }
      }finally{pendiente=false;}
    },100);
  }

  const tablero = document.createElement("div");
  tablero.className = "tablero-laberinto-hielo";
  tablero.style.setProperty("--lado-laberinto", `${ladoLaberintoHielo}`);
  tablero.setAttribute("role", "img");
  tablero.setAttribute("aria-label", "Laberinto de hielo. El huevo comienza arriba a la izquierda y el nido está abajo a la derecha.");
  mapaLaberintoHielo.forEach((fila, y) => [...fila].forEach((celda, x) => {
    if (celda !== "1") return;
    const pared = document.createElement("i");
    pared.className = "pared-laberinto-hielo";
    pared.style.setProperty("--columna", `${x}`);
    pared.style.setProperty("--fila", `${y}`);
    tablero.appendChild(pared);
  }));
  const meta = document.createElement("span");
  meta.className = "meta-laberinto-hielo";
  meta.style.left = `${((ladoLaberintoHielo - 1.5) / ladoLaberintoHielo) * 100}%`;
  meta.style.top = `${((ladoLaberintoHielo - 1.5) / ladoLaberintoHielo) * 100}%`;
  meta.setAttribute("aria-hidden", "true");
  const huevo = document.createElement("span");
  huevo.className = "huevo-laberinto-hielo";
  huevo.setAttribute("aria-hidden", "true");
  tablero.append(meta, huevo);

  const acciones = document.createElement("div");
  acciones.className = "controles-laberinto-hielo";
  const activar = document.createElement("button");
  activar.type = "button";
  activar.className = "activar-inclinacion-hielo";
  activar.textContent = "📱 Activar inclinación";
  activar.addEventListener("click", () => void activarInclinacionLaberintoHielo(activar));
  const direcciones = [["↑", 0, -1], ["←", -1, 0], ["↓", 0, 1], ["→", 1, 0]];
  const cruceta = document.createElement("div");
  cruceta.className = "cruceta-laberinto-hielo";
  direcciones.forEach(([etiqueta, x, y]) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = etiqueta;
    boton.setAttribute("aria-label", `Mover ${etiqueta}`);
    const comenzar = (evento) => {
      evento.preventDefault();
      controlesLaberintoHielo = { x, y };
    };
    const terminar = () => { controlesLaberintoHielo = { x: 0, y: 0 }; };
    boton.addEventListener("pointerdown", comenzar);
    boton.addEventListener("pointerup", terminar);
    boton.addEventListener("pointercancel", terminar);
    boton.addEventListener("pointerleave", terminar);
    cruceta.appendChild(boton);
  });
  acciones.append(activar, cruceta);
  puzzleCumbres.append(tablero, acciones);
  botonesPuzzleCumbres = [activar, ...cruceta.querySelectorAll("button")];
  estadoPruebaBosque.textContent = "Activá la inclinación o usá las flechas para comenzar.";
  dibujarHuevoLaberintoHielo();
  window.addEventListener("keydown", manejarTeclaLaberintoHielo, { passive: false });
  window.addEventListener("keyup", manejarTeclaLaberintoHielo, { passive: false });
  cuadroLaberintoHielo = requestAnimationFrame(animarLaberintoHielo);
}

function iniciarCorazonTermico() {
  etiquetaPruebaBosque.textContent = "PRUEBA DEL CORAZÓN TÉRMICO";
  tituloPruebaBosque.textContent = "Equilibrá los tres núcleos";
  instruccionPruebaBosque.textContent =
    "Cada toque cambia un núcleo y también el siguiente. Dejá los tres en celeste estable: ni congelados ni sobrecargados.";
  btnRepetirPruebaBosque.textContent = "↻ Reiniciar núcleos";
  estadosCorazonTermico = [2, 0, 2];
  movimientosCorazonTermico = 0;
  renderizarCorazonTermico();
}

function renderizarCorazonTermico() {
  puzzleCumbres.replaceChildren();
  const maquina = document.createElement("div");
  maquina.className = "maquina-corazon-termico";
  maquina.setAttribute("role", "group");
  maquina.setAttribute("aria-label", "Tres núcleos térmicos vinculados");
  botonesPuzzleCumbres = estadosCorazonTermico.map((estado, indice) => {
    const boton = document.createElement("button");
    const nombres = ["congelado", "estable", "sobrecargado"];
    boton.type = "button";
    boton.className = `nucleo-termico estado-${nombres[estado]}`;
    boton.innerHTML = `<span></span><strong>Núcleo ${indice + 1}</strong><small>${nombres[estado]}</small>`;
    boton.setAttribute("aria-label", `Núcleo ${indice + 1}: ${nombres[estado]}`);
    boton.addEventListener("click", () => ajustarNucleoTermico(indice));
    maquina.appendChild(boton);
    return boton;
  });
  const contador = document.createElement("p");
  contador.className = "movimientos-corazon-termico";
  contador.textContent = `${movimientosCorazonTermico} ajustes`;
  puzzleCumbres.append(maquina, contador);
  estadoPruebaBosque.textContent = estadosCorazonTermico.every((estado) => estado === 1)
    ? "¡El corazón térmico está estable!"
    : "Ajustá los núcleos. Cada control también modifica el siguiente.";
}

function ajustarNucleoTermico(indice) {
  if (pruebaEspecialBosqueActiva !== "corazon-termico") return;
  registrarAccionPuzzleOnline('thermal',{op:'rotate',index:indice});
  estadosCorazonTermico[indice] = (estadosCorazonTermico[indice] + 1) % 3;
  const siguiente = (indice + 1) % estadosCorazonTermico.length;
  estadosCorazonTermico[siguiente] = (estadosCorazonTermico[siguiente] + 1) % 3;
  movimientosCorazonTermico += 1;
  renderizarCorazonTermico();
  if (!estadosCorazonTermico.every((estado) => estado === 1)) return;
  botonesPuzzleCumbres.forEach((boton) => (boton.disabled = true));
  window.setTimeout(() => void completarPruebaEspecialBosque("corazon-termico"), 700);
}

function iniciarSopaCeleste() {
  etiquetaPruebaBosque.textContent = "PRUEBA DEL PUENTE DE PALABRAS";
  tituloPruebaBosque.textContent = "Encontrá las palabras ocultas";
  instruccionPruebaBosque.textContent =
    GameUI.resolve(GameUI.key('adventure.lessons.searchInstruction', {words: obtenerDatosSopaCumbres().words.map(x=>x.palabra).join(', ')}));
  inicioSeleccionSopaCumbres = null;
  trayectoSeleccionSopaCumbres = [];
  palabrasEncontradasSopaCumbres = new Set();

  const progreso = document.createElement("div");
  progreso.className = "progreso-puente-celeste";
  progreso.setAttribute("aria-label", "Tres tramos del puente por completar");
  progreso.innerHTML = "<i></i><i></i><i></i>";

  const lista = document.createElement("div");
  lista.className = "palabras-sopa-cumbres";
  obtenerDatosSopaCumbres().words.forEach(({ palabra }) => {
    const objetivo = document.createElement("span");
    objetivo.dataset.palabra = palabra;
    objetivo.textContent = palabra;
    lista.appendChild(objetivo);
  });

  const tablero = document.createElement("div");
  tablero.className = "tablero-sopa-cumbres";
  tablero.setAttribute("role", "grid");
  tablero.setAttribute("aria-label", "Sopa de letras de diez por diez");
  botonesPuzzleCumbres = [...obtenerDatosSopaCumbres().letters].map((letra, indice) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "letra-sopa-cumbres";
    boton.dataset.indice = `${indice}`;
    boton.textContent = letra;
    boton.setAttribute("role", "gridcell");
    boton.setAttribute("aria-label", `Letra ${letra}, fila ${Math.floor(indice / ladoSopaCumbres) + 1}, columna ${(indice % ladoSopaCumbres) + 1}`);
    boton.addEventListener("pointerdown", (evento) => {
      evento.preventDefault();
      tablero.setPointerCapture?.(evento.pointerId);
      punteroSopaCumbresActivo = true;
      comenzarSeleccionSopaCumbres(indice);
    });
    boton.addEventListener("keydown", (evento) => {
      if (evento.key !== "Enter" && evento.key !== " ") return;
      evento.preventDefault();
      seleccionarSopaCumbresConTeclado(indice);
    });
    tablero.appendChild(boton);
    return boton;
  });
  tablero.addEventListener("pointermove", actualizarArrastreSopaCumbres);
  tablero.addEventListener("pointerup", finalizarArrastreSopaCumbres);
  tablero.addEventListener("pointercancel", finalizarArrastreSopaCumbres);

  puzzleCumbres.append(progreso, lista, tablero);
  estadoPruebaBosque.textContent = "0 de 3 palabras · Cada hallazgo construye un tramo del puente.";
  botonesPuzzleCumbres[0]?.focus();
}

function comenzarSeleccionSopaCumbres(indice) {
  if (inicioSeleccionSopaCumbres === null) {
    inicioSeleccionSopaCumbres = indice;
    trayectoSeleccionSopaCumbres = [indice];
  } else {
    trayectoSeleccionSopaCumbres = AdventurePuzzles.obtenerTrayectoRecto(
      inicioSeleccionSopaCumbres,
      indice,
      ladoSopaCumbres,
    );
  }
  mostrarTrayectoSopaCumbres();
}

function actualizarArrastreSopaCumbres(evento) {
  if (!punteroSopaCumbresActivo || inicioSeleccionSopaCumbres === null) return;
  const elemento = document.elementFromPoint(evento.clientX, evento.clientY)?.closest(".letra-sopa-cumbres");
  if (!elemento || !puzzleCumbres.contains(elemento)) return;
  const indice = Number(elemento.dataset.indice);
  const trayecto = AdventurePuzzles.obtenerTrayectoRecto(
    inicioSeleccionSopaCumbres,
    indice,
    ladoSopaCumbres,
  );
  if (trayecto.length) {
    trayectoSeleccionSopaCumbres = trayecto;
    mostrarTrayectoSopaCumbres();
  }
}

function finalizarArrastreSopaCumbres() {
  punteroSopaCumbresActivo = false;
  if (trayectoSeleccionSopaCumbres.length > 1) validarTrayectoSopaCumbres();
}

function seleccionarSopaCumbresConTeclado(indice) {
  if (inicioSeleccionSopaCumbres === null) {
    inicioSeleccionSopaCumbres = indice;
    trayectoSeleccionSopaCumbres = [indice];
    mostrarTrayectoSopaCumbres();
    estadoPruebaBosque.textContent = "Ahora elegí la última letra de la palabra.";
    return;
  }
  trayectoSeleccionSopaCumbres = AdventurePuzzles.obtenerTrayectoRecto(
    inicioSeleccionSopaCumbres,
    indice,
    ladoSopaCumbres,
  );
  validarTrayectoSopaCumbres();
}

function mostrarTrayectoSopaCumbres() {
  botonesPuzzleCumbres.forEach((boton) => boton.classList.remove("seleccionada"));
  trayectoSeleccionSopaCumbres.forEach((indice) =>
    botonesPuzzleCumbres[indice]?.classList.add("seleccionada"),
  );
}

function validarTrayectoSopaCumbres() {
  const trayecto = [...trayectoSeleccionSopaCumbres];
  if(trayecto.length)registrarAccionPuzzleOnline('search',{op:'search',from:trayecto[0],to:trayecto.at(-1)});
  const texto = trayecto.map((indice) => obtenerDatosSopaCumbres().letters[indice]).join("");
  const palabra = obtenerDatosSopaCumbres().words.find(
    (objetivo) => objetivo.palabra === texto || objetivo.palabra === [...texto].reverse().join(""),
  );
  botonesPuzzleCumbres.forEach((boton) => boton.classList.remove("seleccionada"));
  inicioSeleccionSopaCumbres = null;
  trayectoSeleccionSopaCumbres = [];

  if (!palabra || palabrasEncontradasSopaCumbres.has(palabra.palabra)) {
    const tablero = puzzleCumbres.querySelector(".tablero-sopa-cumbres");
    tablero?.classList.add("error");
    setTimeout(() => tablero?.classList.remove("error"), 420);
    estadoPruebaBosque.textContent = "Esa línea no forma una palabra pendiente. Probá en otra dirección.";
    return;
  }

  palabrasEncontradasSopaCumbres.add(palabra.palabra);
  trayecto.forEach((indice) => botonesPuzzleCumbres[indice]?.classList.add("encontrada"));
  puzzleCumbres.querySelector(`[data-palabra="${palabra.palabra}"]`)?.classList.add("encontrada");
  const cantidad = palabrasEncontradasSopaCumbres.size;
  puzzleCumbres.querySelectorAll(".progreso-puente-celeste i")[cantidad - 1]?.classList.add("construido");
  reproducirSonido("cristalCasilla");

  if (cantidad === obtenerDatosSopaCumbres().words.length) {
    estadoPruebaBosque.textContent = "¡Las tres palabras reconstruyeron el puente celeste!";
    void completarPruebaEspecialBosque("sopa-celeste");
  } else {
    estadoPruebaBosque.textContent = `${cantidad} de 3 palabras · El puente ya tiene ${cantidad} tramo${cantidad === 1 ? "" : "s"}.`;
  }
}

let colorActivoRedHielo = "";
let caminosRedHielo = new Map();
let trayectoActivoRedHielo = [];
let extremoInicialRedHielo = null;
let coloresCompletadosRedHielo = new Set();
let punteroRedHieloActivo = false;
let secuenciaRedHielo = 0;
let ladoRedHielo = 8;
const rondasRedHielo = Object.freeze([
  Object.freeze({
    cian: Object.freeze([25, 30]),
    violeta: Object.freeze([2, 58]),
    dorado: Object.freeze([5, 61]),
  }),
  Object.freeze({
    cian: Object.freeze([12, 52]),
    violeta: Object.freeze([23, 16]),
    dorado: Object.freeze([47, 40]),
  }),
  Object.freeze({ cian: Object.freeze([4, 48]), violeta: Object.freeze([37, 43]), dorado: Object.freeze([32, 76]) }),
]);
let rondaRedHieloActual = 0;

function iniciarCorrientesHielo() {
  etiquetaPruebaBosque.textContent = "PRUEBA DE LA AURORA CONGELADA";
  tituloPruebaBosque.textContent = "Superá las tres redes de corrientes";
  instruccionPruebaBosque.textContent =
    "Uní los cristales del mismo color sin cruzar las corrientes de la aurora. Son tres rondas: la última tiene un tablero circular y caminos curvos.";
  rondaRedHieloActual = 0;
  prepararRondaRedHielo();
}

function obtenerExtremosRedHielo() {
  return rondasRedHielo[rondaRedHieloActual];
}

function prepararRondaRedHielo() {
  ladoRedHielo = rondaRedHieloActual === 2 ? 9 : 8;
  secuenciaRedHielo += 1;
  punteroRedHieloActivo = false;
  colorActivoRedHielo = "";
  caminosRedHielo = new Map();
  trayectoActivoRedHielo = [];
  extremoInicialRedHielo = null;
  coloresCompletadosRedHielo = new Set();
  puzzleCumbres.replaceChildren();

  const leyenda = document.createElement("div");
  leyenda.className = "leyenda-red-hielo";
  leyenda.innerHTML = `
    <span class="cian">❄ ↔ ❄ Celeste</span>
    <span class="violeta">❄ ↔ ❄ Morado</span>
    <span class="dorado">❄ ↔ ❄ Amarillo</span>`;
  const tablero = document.createElement("div");
  tablero.className = "tablero-red-hielo";
  tablero.classList.toggle("red-hielo-circular", rondaRedHieloActual === 2);
  tablero.setAttribute("role", "grid");
  tablero.setAttribute(
    "aria-label",
    `Red ${rondaRedHieloActual + 1} de ${rondasRedHielo.length}, de ${ladoRedHielo} por ${ladoRedHielo}, con tres pares de corrientes entrelazadas`,
  );

  botonesPuzzleCumbres = Array.from({ length: ladoRedHielo * ladoRedHielo }, (_, indice) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "celda-red-hielo";
    boton.dataset.indice = `${indice}`;
    if (rondaRedHieloActual === 2 && Math.hypot(Math.floor(indice / 9) - 4, indice % 9 - 4) > 4.6) {
      boton.disabled = true;
      boton.classList.add("fuera-circulo");
      boton.setAttribute("aria-hidden", "true");
    }
    const extremo = obtenerExtremoRedHielo(indice);
    if (extremo) {
      boton.classList.add("extremo", `energia-${extremo.color}`);
      boton.textContent = ({ cian: "◆", violeta: "●", dorado: "▲" })[extremo.color];
      boton.setAttribute("aria-label", `${"Cristal"} ${extremo.color}`);
    } else {
      boton.setAttribute("aria-label", `Casilla libre, fila ${Math.floor(indice / ladoRedHielo) + 1}, columna ${(indice % ladoRedHielo) + 1}`);
    }
    boton.addEventListener("pointerdown", (evento) => {
      evento.preventDefault();
      tablero.setPointerCapture?.(evento.pointerId);
      punteroRedHieloActivo = true;
      activarCeldaRedHielo(indice);
    });
    boton.addEventListener("keydown", (evento) => {
      if (evento.key !== "Enter" && evento.key !== " ") return;
      evento.preventDefault();
      activarCeldaRedHielo(indice);
    });
    tablero.appendChild(boton);
    return boton;
  });
  tablero.addEventListener("pointermove", actualizarArrastreRedHielo);
  tablero.addEventListener("pointerup", () => (punteroRedHieloActivo = false));
  tablero.addEventListener("pointercancel", () => (punteroRedHieloActivo = false));
  puzzleCumbres.append(leyenda, tablero);
  if (rondaRedHieloActual === 2) {
    const lineas = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    lineas.setAttribute("viewBox", "0 0 9 9");
    lineas.setAttribute("aria-hidden", "true");
    lineas.classList.add("lineas-aurora");
    tablero.append(lineas);
  }
  estadoPruebaBosque.textContent =
    `Red ${rondaRedHieloActual + 1} de ${rondasRedHielo.length} · 0 de 3 corrientes conectadas.`;
  botonesPuzzleCumbres.find(boton => !boton.disabled)?.focus();
}

function obtenerExtremoRedHielo(indice) {
  for (const [color, extremos] of Object.entries(obtenerExtremosRedHielo())) {
    const posicion = extremos.indexOf(indice);
    if (posicion !== -1) return { color, posicion };
  }
  return null;
}

function activarCeldaRedHielo(indice) {
  if (pruebaEspecialBosqueActiva !== "corrientes-hielo" || botonesPuzzleCumbres[indice]?.disabled) return;
  const extremo = obtenerExtremoRedHielo(indice);
  if (colorActivoRedHielo && extremo) {
    const ultimo = trayectoActivoRedHielo.at(-1);
    const esDestinoActivo =
      extremo.color === colorActivoRedHielo &&
      indice !== extremoInicialRedHielo &&
      AdventurePuzzles.sonCeldasAdyacentes(ultimo, indice, ladoRedHielo);
    const puedeCerrar =
      esDestinoActivo;
    if (!puedeCerrar) {
      caminosRedHielo.delete(colorActivoRedHielo);
      colorActivoRedHielo = "";
      trayectoActivoRedHielo = [];
      extremoInicialRedHielo = null;
    }
  }
  if (!colorActivoRedHielo) {
    if (!extremo) {
      estadoPruebaBosque.textContent = "Comenzá el camino desde un cristal.";
      return;
    }
    colorActivoRedHielo = extremo.color;
    registrarAccionPuzzleOnline('ice-path',{op:'path_start',color:extremo.color,start:indice});
    extremoInicialRedHielo = indice;
    trayectoActivoRedHielo = [indice];
    caminosRedHielo.set(extremo.color, [...trayectoActivoRedHielo]);
    coloresCompletadosRedHielo.delete(extremo.color);
    renderizarRedHielo();
    estadoPruebaBosque.textContent = `Trazando la corriente ${extremo.color}.`;
    return;
  }
  extenderCaminoRedHielo(indice);
}

function actualizarArrastreRedHielo(evento) {
  if (!punteroRedHieloActivo || !colorActivoRedHielo) return;
  const elemento = document.elementFromPoint(evento.clientX, evento.clientY)?.closest(".celda-red-hielo");
  if (!elemento || !puzzleCumbres.contains(elemento)) return;
  extenderCaminoRedHielo(Number(elemento.dataset.indice));
}

function extenderCaminoRedHielo(indice) {
  if (!colorActivoRedHielo || pruebaEspecialBosqueActiva !== "corrientes-hielo" || botonesPuzzleCumbres[indice]?.disabled) return;
  const ultimo = trayectoActivoRedHielo.at(-1);
  if (indice === ultimo || !AdventurePuzzles.sonCeldasAdyacentes(ultimo, indice, ladoRedHielo)) return;
  if (trayectoActivoRedHielo.at(-2) === indice) {
    trayectoActivoRedHielo.pop();
    caminosRedHielo.set(colorActivoRedHielo, [...trayectoActivoRedHielo]);
    renderizarRedHielo();
    return;
  }
  const ocupadoPorOtro = [...caminosRedHielo.entries()].some(
    ([color, camino]) => color !== colorActivoRedHielo && camino.includes(indice),
  );
  const extremo = obtenerExtremoRedHielo(indice);
  if (
    ocupadoPorOtro ||
    trayectoActivoRedHielo.includes(indice) ||
    (extremo && extremo.color !== colorActivoRedHielo)
  ) {
    estadoPruebaBosque.textContent = "Las corrientes no pueden cruzarse ni atravesar el extremo de otro color. Buscá otro desvío.";
    return;
  }

  trayectoActivoRedHielo.push(indice);
  caminosRedHielo.set(colorActivoRedHielo, [...trayectoActivoRedHielo]);
  renderizarRedHielo();
  if (extremo && indice !== extremoInicialRedHielo) {
    const colorCompletado = colorActivoRedHielo;
    registrarAccionPuzzleOnline('ice-path',{op:'path',color:colorCompletado,path:[...trayectoActivoRedHielo]});
    coloresCompletadosRedHielo.add(colorCompletado);
    colorActivoRedHielo = "";
    trayectoActivoRedHielo = [];
    extremoInicialRedHielo = null;
    reproducirSonido("cristalCasilla");
    const cantidad = coloresCompletadosRedHielo.size;
    if (cantidad === Object.keys(obtenerExtremosRedHielo()).length) {
      const hayOtraRonda = rondaRedHieloActual + 1 < rondasRedHielo.length;
      if (hayOtraRonda) {
        estadoPruebaBosque.textContent =
          `¡Red ${rondaRedHieloActual + 1} completada! ${rondaRedHieloActual === 1 ? "Ahora rodeá las corrientes en el círculo de hielo." : "La aurora cambió los cristales de lugar…"}`;
        botonesPuzzleCumbres.forEach((boton) => (boton.disabled = true));
        const secuencia = secuenciaRedHielo;
        setTimeout(() => {
          if (pruebaEspecialBosqueActiva === "corrientes-hielo" && secuencia === secuenciaRedHielo) {
            rondaRedHieloActual += 1;
            prepararRondaRedHielo();
          }
        }, prefiereReducirMovimiento.matches ? 80 : 650);
      } else {
        estadoPruebaBosque.textContent = "¡La aurora vuelve a fluir! Las criaturas recuperan su sendero entre la escarcha.";
        void completarPruebaEspecialBosque("corrientes-hielo");
      }
    } else {
      estadoPruebaBosque.textContent =
        `Red ${rondaRedHieloActual + 1} de ${rondasRedHielo.length} · ${cantidad} de 3 corrientes conectadas.`;
    }
  }
}

function renderizarRedHielo() {
  const capa = puzzleCumbres.querySelector(".lineas-aurora");
  if (capa) {
    capa.replaceChildren();
    caminosRedHielo.forEach((camino, color) => {
      if (camino.length < 2) return;
      const puntos = camino.map(i => [i % 9 + .5, Math.floor(i / 9) + .5]);
      let d = "M " + puntos[0].join(" ");
      for (let i = 1; i < puntos.length - 1; i++) {
        const p = puntos[i], next = puntos[i + 1];
        d += " Q " + p.join(" ") + " " + [(p[0]+next[0])/2,(p[1]+next[1])/2].join(" ");
      }
      d += " L " + puntos.at(-1).join(" ");
      const trazo = document.createElementNS("http://www.w3.org/2000/svg", "path");
      trazo.setAttribute("d", d);
      trazo.setAttribute("stroke", ({cian:"#74efff",violeta:"#d799ff",dorado:"#ffe78b"})[color]);
      capa.append(trazo);
    });
  }
  botonesPuzzleCumbres.forEach((boton) => {
    boton.classList.remove("camino-cian", "camino-violeta", "camino-dorado");
  });
  caminosRedHielo.forEach((camino, color) => {
    camino.forEach((indice) => botonesPuzzleCumbres[indice]?.classList.add(`camino-${color}`));
  });
}


function iniciarCampanasCelestes() {
  etiquetaPruebaBosque.textContent = "PRUEBA DE LA CHISPA CELESTE";
  tituloPruebaBosque.textContent = "Seguí la campana que oculta la chispa";
  instruccionPruebaBosque.textContent =
    "Mirá dónde se esconde la chispa, seguí esa campana durante la mezcla y elegila. Son tres rondas y cada una se mueve un poco más rápido.";
  btnRepetirPruebaBosque.textContent = "↻ Reiniciar campanas";
  rondaCampanasCumbresActual = 0;
  prepararRondaCampanasCumbres();
}

function esperarCampanasCumbres(milisegundos) {
  return new Promise((resolver) => window.setTimeout(resolver, milisegundos));
}

function nombrarPosicionCampanaCumbres(posicion) {
  return ["izquierda", "centro", "derecha"][posicion] || "";
}

function actualizarPosicionesCampanasCumbres(posiciones, duracionPaso) {
  botonesPuzzleCumbres.forEach((boton, identidad) => {
    const posicion = posiciones[identidad];
    boton.style.setProperty("--posicion-campana", `${posicion}`);
    boton.style.setProperty("--duracion-mezcla", `${duracionPaso}ms`);
    boton.setAttribute("aria-label", `Campana de la ${nombrarPosicionCampanaCumbres(posicion)}`);
  });
}

async function prepararRondaCampanasCumbres() {
  await globalThis.AdventureOnline?.flush();
  if (pruebaEspecialBosqueActiva !== "campanas-celestes") return;
  const configuracion = rondasCampanasCumbres[rondaCampanasCumbresActual];
  const secuencia = ++secuenciaCampanasCumbres;
  campanasCumbresAceptando = false;
  campanaReliquiaCumbres = estadoPuzzleOnline('bells')?.relic ?? Math.floor(Math.random() * 3);
  puzzleCumbres.replaceChildren();

  const cabecera = document.createElement("div");
  cabecera.className = "cabecera-campanas-cumbres";
  cabecera.innerHTML = `
    <strong>Ronda ${rondaCampanasCumbresActual + 1} de ${rondasCampanasCumbres.length}</strong>
    <span>${configuracion.intercambios} movimientos · velocidad ${rondaCampanasCumbresActual + 1}</span>`;

  const tablero = document.createElement("div");
  tablero.className = "tablero-campanas-cumbres";
  tablero.setAttribute("role", "group");
  tablero.setAttribute("aria-label", `Tres campanas celestes, ronda ${rondaCampanasCumbresActual + 1}`);
  const posiciones = [0, 1, 2];
  botonesPuzzleCumbres = posiciones.map((_, identidad) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "opcion-campana-cumbres";
    boton.disabled = true;
    boton.innerHTML = `
      <img class="reliquia-campana-cumbres"
        src="assets/images/puzzles/cumbres/chispa-celeste-v3.png?v=20260830-kairos-edades-1" alt="" aria-hidden="true">
      <img class="figura-campana-cumbres"
        src="assets/images/puzzles/cumbres/campana-celeste-v3.png?v=20260830-kairos-edades-1" alt="" aria-hidden="true">`;
    boton.addEventListener("click", () => elegirCampanaCumbres(identidad));
    tablero.appendChild(boton);
    return boton;
  });
  actualizarPosicionesCampanasCumbres(posiciones, configuracion.duracionPaso);
  puzzleCumbres.append(cabecera, tablero);
  botonesPuzzleCumbres[campanaReliquiaCumbres].classList.add("revelando");
  estadoPruebaBosque.textContent =
    `Ronda ${rondaCampanasCumbresActual + 1} de 3 · Mirá bien: esta campana guarda la chispa celeste.`;
  void mezclarCampanasCumbres(posiciones, configuracion, secuencia);
}

async function mezclarCampanasCumbres(posiciones, configuracion, secuencia) {
  await esperarCampanasCumbres(1350);
  if (secuencia !== secuenciaCampanasCumbres || pruebaEspecialBosqueActiva !== "campanas-celestes") return;
  botonesPuzzleCumbres[campanaReliquiaCumbres]?.classList.remove("revelando");
  estadoPruebaBosque.textContent = "Seguí la campana…";
  await esperarCampanasCumbres(420);

  const pares = [[0, 1], [1, 2], [0, 2]];
  const desfase = estadoPuzzleOnline('bells')?.offset ?? Math.floor(Math.random() * pares.length);
  for (let paso = 0; paso < configuracion.intercambios; paso += 1) {
    if (secuencia !== secuenciaCampanasCumbres || pruebaEspecialBosqueActiva !== "campanas-celestes") return;
    const [primera, segunda] = pares[(paso + desfase) % pares.length];
    [posiciones[primera], posiciones[segunda]] = [posiciones[segunda], posiciones[primera]];
    botonesPuzzleCumbres[primera].classList.add("cruzando-arriba");
    botonesPuzzleCumbres[segunda].classList.add("cruzando-abajo");
    actualizarPosicionesCampanasCumbres(posiciones, configuracion.duracionPaso);
    await esperarCampanasCumbres(configuracion.duracionPaso + 90);
    botonesPuzzleCumbres[primera].classList.remove("cruzando-arriba");
    botonesPuzzleCumbres[segunda].classList.remove("cruzando-abajo");
  }

  if (secuencia !== secuenciaCampanasCumbres || pruebaEspecialBosqueActiva !== "campanas-celestes") return;
  campanasCumbresAceptando = true;
  botonesPuzzleCumbres.forEach((boton) => (boton.disabled = false));
  estadoPruebaBosque.textContent =
    `Ronda ${rondaCampanasCumbresActual + 1} de 3 · ¿Bajo qué campana está la chispa?`;
  const botonIzquierdo = botonesPuzzleCumbres.find((_, identidad) => posiciones[identidad] === 0);
  botonIzquierdo?.focus();
}

function reproducirToqueCampanaCumbres() {
  const ConstructorAudio = window.AudioContext || window.webkitAudioContext;
  if (!ConstructorAudio) return;
  contextoAudioTeclasVersus ||= new ConstructorAudio();
  const contexto = contextoAudioTeclasVersus;
  if (contexto.state === "suspended") void contexto.resume().catch(() => {});
  const ahora = contexto.currentTime;
  // Parciales inarmónicos y caída breve para un golpe de campana de cristal.
  [1, 2.76, 5.4].forEach((parcial, indice) => {
    const tono = contexto.createOscillator();
    const volumen = contexto.createGain();
    tono.type = "sine";
    tono.frequency.setValueAtTime(740 * parcial, ahora);
    volumen.gain.setValueAtTime(0.0001, ahora);
    volumen.gain.exponentialRampToValueAtTime(0.12 / (indice + 1), ahora + 0.006);
    volumen.gain.exponentialRampToValueAtTime(0.0001, ahora + 0.6);
    tono.connect(volumen);
    volumen.connect(GameAudio.output(contexto));
    tono.onended = () => { tono.disconnect(); volumen.disconnect(); };
    tono.start(ahora);
    tono.stop(ahora + 0.62);
  });
}

function elegirCampanaCumbres(identidad) {
  if(campanasCumbresAceptando)registrarAccionPuzzleOnline('bells',{op:'choose',index:identidad});
  if (!campanasCumbresAceptando || pruebaEspecialBosqueActiva !== "campanas-celestes") return;
  reproducirToqueCampanaCumbres();
  campanasCumbresAceptando = false;
  botonesPuzzleCumbres.forEach((boton) => (boton.disabled = true));
  const secuencia = ++secuenciaCampanasCumbres;
  const botonElegido = botonesPuzzleCumbres[identidad];
  const botonCorrecto = botonesPuzzleCumbres[campanaReliquiaCumbres];
  botonCorrecto?.classList.add("revelando");

  if (identidad !== campanaReliquiaCumbres) {
    botonElegido?.classList.add("error");
    estadoPruebaBosque.textContent = "La chispa estaba bajo otra campana. Mirala otra vez y repetí esta ronda.";
    window.setTimeout(() => {
      if (secuencia === secuenciaCampanasCumbres && pruebaEspecialBosqueActiva === "campanas-celestes") {
        prepararRondaCampanasCumbres();
      }
    }, 1550);
    return;
  }

  botonCorrecto?.classList.add("acierto");
  reproducirSonido("cristalCasilla");
  rondaCampanasCumbresActual += 1;
  if (rondaCampanasCumbresActual === rondasCampanasCumbres.length) {
    estadoPruebaBosque.textContent = "¡Encontraste la chispa y abriste las corrientes del firmamento!";
    window.setTimeout(() => {
      if (secuencia === secuenciaCampanasCumbres && pruebaEspecialBosqueActiva === "campanas-celestes") {
        void completarPruebaEspecialBosque("campanas-celestes");
      }
    }, 1100);
    return;
  }

  estadoPruebaBosque.textContent =
    `¡Correcto! Preparando la ronda ${rondaCampanasCumbresActual + 1}, un poco más rápida…`;
  window.setTimeout(() => {
    if (secuencia === secuenciaCampanasCumbres && pruebaEspecialBosqueActiva === "campanas-celestes") {
      prepararRondaCampanasCumbres();
    }
  }, 1200);
}

function iniciarSellosAeralis() {
  etiquetaPruebaBosque.textContent = "PRISIÓN DEL FIRMAMENTO";
  tituloPruebaBosque.textContent = "Descifrá los sellos de Aeralis";
  instruccionPruebaBosque.textContent =
    "Girá los anillos y probá el sello. Solo después de probar, las letras acertadas brillarán un instante para orientarte.";
  rondaSellosCumbres = 0;
  renderizarRondaSellosAeralis();
}

function renderizarRondaSellosAeralis() {
  const ronda = obtenerRondasSellosAeralis()[rondaSellosCumbres];
  if (!ronda || pruebaEspecialBosqueActiva !== "sellos-aeralis") return;
  puzzleCumbres.replaceChildren();
  puzzleCumbres.classList.remove("sello-rompiendose");
  secuenciaPistaSellosCumbres += 1;
  indicesSellosCumbres = ronda.opciones.map(() => 0);

  const cabecera = document.createElement("div");
  cabecera.className = "cabecera-sellos-aeralis";
  cabecera.innerHTML = `<span>Sello ${rondaSellosCumbres + 1} de ${obtenerRondasSellosAeralis().length}</span><strong>${ronda.pista}</strong>`;
  const anillos = document.createElement("div");
  anillos.className = "anillos-sellos-aeralis";
  anillos.setAttribute("role", "group");
  anillos.setAttribute("aria-label", `Combinación del sello ${rondaSellosCumbres + 1}`);

  botonesPuzzleCumbres = ronda.opciones.map((opciones, posicion) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "anillo-sello-aeralis";
    boton.dataset.posicion = `${posicion}`;
    boton.style.setProperty("--giro-anillo", "0deg");
    boton.innerHTML = `<span aria-hidden="true">✦</span><strong>${opciones[0]}</strong><small>GIRAR</small>`;
    boton.setAttribute("aria-label", `Anillo ${posicion + 1}, letra ${opciones[0]}. Activar para girar.`);
    boton.addEventListener("click", () => girarAnilloSelloAeralis(posicion));
    anillos.appendChild(boton);
    return boton;
  });
  const btnComprobar = document.createElement("button");
  btnComprobar.type = "button";
  btnComprobar.className = "btn-comprobar-sello-aeralis";
  btnComprobar.textContent = "✦ Probar sello";
  btnComprobar.addEventListener("click", comprobarSelloAeralis);
  const grieta = document.createElement("div");
  grieta.className = "grieta-sello-aeralis";
  grieta.setAttribute("aria-hidden", "true");
  puzzleCumbres.append(cabecera, anillos, btnComprobar, grieta);
  estadoPruebaBosque.textContent = `Sello ${rondaSellosCumbres + 1} de 3 · Formá la palabra completa antes de probar.`;
  botonesPuzzleCumbres[0]?.focus();
}

function girarAnilloSelloAeralis(posicion) {
  const ronda = obtenerRondasSellosAeralis()[rondaSellosCumbres];
  const opciones = ronda?.opciones[posicion];
  const boton = botonesPuzzleCumbres[posicion];
  if (!ronda || !opciones || !boton || boton.disabled) return;
  registrarAccionPuzzleOnline('rings',{op:'rotate',index:posicion});
  indicesSellosCumbres[posicion] = (indicesSellosCumbres[posicion] + 1) % opciones.length;
  const letra = opciones[indicesSellosCumbres[posicion]];
  boton.querySelector("strong").textContent = letra;
  boton.style.setProperty("--giro-anillo", `${indicesSellosCumbres[posicion] * (360 / opciones.length)}deg`);
  boton.setAttribute("aria-label", `Anillo ${posicion + 1}, letra ${letra}. Activar para girar.`);
  boton.classList.remove("pista-correcta");
  reproducirSonido("colocarPieza");
}

function comprobarSelloAeralis() {
  const ronda = obtenerRondasSellosAeralis()[rondaSellosCumbres];
  if (!ronda || pruebaEspecialBosqueActiva !== "sellos-aeralis") return;
  registrarAccionPuzzleOnline('rings',{op:'check'});
  const palabraActual = ronda.opciones
    .map((letras, indice) => letras[indicesSellosCumbres[indice]])
    .join("");
  if (palabraActual !== ronda.palabra) {
    const secuenciaPista = ++secuenciaPistaSellosCumbres;
    const posicionesCorrectas = botonesPuzzleCumbres.filter((boton, posicion) =>
      boton.querySelector("strong").textContent === ronda.palabra[posicion],
    );
    botonesPuzzleCumbres.forEach((boton) => boton.classList.remove("pista-correcta"));
    posicionesCorrectas.forEach((boton) => boton.classList.add("pista-correcta"));
    puzzleCumbres.classList.remove("error");
    void puzzleCumbres.offsetWidth;
    puzzleCumbres.classList.add("error");
    estadoPruebaBosque.textContent = posicionesCorrectas.length
      ? GameUI.resolve(GameUI.key('adventure.lessons.sealFeedback', {word: palabraActual, count: posicionesCorrectas.length}))
      : `“${palabraActual}” no abre el sello · Ninguna letra está bien ubicada todavía.`;
    reproducirSonido("error");
    setTimeout(() => {
      if (secuenciaPista !== secuenciaPistaSellosCumbres) return;
      posicionesCorrectas.forEach((boton) => boton.classList.remove("pista-correcta"));
    }, prefiereReducirMovimiento.matches ? 300 : 1150);
    return;
  }
  secuenciaPistaSellosCumbres += 1;
  botonesPuzzleCumbres.forEach((control) => {
    control.classList.remove("pista-correcta");
    control.disabled = true;
    control.classList.add("correcto");
  });
  puzzleCumbres.querySelector(".btn-comprobar-sello-aeralis").disabled = true;
  puzzleCumbres.classList.remove("error");
  puzzleCumbres.classList.add("sello-rompiendose");
  reproducirSonido("cristalCasilla");
  estadoPruebaBosque.textContent = `¡${ronda.palabra}! El sello se está quebrando.`;
  setTimeout(() => {
    if (pruebaEspecialBosqueActiva !== "sellos-aeralis") return;
    rondaSellosCumbres += 1;
    if (rondaSellosCumbres === obtenerRondasSellosAeralis().length) {
      estadoPruebaBosque.textContent = GameUI.resolve(GameUI.key('adventure.lessons.sealsComplete', {words: obtenerRondasSellosAeralis().map(x=>x.palabra).join(', ')}));
      void completarPruebaEspecialBosque("sellos-aeralis");
    } else {
      renderizarRondaSellosAeralis();
    }
  }, prefiereReducirMovimiento.matches ? 180 : 760);
}

function iniciarPuzzleRamasDeslizante() {
  if (pruebaEspecialBosqueActiva !== "ramas") return;

  estadoTableroRamas = globalThis.AdventureOnline?.handles(escenarioActual,misionActual,'slide')
    ? AdventureOnline.view().board.map(n=>n===-1?null:n) : AdventurePuzzles.crearTableroMezclado(6);
  movimientosPuzzleRamas = 0;
  tableroRamasDeslizante.classList.remove("resuelto", "movimiento-invalido");
  estadoPruebaBosque.textContent =
    "Objetivo: 1-2-3 / 4-5-6 / 7-8-ACÁ. Las piezas iluminadas son las que podés tocar.";
  renderizarPuzzleRamasDeslizante();
  tableroRamasDeslizante.querySelector("button:not(:disabled)")?.focus();
}

function renderizarPuzzleRamasDeslizante() {
  tableroRamasDeslizante.replaceChildren();
  const movimientosValidos = AdventurePuzzles.obtenerMovimientosValidos(
    estadoTableroRamas,
  );

  estadoTableroRamas.forEach((pieza, posicion) => {
    if (pieza === null) {
      const vacio = document.createElement("span");
      vacio.className = "espacio-vacio-ramas";
      vacio.setAttribute("role", "gridcell");
      vacio.setAttribute("aria-label", "Espacio vacío");
      vacio.dataset.puzzleLabel = "ACÁ";
      tableroRamasDeslizante.appendChild(vacio);
      return;
    }

    const boton = document.createElement("button");
    const fila = Math.floor(pieza / 3);
    const columna = pieza % 3;
    boton.type = "button";
    boton.className = "pieza-ramas-deslizante";
    boton.dataset.numero = `${pieza + 1}`;
    boton.style.backgroundPosition = `${columna * 50}% ${fila * 50}%`;
    boton.disabled = !movimientosValidos.includes(posicion);
    GameUI.attribute(boton, 'aria-label', GameUI.key(boton.disabled ? 'adventure.lessons.tileFixed' : 'adventure.lessons.tileMovable', {number: pieza + 1}));
    boton.addEventListener("click", () => moverPiezaPuzzleRamas(posicion));
    tableroRamasDeslizante.appendChild(boton);
  });
}

let movimientoRamasOnlineEnCurso=false;
async function moverPiezaPuzzleRamas(posicion) {
  if (pruebaEspecialBosqueActiva !== "ramas") return;
  if(movimientoRamasOnlineEnCurso)return;
  if(globalThis.AdventureOnline?.handles(escenarioActual,misionActual,'slide')){
    if(!AdventurePuzzles.obtenerMovimientosValidos(estadoTableroRamas).includes(posicion))return;
    movimientoRamasOnlineEnCurso=true;
    const vista=await AdventureOnline.action('tile',{index:posicion});
    movimientoRamasOnlineEnCurso=false;
    if(pruebaEspecialBosqueActiva!=='ramas')return;
    if(!vista){iniciarPuzzleRamasDeslizante();return;}
  }

  const resultado = AdventurePuzzles.moverPieza(estadoTableroRamas, posicion);
  if (!resultado.movida) {
    tableroRamasDeslizante.classList.remove("movimiento-invalido");
    void tableroRamasDeslizante.offsetWidth;
    tableroRamasDeslizante.classList.add("movimiento-invalido");
    return;
  }

  estadoTableroRamas = resultado.estado;
  movimientosPuzzleRamas += 1;
  reproducirSonido("colocarPieza");
  renderizarPuzzleRamasDeslizante();
  estadoPruebaBosque.textContent = `${movimientosPuzzleRamas} ${
    movimientosPuzzleRamas === 1 ? "movimiento" : "movimientos"
  }. Tocá una pieza iluminada junto a ACÁ.`;

  if (!AdventurePuzzles.estaOrdenado(estadoTableroRamas)) {
    tableroRamasDeslizante.querySelector("button:not(:disabled)")?.focus();
    return;
  }

  tableroRamasDeslizante.classList.add("resuelto");
  estadoPruebaBosque.textContent = "¡El sendero está completo! Ya encontraste cómo superar el árbol.";
  void completarPruebaEspecialBosque("ramas");
}

const ladoTableroVientoDesierto = 7;
const origenVientoDesierto = 42;
const nucleoVientoDesierto = 24;
const caminoEnergiaVientoDesierto = [
  42, 43, 44, 45, 46, 47, 48, 41, 34, 27, 20, 13, 6,
  5, 4, 3, 2, 1, 0, 7, 14, 21, 28, 29, 30, 23, 16,
  17, 18, 25, 24,
];
// Estos ramales reciben luz si se toma un giro equivocado y terminan cerrados.
const desviosVientoDesierto = [
  [30, 37, 36, 35],
  [16, 15, 8, 9, 10],
  [18, 11, 12, 19, 26, 33, 32, 31, 38],
];

function iniciarPuzzleVientosDesierto() {
  if (pruebaEspecialBosqueActiva !== "vientos") return;

  tiposCanalesVientoDesierto = Array.from({ length: ladoTableroVientoDesierto ** 2 }, () => ({
    tipo: "bloqueado",
    objetivo: 0,
  }));

  caminoEnergiaVientoDesierto.forEach((casilla, posicion) => {
    if (casilla === nucleoVientoDesierto) {
      tiposCanalesVientoDesierto[casilla] = { tipo: "nucleo", objetivo: 0 };
      return;
    }

    const anterior = posicion === 0
      ? "S"
      : direccionEntreCasillas(casilla, caminoEnergiaVientoDesierto[posicion - 1]);
    const siguiente = direccionEntreCasillas(
      casilla,
      caminoEnergiaVientoDesierto[posicion + 1],
    );
    tiposCanalesVientoDesierto[casilla] = crearCanalParaDirecciones(
      anterior,
      siguiente,
    );
  });

  desviosVientoDesierto.forEach((ramal) => {
    ramal.slice(1).forEach((casilla, offset) => {
      const posicion = offset + 1;
      const entrada = direccionEntreCasillas(casilla, ramal[posicion - 1]);
      tiposCanalesVientoDesierto[casilla] = posicion === ramal.length - 1
        ? { tipo: "ciego", objetivo: ["N", "E", "S", "O"].indexOf(entrada) }
        : crearCanalParaDirecciones(entrada, direccionEntreCasillas(casilla, ramal[posicion + 1]));
    });
  });

  orientacionesVientosDesierto = tiposCanalesVientoDesierto.map(
    ({ tipo, objetivo }) => {
      if (tipo === "nucleo" || tipo === "bloqueado") return 0;
      const desplazamientos = tipo === "recto" ? [1, 3] : [1, 2, 3];
      return (
        objetivo +
        desplazamientos[Math.floor(Math.random() * desplazamientos.length)]
      ) % 4;
    },
  );
  movimientosVientosDesierto = 0;
  if(estadoPuzzleOnline('channels'))orientacionesVientosDesierto=[...estadoPuzzleOnline('channels').values];
  estadoPruebaBosque.textContent =
    "Conectá la entrada solar con el núcleo. Cuidado: los desvíos también se iluminan, pero algunos terminan sin salida.";
  renderizarPuzzleVientosDesierto();
  botonesVientosDesierto[0]?.focus();
}

function direccionEntreCasillas(origen, destino) {
  const diferencia = destino - origen;
  if (diferencia === -ladoTableroVientoDesierto) return "N";
  if (diferencia === 1) return "E";
  if (diferencia === ladoTableroVientoDesierto) return "S";
  return "O";
}

function crearCanalParaDirecciones(primera, segunda) {
  const direcciones = new Set([primera, segunda]);
  if (direcciones.has("N") && direcciones.has("S")) {
    return { tipo: "recto", objetivo: 0 };
  }
  if (direcciones.has("E") && direcciones.has("O")) {
    return { tipo: "recto", objetivo: 1 };
  }
  if (direcciones.has("N") && direcciones.has("E")) {
    return { tipo: "curva", objetivo: 0 };
  }
  if (direcciones.has("E") && direcciones.has("S")) {
    return { tipo: "curva", objetivo: 1 };
  }
  if (direcciones.has("S") && direcciones.has("O")) {
    return { tipo: "curva", objetivo: 2 };
  }
  return { tipo: "curva", objetivo: 3 };
}

function obtenerAberturasCanal(indice) {
  const canal = tiposCanalesVientoDesierto[indice];
  if (canal.tipo === "bloqueado") return [];
  if (canal.tipo === "nucleo") return ["E"];
  const bases = canal.tipo === "ciego" ? [0] : canal.tipo === "recto" ? [0, 2] : [0, 1];
  const nombres = ["N", "E", "S", "O"];
  return bases.map(
    (direccion) => nombres[(direccion + orientacionesVientosDesierto[indice]) % 4],
  );
}

function obtenerCanalesEnergizados() {
  const energizados = new Set();
  if (!obtenerAberturasCanal(origenVientoDesierto).includes("S")) return energizados;

  const pendientes = [origenVientoDesierto];
  energizados.add(origenVientoDesierto);
  const desplazamientos = { N: -ladoTableroVientoDesierto, E: 1, S: ladoTableroVientoDesierto, O: -1 };
  const opuestas = { N: "S", E: "O", S: "N", O: "E" };

  while (pendientes.length) {
    const actual = pendientes.shift();
    const fila = Math.floor(actual / ladoTableroVientoDesierto);
    const columna = actual % ladoTableroVientoDesierto;
    obtenerAberturasCanal(actual).forEach((direccion) => {
      if (direccion === "N" && fila === 0) return;
      if (direccion === "S" && fila === ladoTableroVientoDesierto - 1) return;
      if (direccion === "E" && columna === ladoTableroVientoDesierto - 1) return;
      if (direccion === "O" && columna === 0) return;
      const vecina = actual + desplazamientos[direccion];
      if (
        energizados.has(vecina) ||
        !obtenerAberturasCanal(vecina).includes(opuestas[direccion])
      ) {
        return;
      }
      energizados.add(vecina);
      pendientes.push(vecina);
    });
  }

  return energizados;
}

function renderizarPuzzleVientosDesierto() {
  const energizados = obtenerCanalesEnergizados();
  tableroVientosDesierto.replaceChildren();

  tiposCanalesVientoDesierto.forEach((canal, indice) => {
    if (canal.tipo === "bloqueado") {
      const muro = document.createElement("span");
      muro.className = "canal-viento canal-bloqueado";
      muro.setAttribute("role", "gridcell");
      muro.setAttribute("aria-label", "Bloque de piedra sin canal");
      muro.innerHTML = "<span></span>";
      tableroVientosDesierto.appendChild(muro);
      return;
    }

    if (canal.tipo === "nucleo") {
      const nucleo = document.createElement("span");
      nucleo.className = `canal-viento nucleo-viento${energizados.has(indice) ? " energizado" : ""}`;
      nucleo.setAttribute("role", "gridcell");
      nucleo.setAttribute(
        "aria-label",
        energizados.has(indice) ? "Núcleo central activado" : "Núcleo central sin energía, entrada por la derecha",
      );
      nucleo.innerHTML = "<span>✦</span>";
      tableroVientosDesierto.appendChild(nucleo);
      return;
    }

    const boton = document.createElement("button");
    boton.type = "button";
    boton.dataset.puzzleLabel = "☀ ENTRADA";
    boton.className = `canal-viento canal-${canal.tipo}${energizados.has(indice) ? " energizado" : ""}${indice === origenVientoDesierto ? " canal-origen" : ""}`;
    boton.dataset.viento = `${indice}`;
    boton.style.setProperty(
      "--giro-canal",
      `${orientacionesVientosDesierto[indice] * 90}deg`,
    );
    boton.setAttribute("role", "gridcell");
    GameUI.attribute(boton, 'aria-label', GameUI.key('adventure.lessons.channelLabel', {
      row: Math.floor(indice / ladoTableroVientoDesierto) + 1, column: indice % ladoTableroVientoDesierto + 1,
      type: GameUI.key('adventure.lessons.channelType.' + canal.tipo),
      directions: obtenerAberturasCanal(indice).map(direccion => idiomaPuzzle === 'en' && direccion === 'O' ? 'W' : direccion).join(', '),
      power: GameUI.key(energizados.has(indice) ? 'adventure.lessons.powered' : 'adventure.lessons.unpowered'),
    }));
    boton.innerHTML = "<span></span>";
    boton.addEventListener("click", () => girarObeliscoViento(indice));
    tableroVientosDesierto.appendChild(boton);
  });

  botonesVientosDesierto = [
    ...tableroVientosDesierto.querySelectorAll("button.canal-viento"),
  ];
  return energizados;
}

function girarObeliscoViento(indice) {
  if (pruebaEspecialBosqueActiva !== "vientos") return;
  registrarAccionPuzzleOnline('channels',{op:'rotate',index:indice});

  orientacionesVientosDesierto[indice] =
    (orientacionesVientosDesierto[indice] + 1) % 4;
  movimientosVientosDesierto += 1;
  reproducirSonido("colocarPieza");
  const energizados = renderizarPuzzleVientosDesierto();
  const recorridoCompleto = energizados.has(nucleoVientoDesierto);

  if (!recorridoCompleto) {
    estadoPruebaBosque.textContent = `${movimientosVientosDesierto} ${
      movimientosVientosDesierto === 1 ? "movimiento" : "movimientos"
    }. El núcleo sigue sin energía. Revisá los giros y los caminos sin salida.`;
    tableroVientosDesierto.querySelector(`[data-viento="${indice}"]`)?.focus();
    return;
  }

  estadoPruebaBosque.textContent =
    "¡La energía llegó al núcleo! El observatorio revela el camino.";
  void completarPruebaEspecialBosque("vientos");
}

function iniciarPuzzleOasisDesierto() {
  if (pruebaEspecialBosqueActiva !== "oasis") return;

  secuenciaPruebaBosque += 1;
  rondaOasisDesierto = 0;
  aciertosOasisDesierto = 0;
  prepararRondaOasisDesierto();
  botonesOasisDesierto[0]?.focus();
}

const cantidadRondasOasisDesierto = 3;
const coloresBrilloOasis = ["ninguno", "azul", "dorado"];

function mezclarLista(lista) {
  const copia = [...lista];
  for (let indice = copia.length - 1; indice > 0; indice -= 1) {
    const destino = Math.floor(Math.random() * (indice + 1));
    [copia[indice], copia[destino]] = [copia[destino], copia[indice]];
  }
  return copia;
}

function describirRasgosOasis(rasgos) {
  const agua = rasgos.ondas ? "agua con ondas" : "agua quieta";
  const palmeras = `${rasgos.palmeras} ${rasgos.palmeras === 1 ? "palmera" : "palmeras"}`;
  const brillo = rasgos.brillo === "ninguno" ? "sin destellos" : `destello ${rasgos.brillo}`;
  return `${agua}, ${palmeras} y ${brillo}`;
}

function crearClaveRasgosOasis(rasgos) {
  return `${rasgos.ondas}-${rasgos.palmeras}-${rasgos.brillo}`;
}

function crearPistaEnigmaOasis(rasgos) {
  const agua = rasgos.ondas
    ? "El agua no permanece quieta"
    : "La superficie no forma ondas";
  const palmeras =
    rasgos.palmeras === 1
      ? "hay menos de dos palmeras"
      : rasgos.palmeras === 2
        ? "hay más de una palmera, pero menos de tres"
        : "no hay una ni dos palmeras";
  const brillo =
    rasgos.brillo === "ninguno"
      ? "ninguna luz de color flota sobre ella"
      : rasgos.brillo === "azul"
        ? "su destello es frío como la noche"
        : "su destello tiene el color del sol";
  return `${agua}; ${palmeras}; ${brillo}.`;
}

function crearObjetivoOasisAleatorio() {
  const posibilidades = [];
  for (const ondas of [true, false]) {
    for (const palmeras of [1, 2, 3]) {
      for (const brillo of coloresBrilloOasis) {
        posibilidades.push({ ondas, palmeras, brillo });
      }
    }
  }
  const claveAnterior = objetivoOasisDesiertoActual
    ? crearClaveRasgosOasis(objetivoOasisDesiertoActual)
    : "";
  return mezclarLista(posibilidades).find(
    (opcion) => crearClaveRasgosOasis(opcion) !== claveAnterior,
  );
}

async function prepararRondaOasisDesierto() {
  await globalThis.AdventureOnline?.flush();
  const objetivo = estadoPuzzleOnline('oasis')?.goal || crearObjetivoOasisAleatorio();
  objetivoOasisDesiertoActual = objetivo;
  const indiceBrillo = coloresBrilloOasis.indexOf(objetivo.brillo);
  const palmeraSiguiente = (objetivo.palmeras % 3) + 1;
  const palmeraAnterior = ((objetivo.palmeras + 1) % 3) + 1;
  const opciones = estadoPuzzleOnline('oasis')?.choices || mezclarLista([
    objetivo,
    {
      ondas: objetivo.ondas,
      palmeras: palmeraSiguiente,
      brillo: coloresBrilloOasis[(indiceBrillo + 1) % coloresBrilloOasis.length],
    },
    {
      ondas: !objetivo.ondas,
      palmeras: objetivo.palmeras,
      brillo: coloresBrilloOasis[(indiceBrillo + 2) % coloresBrilloOasis.length],
    },
    {
      ondas: !objetivo.ondas,
      palmeras: palmeraAnterior,
      brillo: objetivo.brillo,
    },
  ]);
  oasisVerdaderoDesierto = opciones.findIndex(opcion=>crearClaveRasgosOasis(opcion)===crearClaveRasgosOasis(objetivo));
  botonesOasisDesierto.forEach((boton, indice) => {
    const rasgos = opciones[indice];
    boton.disabled = false;
    boton.classList.remove("error", "elegido");
    boton.dataset.ondas = `${rasgos.ondas}`;
    boton.dataset.palmeras = `${rasgos.palmeras}`;
    boton.dataset.brillo = rasgos.brillo;
    boton.setAttribute(
      "aria-label",
      `${boton.querySelector("strong").textContent}: ${describirRasgosOasis(rasgos)}`,
    );
  });
  pistaOasisDesierto.textContent = `Ronda ${rondaOasisDesierto + 1} de ${cantidadRondasOasisDesierto} · ${crearPistaEnigmaOasis(objetivo)}`;
  estadoPruebaBosque.textContent =
    "Cada rasgo aparece en más de una imagen. Combiná las tres pistas para encontrar el oasis.";
}

function elegirOasisDesierto(indice) {
  if (pruebaEspecialBosqueActiva !== "oasis") return;
  registrarAccionPuzzleOnline('oasis',{op:'choose',index:indice});

  const boton = botonesOasisDesierto[indice];
  if (indice !== oasisVerdaderoDesierto) {
    boton.classList.add("error");
    botonesOasisDesierto.forEach((opcion) => (opcion.disabled = true));
    estadoPruebaBosque.textContent =
      "Era un espejismo. La ilusión cambia de lugar y aparece una inscripción nueva…";
    reproducirSonido("error");
    const secuencia = secuenciaPruebaBosque;
    setTimeout(() => {
      if (
        pruebaEspecialBosqueActiva === "oasis" &&
        secuencia === secuenciaPruebaBosque
      ) {
        prepararRondaOasisDesierto();
        botonesOasisDesierto[0]?.focus();
      }
    }, 620);
    return;
  }

  boton.classList.add("elegido");
  botonesOasisDesierto.forEach((opcion) => (opcion.disabled = true));
  reproducirSonido("acertar");
  aciertosOasisDesierto += 1;
  rondaOasisDesierto += 1;

  if (aciertosOasisDesierto >= cantidadRondasOasisDesierto) {
    estadoPruebaBosque.textContent =
      "¡Descifraste los tres oasis! El espejismo se rompe y Zafir queda libre.";
    void completarPruebaEspecialBosque("oasis");
    return;
  }

  estadoPruebaBosque.textContent = `¡Correcto! Se abre la inscripción de la ronda ${rondaOasisDesierto + 1}.`;
  const secuencia = secuenciaPruebaBosque;
  setTimeout(() => {
    if (
      pruebaEspecialBosqueActiva === "oasis" &&
      secuencia === secuenciaPruebaBosque
    ) {
      prepararRondaOasisDesierto();
    }
  }, 720);
}

function iniciarPuzzleEspejosDesierto() {
  if (pruebaEspecialBosqueActiva !== "espejos") return;

  const objetivos = [1, 3, 1, 3, 1];
  orientacionesEspejosDesierto = [...objetivos];
  movimientosEspejosDesierto = 0;
  const cantidadGiros = 9 + Math.floor(Math.random() * 5);
  for (let paso = 0; paso < cantidadGiros; paso += 1) {
    aplicarGiroEspejosVinculados(Math.floor(Math.random() * objetivos.length));
  }
  if (
    orientacionesEspejosDesierto.every(
      (orientacion, posicion) => orientacion === objetivos[posicion],
    )
  ) {
    aplicarGiroEspejosVinculados(Math.floor(Math.random() * objetivos.length));
  }
  rutaLuzEspejos.classList.remove("resuelta");
  if(estadoPuzzleOnline('mirrors'))orientacionesEspejosDesierto=[...estadoPuzzleOnline('mirrors').values];
  estadoPruebaBosque.textContent =
    "Los cinco espejos están conectados: cada toque gira el elegido y el siguiente.";
  renderizarPuzzleEspejosDesierto();
  botonesEspejosDesierto[0]?.focus();
}

function aplicarGiroEspejosVinculados(indice) {
  const siguiente = (indice + 1) % orientacionesEspejosDesierto.length;
  orientacionesEspejosDesierto[indice] =
    (orientacionesEspejosDesierto[indice] + 1) % 4;
  orientacionesEspejosDesierto[siguiente] =
    (orientacionesEspejosDesierto[siguiente] + 1) % 4;
}

function renderizarPuzzleEspejosDesierto() {
  const objetivos = [1, 3, 1, 3, 1];
  botonesEspejosDesierto.forEach((boton, indice) => {
    boton.disabled = false;
    boton.classList.toggle(
      "correcto",
      orientacionesEspejosDesierto[indice] === objetivos[indice],
    );
    boton.style.setProperty(
      "--giro-espejo",
      `${orientacionesEspejosDesierto[indice] * 45}deg`,
    );
  });
}

function girarEspejoDesierto(indice) {
  if (pruebaEspecialBosqueActiva !== "espejos") return;
  registrarAccionPuzzleOnline('mirrors',{op:'rotate',index:indice});

  const objetivos = [1, 3, 1, 3, 1];
  aplicarGiroEspejosVinculados(indice);
  movimientosEspejosDesierto += 1;
  reproducirSonido("cristalCasilla");
  renderizarPuzzleEspejosDesierto();

  const resuelto = orientacionesEspejosDesierto.every(
    (orientacion, posicion) => orientacion === objetivos[posicion],
  );
  if (!resuelto) {
    estadoPruebaBosque.textContent = `${movimientosEspejosDesierto} ${
      movimientosEspejosDesierto === 1 ? "movimiento" : "movimientos"
    }. Cada espejo arrastra al siguiente; seguí buscando la cadena completa.`;
    return;
  }

  rutaLuzEspejos.classList.add("resuelta");
  botonesEspejosDesierto.forEach((boton) => (boton.disabled = true));
  estadoPruebaBosque.textContent =
    "¡El rayo alcanzó el sello! La puerta del templo comienza a abrirse.";
  void completarPruebaEspecialBosque("espejos");
}

function iniciarPuzzleMemoriaLobos() {
  if (pruebaEspecialBosqueActiva !== "lobos") return;

  rondaMemoriaLobos = 0;
  escenaMemoriaLobos.classList.remove("lobos-retirandose");
  secuenciaMemoriaLobos = AdventurePuzzles.crearSecuenciaMemoria(3);
  entradaMemoriaLobos = [];
  estadoPruebaBosque.textContent = "Preparate: los ojos comenzarán a brillar en unos instantes.";
  actualizarProgresoMemoriaLobos();
  setTimeout(() => void mostrarSecuenciaMemoriaLobos(), 650);
}

function esperarPruebaBosque(duracion) {
  return new Promise((resolve) => setTimeout(resolve, duracion));
}

async function mostrarSecuenciaMemoriaLobos() {
  await globalThis.AdventureOnline?.flush();
  if(estadoPuzzleOnline('memory:wolves'))secuenciaMemoriaLobos=[...estadoPuzzleOnline('memory:wolves').values];
  if (pruebaEspecialBosqueActiva !== "lobos") return;

  const secuencia = ++secuenciaPruebaBosque;
  memoriaLobosAceptandoEntrada = false;
  entradaMemoriaLobos = [];
  btnRepetirPruebaBosque.disabled = true;
  botonesMemoriaLobos.forEach((boton) => {
    boton.disabled = true;
    boton.classList.remove("iluminado", "elegido", "error");
  });
  estadoPruebaBosque.textContent = `Ronda ${rondaMemoriaLobos + 1} de 3 · Observá con atención…`;

  await esperarPruebaBosque(prefiereReducirMovimiento.matches ? 250 : 500);
  for (const indice of secuenciaMemoriaLobos) {
    if (secuencia !== secuenciaPruebaBosque || pruebaEspecialBosqueActiva !== "lobos") return;
    botonesMemoriaLobos[indice].classList.add("iluminado");
    reproducirSonido("cristalCasilla");
    await esperarPruebaBosque(prefiereReducirMovimiento.matches ? 380 : 620);
    botonesMemoriaLobos[indice].classList.remove("iluminado");
    await esperarPruebaBosque(prefiereReducirMovimiento.matches ? 130 : 250);
  }

  if (secuencia !== secuenciaPruebaBosque || pruebaEspecialBosqueActiva !== "lobos") return;
  memoriaLobosAceptandoEntrada = true;
  btnRepetirPruebaBosque.disabled = false;
  botonesMemoriaLobos.forEach((boton) => (boton.disabled = false));
  estadoPruebaBosque.textContent = "Ahora repetí la secuencia tocando los ojos.";
  botonesMemoriaLobos[0]?.focus();
}

function elegirLoboMemoria(indice) {
  if (pruebaEspecialBosqueActiva !== "lobos" || !memoriaLobosAceptandoEntrada) return;
  registrarAccionPuzzleOnline('memory:wolves',{op:'choose',index:indice});

  const boton = botonesMemoriaLobos[indice];
  boton.classList.add("elegido");
  setTimeout(() => boton.classList.remove("elegido"), 280);
  entradaMemoriaLobos.push(indice);
  const posicion = entradaMemoriaLobos.length - 1;

  if (secuenciaMemoriaLobos[posicion] !== indice) {
    memoriaLobosAceptandoEntrada = false;
    botonesMemoriaLobos.forEach((item) => {
      item.disabled = true;
      item.classList.add("error");
    });
    estadoPruebaBosque.textContent = "Casi. Los lobos se ocultaron; observá la misma secuencia otra vez.";
    reproducirSonido("error");
    setTimeout(() => void mostrarSecuenciaMemoriaLobos(), 950);
    return;
  }

  reproducirSonido("acertar");
  if (entradaMemoriaLobos.length < secuenciaMemoriaLobos.length) {
    estadoPruebaBosque.textContent = `${entradaMemoriaLobos.length} de ${secuenciaMemoriaLobos.length} miradas recordadas.`;
    return;
  }

  memoriaLobosAceptandoEntrada = false;
  botonesMemoriaLobos.forEach((item) => (item.disabled = true));
  rondaMemoriaLobos += 1;
  actualizarProgresoMemoriaLobos();

  if (rondaMemoriaLobos >= 3) {
    estadoPruebaBosque.textContent = "¡Recordaste todas las miradas! La manada se aleja entre los árboles.";
    escenaMemoriaLobos.classList.add("lobos-retirandose");
    void completarPruebaEspecialBosque("lobos");
    return;
  }

  let siguiente = AdventurePuzzles.crearSecuenciaMemoria(1)[0];
  if (siguiente === secuenciaMemoriaLobos.at(-1)) siguiente = (siguiente + 1) % 4;
  secuenciaMemoriaLobos.push(siguiente);
  estadoPruebaBosque.textContent = `¡Ronda ${rondaMemoriaLobos} superada! La próxima secuencia será un poco más larga.`;
  setTimeout(() => void mostrarSecuenciaMemoriaLobos(), 900);
}

function actualizarProgresoMemoriaLobos() {
  [...progresoMemoriaLobos.children].forEach((marca, indice) => {
    marca.classList.toggle("completada", indice < rondaMemoriaLobos);
    marca.classList.toggle("actual", indice === rondaMemoriaLobos && rondaMemoriaLobos < 3);
  });
}

async function ejecutarEncuentroHombreLoboMision(fase = "desafio") {
  if (escenarioActual !== 0 || misionActual !== 5) return;
  const tema = CharacterMusic.startScene("hombre_lobo");

  const capa = document.createElement("div");
  const luna = document.createElement("span");
  const figura = document.createElement("img");
  const relato = document.createElement("p");
  const esperaCorta = prefiereReducirMovimiento.matches ? 180 : 760;
  const esperaTransformacion = prefiereReducirMovimiento.matches ? 240 : 950;

  capa.className = "encuentro-hombre-lobo-mision";
  capa.setAttribute("aria-live", "polite");
  luna.className = "luna-encuentro-lobo";
  figura.className = "figura-encuentro-lobo";
  figura.src = fase === "victoria"
    ? srcHombreLoboAullidoVersus
    : srcHombreLoboHumanoVersus;
  figura.alt = fase === "victoria"
    ? "El Guardián de la Luna aullando ante la manada"
    : "El viajero misterioso frente a Aren";
  relato.className = "relato-encuentro-lobo";
  relato.textContent = fase === "victoria"
    ? "El Guardián de la Luna acepta la derrota y alza la mirada hacia la luna."
    : "El desconocido reconoce que aprendiste el lenguaje de la manada…";
  capa.append(luna, figura, relato);
  contenedorEscenario.appendChild(capa);

  try {
    requestAnimationFrame(() => capa.classList.add("visible"));
    await esperarPruebaBosque(esperaCorta);

    if (fase === "victoria") {
      capa.classList.add("transformado", "aullando-victoria");
      relato.textContent = "Su aullido ordena a los lobos retirarse. El sendero queda abierto.";
      reproducirSonido("lobos");
      await esperarPruebaBosque(prefiereReducirMovimiento.matches ? 420 : 1900);
      capa.classList.add("saliendo");
      await esperarPruebaBosque(prefiereReducirMovimiento.matches ? 120 : 520);
      return;
    }

    figura.src = srcHombreLoboTransformacionVersus;
    figura.alt = "El viajero transformándose bajo la luz de la luna";
    capa.classList.add("transformando");
    relato.textContent = "La luz de la luna revela su verdadera naturaleza.";
    reproducirSonido("lobos");
    await esperarPruebaBosque(esperaTransformacion);

    figura.src = srcHombreLoboBaseVersus;
    figura.alt = "El Guardián de la Luna convertido en hombre lobo";
    capa.classList.add("transformado");
    relato.textContent = "Superaste la prueba.";
    await esperarPruebaBosque(prefiereReducirMovimiento.matches ? 420 : 1750);

    capa.classList.add("saliendo");
    await esperarPruebaBosque(prefiereReducirMovimiento.matches ? 120 : 520);
  } finally {
    capa.remove();
    tema.close();
  }
}

async function completarPruebaEspecialBosque(tipo) {
  if (pruebaEspecialBosqueActiva !== tipo) return;

  pruebaEspecialBosqueActiva = "completando";
  await globalThis.AdventureOnline?.flush();
  const secuencia = ++secuenciaPruebaBosque;
  btnRepetirPruebaBosque.disabled = true;
  btnSalirPruebaBosque.disabled = true;
  tableroRamasDeslizante.querySelectorAll("button").forEach((boton) => (boton.disabled = true));
  botonesMemoriaLobos.forEach((boton) => (boton.disabled = true));
  botonesVientosDesierto.forEach((boton) => (boton.disabled = true));
  botonesOasisDesierto.forEach((boton) => (boton.disabled = true));
  botonesEspejosDesierto.forEach((boton) => (boton.disabled = true));
  botonesPuzzleCumbres.forEach((boton) => (boton.disabled = true));
  modalPruebaBosque.classList.add("prueba-completada");
  cambiarPersonaje("celebrando");
  reproducirSecuenciaSonidos(["acertar", "victoria"]);

  await esperarPruebaBosque(prefiereReducirMovimiento.matches ? 700 : 1500);
  if (secuencia !== secuenciaPruebaBosque || pruebaEspecialBosqueActiva !== "completando") return;

  if (tipo === "eclipse-azrak") {
    const lume = contenedorEscenario.querySelector('.lume-azrak');
    if (lume) {
      lume.classList.replace('lume-cautiva', 'lume-libre');
      lume.querySelector('figcaption').textContent = '«Soy libre. Ahora vamos juntos»';
    }
  }

  if (pruebaBosqueEnModoDemo) {
    cerrarPruebaEspecialBosque();
    if (tipo === "oasis") await liberarMaguitoDeTrampaEspejismo();
    volverEstadoBaseExplorador();
    return;
  }

  if (tipo === "lobos") {
    cerrarPruebaEspecialBosque();
    await ejecutarEncuentroHombreLoboMision("desafio");
    void iniciarDueloAventura("hombre_lobo");
    return;
  }

  if (tipo === "oasis") {
    cerrarPruebaEspecialBosque();
    await liberarMaguitoDeTrampaEspejismo();
  }


  experiencia += 20;
  actualizarJugador();
  sonidoNarrativoPendiente = avanzarMision();
  btnSiguiente.textContent = "➡️ Siguiente misión";
  guardarProgreso();
  if (tipo !== "lobos") cerrarPruebaEspecialBosque();
  const mensajeCompleto = await mostrarMensajeDesafioSuperado();
  if (mensajeCompleto) continuarAventura();
}

const ladoMuralSantuario = 4;
const cantidadPiezasMuralSantuario = ladoMuralSantuario ** 2;

function mezclarPiezasMural(indices) {
  const resultado = [...indices];

  for (let indice = resultado.length - 1; indice > 0; indice -= 1) {
    const destino = Math.floor(Math.random() * (indice + 1));
    [resultado[indice], resultado[destino]] = [resultado[destino], resultado[indice]];
  }

  return resultado;
}

function crearPiezaMuralSantuario(indice) {
  const pieza = document.createElement("button");
  const fila = Math.floor(indice / ladoMuralSantuario);
  const columna = indice % ladoMuralSantuario;
  pieza.type = "button";
  pieza.className = "pieza-mural-santuario";
  pieza.dataset.indice = `${indice}`;
  pieza.setAttribute("aria-label", `Fragmento ${indice + 1} del mural`);
  pieza.style.setProperty("--fila-pieza", `${fila}`);
  pieza.style.setProperty("--columna-pieza", `${columna}`);
  pieza.addEventListener("pointerdown", iniciarArrastrePiezaMural);
  pieza.addEventListener("click", (evento) => evento.stopPropagation());
  pieza.addEventListener("keydown", (evento) => {
    if (evento.key !== "Enter" && evento.key !== " ") return;
    evento.preventDefault();
    seleccionarPiezaMural(pieza);
  });
  return pieza;
}

function crearTableroMuralSantuario() {
  tableroMuralSantuario.replaceChildren();
  bandejaMuralSantuario.replaceChildren();
  piezaSeleccionadaMural = null;
  btnRetirarPiezaMural.disabled = true;
  btnRetirarPiezaMural.disabled = true;
  btnRetirarPiezaMural.disabled = true;

  for (let indice = 0; indice < cantidadPiezasMuralSantuario; indice += 1) {
    const espacio = document.createElement("div");
    espacio.className = "espacio-mural-santuario";
    espacio.dataset.indice = `${indice}`;
    espacio.setAttribute("role", "gridcell");
    espacio.setAttribute("tabindex", "0");
    espacio.setAttribute("aria-label", `Espacio ${indice + 1}, vacío`);
    espacio.addEventListener("click", () => intentarEncajarPiezaMural(espacio));
    espacio.addEventListener("keydown", (evento) => {
      if (evento.key !== "Enter" && evento.key !== " ") return;
      evento.preventDefault();
      intentarEncajarPiezaMural(espacio);
    });
    tableroMuralSantuario.appendChild(espacio);
  }

  const orden = mezclarPiezasMural(Array.from({ length: cantidadPiezasMuralSantuario }, (_, indice) => indice));
  orden.forEach((indice) => bandejaMuralSantuario.appendChild(crearPiezaMuralSantuario(indice)));
}

function seleccionarPiezaMural(pieza) {
  if (!rompecabezasMuralActivo) return;

  piezaSeleccionadaMural?.classList.remove("seleccionada");
  piezaSeleccionadaMural = piezaSeleccionadaMural === pieza ? null : pieza;
  piezaSeleccionadaMural?.classList.add("seleccionada");
  btnRetirarPiezaMural.disabled = !piezaSeleccionadaMural?.closest(
    ".espacio-mural-santuario",
  );
  estadoMuralSantuario.textContent = piezaSeleccionadaMural
    ? `Fragmento ${Number(pieza.dataset.indice) + 1} seleccionado. Elegí un espacio para moverlo o intercambiarlo.`
    : `${contarEspaciosMuralOcupados()} de ${cantidadPiezasMuralSantuario} espacios ocupados`;
}

function iniciarArrastrePiezaMural(evento) {
  const pieza = evento.currentTarget;
  if (!rompecabezasMuralActivo || evento.button !== 0) return;

  evento.preventDefault();
  const idPuntero = evento.pointerId;
  const origen = pieza.closest(".espacio-mural-santuario");
  const rectangulo = pieza.getBoundingClientRect();
  const desfaseX = evento.clientX - rectangulo.left;
  const desfaseY = evento.clientY - rectangulo.top;
  const inicioX = evento.clientX;
  const inicioY = evento.clientY;
  let seMovio = false;
  let fantasma = null;

  pieza.setPointerCapture?.(idPuntero);

  const mover = (movimiento) => {
    if (movimiento.pointerId !== idPuntero) return;
    if (Math.hypot(movimiento.clientX - inicioX, movimiento.clientY - inicioY) > 6) {
      if (!seMovio) {
        seMovio = true;
        fantasma = crearFantasmaArrastreMural(pieza, rectangulo);
        pieza.classList.add("origen-arrastre");
      }
    }
    if (!seMovio) return;
    fantasma.style.left = `${movimiento.clientX - desfaseX}px`;
    fantasma.style.top = `${movimiento.clientY - desfaseY}px`;
  };

  const soltar = (fin) => {
    if (fin.pointerId !== idPuntero) return;
    window.removeEventListener("pointermove", mover);
    window.removeEventListener("pointerup", soltar);
    window.removeEventListener("pointercancel", cancelar);
    pieza.releasePointerCapture?.(idPuntero);

    if (!seMovio) {
      seleccionarPiezaMural(pieza);
      return;
    }

    const objetivo = document.elementFromPoint(fin.clientX, fin.clientY);
    const espacio = objetivo?.closest?.(".espacio-mural-santuario");
    const soltoEnBandeja = Boolean(
      objetivo?.closest?.(".bandeja-mural-santuario"),
    );
    limpiarFantasmaArrastreMural(pieza, fantasma);

    if (espacio) {
      intentarEncajarPiezaMural(espacio, pieza, origen);
      return;
    }

    if (soltoEnBandeja && origen) {
      retirarPiezaMuralSantuario(pieza, origen);
    }
  };

  const cancelar = (cancelacion) => {
    if (cancelacion.pointerId !== idPuntero) return;
    window.removeEventListener("pointermove", mover);
    window.removeEventListener("pointerup", soltar);
    window.removeEventListener("pointercancel", cancelar);
    pieza.releasePointerCapture?.(idPuntero);
    limpiarFantasmaArrastreMural(pieza, fantasma);
  };

  window.addEventListener("pointermove", mover);
  window.addEventListener("pointerup", soltar);
  window.addEventListener("pointercancel", cancelar);
}

function crearFantasmaArrastreMural(pieza, rectangulo) {
  const fantasma = pieza.cloneNode(true);
  fantasma.classList.remove("seleccionada", "colocada", "origen-arrastre");
  fantasma.classList.add("arrastrando");
  fantasma.removeAttribute("aria-label");
  fantasma.setAttribute("aria-hidden", "true");
  fantasma.tabIndex = -1;
  fantasma.style.width = `${rectangulo.width}px`;
  fantasma.style.height = `${rectangulo.height}px`;
  document.body.appendChild(fantasma);
  return fantasma;
}

function limpiarFantasmaArrastreMural(pieza, fantasma) {
  pieza.classList.remove("origen-arrastre");
  fantasma?.remove();
}

function limpiarEstilosArrastrePiezaMural(pieza) {
  pieza.classList.remove("arrastrando");
  pieza.style.removeProperty("width");
  pieza.style.removeProperty("height");
  pieza.style.removeProperty("left");
  pieza.style.removeProperty("top");
}

let movimientoMuralOnlineEnCurso=false;
async function intentarEncajarPiezaMural(
  espacio,
  pieza = piezaSeleccionadaMural,
  origenArrastre = null,
) {
  if (!rompecabezasMuralActivo || !pieza) return;

  const origen = origenArrastre || pieza.closest(".espacio-mural-santuario");
  if (origen === espacio) {
    limpiarSeleccionPiezaMural();
    return;
  }
  if(globalThis.AdventureOnline?.handles(escenarioActual,misionActual,'mural')){
    if(movimientoMuralOnlineEnCurso)return;
    movimientoMuralOnlineEnCurso=true;
    await AdventureOnline.action('mural_place',{piece:Number(pieza.dataset.indice),slot:Number(espacio.dataset.indice)});
    movimientoMuralOnlineEnCurso=false;
    if(!rompecabezasMuralActivo)return;
  }

  const ocupante = espacio.querySelector(":scope > .pieza-mural-santuario");
  limpiarEstilosArrastrePiezaMural(pieza);
  pieza.classList.remove("seleccionada");
  pieza.classList.add("colocada");

  if (ocupante && ocupante !== pieza) {
    if (origen) {
      origen.appendChild(ocupante);
      actualizarEspacioMural(origen);
    } else {
      ocupante.classList.remove("colocada");
      bandejaMuralSantuario.appendChild(ocupante);
    }
  }

  espacio.appendChild(pieza);
  actualizarEspacioMural(espacio);
  if (origen && origen !== espacio) actualizarEspacioMural(origen);
  limpiarSeleccionPiezaMural();
  reproducirSonido("colocarPieza");
  evaluarSolucionMuralSantuario();
}

function actualizarEspacioMural(espacio) {
  const ocupado = Boolean(
    espacio.querySelector(":scope > .pieza-mural-santuario"),
  );
  espacio.classList.toggle("ocupado", ocupado);
  espacio.setAttribute(
    "aria-label",
    `Espacio ${Number(espacio.dataset.indice) + 1}, ${ocupado ? "ocupado" : "vacío"}`,
  );
}

function limpiarSeleccionPiezaMural() {
  piezaSeleccionadaMural?.classList.remove("seleccionada");
  piezaSeleccionadaMural = null;
  btnRetirarPiezaMural.disabled = true;
}

async function retirarPiezaMuralSantuario(
  pieza = piezaSeleccionadaMural,
  origenArrastre = null,
) {
  if (!rompecabezasMuralActivo || !pieza) return;
  if(globalThis.AdventureOnline?.handles(escenarioActual,misionActual,'mural')){
    if(movimientoMuralOnlineEnCurso)return;
    movimientoMuralOnlineEnCurso=true;
    await AdventureOnline.action('mural_place',{piece:Number(pieza.dataset.indice),slot:-1});
    movimientoMuralOnlineEnCurso=false;
    if(!rompecabezasMuralActivo)return;
  }

  const origen = origenArrastre || pieza.closest(".espacio-mural-santuario");
  limpiarEstilosArrastrePiezaMural(pieza);
  pieza.classList.remove("colocada", "seleccionada");
  bandejaMuralSantuario.appendChild(pieza);
  if (origen) actualizarEspacioMural(origen);
  limpiarSeleccionPiezaMural();
  estadoMuralSantuario.textContent = `${contarEspaciosMuralOcupados()} de ${cantidadPiezasMuralSantuario} espacios ocupados`;
}

function evaluarSolucionMuralSantuario() {
  const espacios = [...tableroMuralSantuario.querySelectorAll(".espacio-mural-santuario")];
  const ocupadas = contarEspaciosMuralOcupados();
  estadoMuralSantuario.textContent = `${ocupadas} de ${cantidadPiezasMuralSantuario} espacios ocupados`;

  if (ocupadas < cantidadPiezasMuralSantuario) return;

  const resuelto = espacios.every((espacio) => {
    const pieza = espacio.querySelector(":scope > .pieza-mural-santuario");
    return pieza?.dataset.indice === espacio.dataset.indice;
  });

  if (resuelto) {
    completarRompecabezasMuralSantuario();
  } else {
    estadoMuralSantuario.textContent =
      "El mural aún no despierta. Reordená los fragmentos hasta revelar al dragón.";
  }
}

function contarEspaciosMuralOcupados() {
  return tableroMuralSantuario.querySelectorAll(
    ".espacio-mural-santuario > .pieza-mural-santuario",
  ).length;
}

function mostrarAyudaMuralSantuario() {
  if (!rompecabezasMuralActivo) return;

  clearTimeout(temporizadorAyudaMural);
  tableroMuralSantuario.classList.add("guia-activa");
  btnAyudaMuralSantuario.disabled = true;
  estadoMuralSantuario.textContent = "La imagen completa se mostrará durante unos segundos.";
  temporizadorAyudaMural = setTimeout(() => {
    tableroMuralSantuario.classList.remove("guia-activa");
    btnAyudaMuralSantuario.disabled = false;
    estadoMuralSantuario.textContent = `${contarEspaciosMuralOcupados()} de ${cantidadPiezasMuralSantuario} espacios ocupados`;
    temporizadorAyudaMural = null;
  }, 3200);
}

function completarRompecabezasMuralSantuario() {
  tableroMuralSantuario.classList.remove("guia-activa");
  tableroMuralSantuario.classList.add("completo");
  btnAyudaMuralSantuario.disabled = true;
  btnRetirarPiezaMural.disabled = true;
  btnSalirMuralSantuario.disabled = true;
  estadoMuralSantuario.textContent = "¡El mural del guardián ha despertado!";
  reproducirMusicaCinematica(
    musicaMuralDragon,
    "música del mural del dragón",
    0.58,
  );
  setTimeout(() => cerrarRompecabezasMuralSantuario(true), 1800);
}

let liberarIdiomaMural = null;
function abrirRompecabezasMuralSantuario() {
  if (rompecabezasMuralActivo) return Promise.resolve(false);

  liberarIdiomaMural = I18n.lockLanguage();
  rompecabezasMuralActivo = true;
  focoPrevioMural = document.activeElement;
  crearTableroMuralSantuario();
  tableroMuralSantuario.classList.remove("completo", "guia-activa");
  btnAyudaMuralSantuario.disabled = false;
  btnRetirarPiezaMural.disabled = true;
  btnSalirMuralSantuario.disabled = false;
  estadoMuralSantuario.textContent = `0 de ${cantidadPiezasMuralSantuario} espacios ocupados`;
  modalMuralSantuario.classList.remove("oculto");
  pantallaJuego.classList.add("rompecabezas-mural-activo");
  bandejaMuralSantuario.querySelector(".pieza-mural-santuario")?.focus();

  return new Promise((resolve) => {
    resolverRompecabezasMural = resolve;
  });
}

function cerrarRompecabezasMuralSantuario(completado) {
  if (!rompecabezasMuralActivo) return;

  clearTimeout(temporizadorAyudaMural);
  temporizadorAyudaMural = null;
  rompecabezasMuralActivo = false;
  liberarIdiomaMural?.();liberarIdiomaMural = null;
  modalMuralSantuario.classList.add("oculto");
  pantallaJuego.classList.remove("rompecabezas-mural-activo");
  piezaSeleccionadaMural = null;
  focoPrevioMural?.focus?.();
  focoPrevioMural = null;
  const resolver = resolverRompecabezasMural;
  resolverRompecabezasMural = null;
  resolver?.(completado);
}

async function completarSantuarioConMural() {
  if (cinematicaSantuarioActiva || rompecabezasMuralActivo) return;
  if(globalThis.AdventureOnline?.handles(0,8,'word'))await AdventureOnline.prepare(undefined,0,8,3,contextoPalabrasCombate.language);

  if (!muralSantuarioCompletado || globalThis.AdventureOnline?.handles(0,8,'mural')) {
    const completado = await abrirRompecabezasMuralSantuario();
    if (!completado) return;
    muralSantuarioCompletado = true;
    guardarProgreso();
  }

  await completarSantuarioConCinematica();
}

async function completarSantuarioConCinematica() {
  if (cinematicaSantuarioActiva) return;

  cinematicaSantuarioActiva = true;
  const secuenciaNarrativa = iniciarSecuenciaNarrativa();
  pantallaJuego.classList.add("cinematica-santuario-activa");
  btnSiguiente.classList.add("oculto");
  reproducirMusicaCinematica(
    musicaMuralDragon,
    "música del mural del dragón",
    0.58,
  );

  try {
    try {
      await esperarMovimiento(850);
      await ejecutarDespertarDragonSantuario();
      await ejecutarCinematicaSantuario();
    } catch (error) {
      console.error(
        "[cinematica-santuario] No se pudo completar la animación",
        error,
      );
      limpiarCinematicaSantuario();
    }

    cristalesObtenidos = Math.max(cristalesObtenidos, 1);
    actualizarJugador();
    sonidoNarrativoPendiente = avanzarMision();
    guardarProgreso();
    mensajePersonaje.textContent = "💎 ¡Cristal de la Sabiduría obtenido!";
    btnSiguiente.textContent = "➡️ Ir al Portal";
    btnSiguiente.classList.remove("oculto");
  } finally {
    detenerMusicaCinematica(musicaMuralDragon, 0.58);
    pantallaJuego.classList.remove("cinematica-santuario-activa");
    cinematicaSantuarioActiva = false;
    finalizarSecuenciaNarrativa(secuenciaNarrativa);
  }
}

async function probarDespertarDragonSantuario() {
  if (cinematicaSantuarioActiva) return;

  cinematicaSantuarioActiva = true;
  const secuenciaNarrativa = iniciarSecuenciaNarrativa();
  pantallaJuego.classList.add("cinematica-santuario-activa");
  reproducirMusicaCinematica(
    musicaMuralDragon,
    "música del mural del dragón",
    0.58,
  );

  try {
    await ejecutarDespertarDragonSantuario();
  } finally {
    detenerMusicaCinematica(musicaMuralDragon, 0.58);
    limpiarCinematicaSantuario();
    finalizarSecuenciaNarrativa(secuenciaNarrativa);
  }
}

async function ejecutarDespertarDragonSantuario() {
  detenerAmbienteCristal();

  const capa = document.createElement("div");
  const destello = document.createElement("div");
  const dialogo = document.createElement("div");
  const nombre = document.createElement("strong");
  const texto = document.createElement("p");
  const planos = [
    ["rompe-mural", "assets/images/elements/dragon-guardian-rompe-mural.png"],
    ["despierto", "assets/images/elements/dragon-guardian-despierto.png"],
    ["entrega-cristal", "assets/images/elements/dragon-guardian-entrega-cristal.png"],
  ].map(([nombrePlano, src]) => {
    const plano = document.createElement("img");
    plano.className = `plano-despertar-dragon plano-${nombrePlano}`;
    plano.alt = "";
    plano.draggable = false;
    plano.src = src;
    capa.appendChild(plano);
    return plano;
  });

  capa.className = "cinematica-despertar-dragon";
  destello.className = "destello-despertar-dragon";
  dialogo.className = "dialogo-despertar-dragon";
  dialogo.setAttribute("role", "status");
  dialogo.setAttribute("aria-live", "polite");
  nombre.textContent = "GUARDIÁN DEL BOSQUE";
  texto.textContent =
    "Has reconstruido el sello y superado las pruebas del bosque.";
  dialogo.append(nombre, texto);
  capa.append(destello, dialogo);
  // La capa vive fuera del escenario 16:9 para ocupar todo el viewport vertical.
  pantallaJuego.appendChild(capa);
  personajeImagen.classList.add("oculto-cinematica");

  await Promise.all(planos.map(esperarCargaImagen));

  planos[0].classList.add("visible");
  capa.classList.add("mural-rompiendose");
  sonidos.piedra.volume = 0.22;
  reproducirSonido("piedra");
  await esperarMovimiento(1900);
  detenerSonido("piedra");
  sonidos.piedra.volume = 1;

  planos[0].classList.remove("visible");
  planos[1].classList.add("visible");
  capa.classList.add("dragon-liberado");
  dialogo.classList.add("visible");
  reproducirSonido("cristalCasilla");
  await esperarMovimiento(2700);

  texto.textContent =
    "Tu valor demuestra que sos digno. Aceptá el Cristal de la Sabiduría; que su luz guíe tu camino.";
  dialogo.classList.add("segunda-frase");
  await esperarMovimiento(2500);

  planos[1].classList.remove("visible");
  planos[2].classList.add("visible");
  capa.classList.add("cristal-liberado");
  reproducirSonido("diamanteRecolectado");
  await esperarMovimiento(2400);

  dialogo.classList.remove("visible");
  capa.classList.add("saliendo");
  await esperarMovimiento(700);
  capa.remove();
  personajeImagen.classList.remove("oculto-cinematica");
}

async function ejecutarCinematicaSantuario() {
  detenerAmbienteCristal();

  const capa = document.createElement("div");
  const pulso = document.createElement("div");
  const destello = document.createElement("div");
  const velo = document.createElement("div");
  const mensaje = document.createElement("p");
  const mensajePrincipal = document.createElement("span");
  const mensajeProgreso = document.createElement("span");
  const poses = [
    ["acercandose", "assets/images/elements/explorador-acercandose-cristal.png"],
    ["extendiendo", "assets/images/elements/explorador-brazo-extendido.png"],
    ["sosteniendo", "assets/images/elements/explorador-sosteniendo-cristal.png"],
  ].map(([nombre, src]) => {
    const pose = document.createElement("img");
    pose.className = `pose-cinematica pose-${nombre}`;
    pose.alt = "";
    pose.draggable = false;
    pose.src = src;
    capa.appendChild(pose);
    return pose;
  });

  capa.className = "cinematica-santuario";
  capa.setAttribute("aria-hidden", "true");
  pulso.className = "pulso-final-cristal";
  destello.className = "destello-santuario-final";
  velo.className = "velo-final-santuario";
  mensaje.className = "mensaje-cristal-obtenido";
  mensajePrincipal.className = "mensaje-cristal-principal";
  mensajePrincipal.textContent = "¡Cristal de la Sabiduría obtenido!";
  mensajeProgreso.className = "mensaje-cristal-progreso";
  mensajeProgreso.textContent = "1 de 5 cristales encontrados";
  mensaje.append(mensajePrincipal, mensajeProgreso);
  capa.prepend(pulso);
  capa.append(destello, mensaje, velo);
  contenedorEscenario.appendChild(capa);
  personajeImagen.classList.add("oculto-cinematica");

  await Promise.all(poses.map(esperarCargaImagen));
  pulso.classList.add("activo");
  await esperarMovimiento(1150);

  activarPoseCinematica(poses, "pose-acercandose");
  capa.classList.add("explorador-acercandose");
  await esperarMovimiento(1650);

  activarPoseCinematica(poses, "pose-extendiendo");
  await esperarMovimiento(950);

  destello.classList.add("activo");
  activarPoseCinematica(poses, "pose-sosteniendo");
  mensaje.classList.add("visible");
  reproducirSonido("diamanteRecolectado");
  await esperarMovimiento(1150);

  activarPoseCinematica(poses, "pose-extendiendo");
  await volarCristalHaciaPanel();
  cristalesObtenidos = Math.max(cristalesObtenidos, 1);
  actualizarJugador();
  ranuraCristalBosque.classList.add("recibiendo");
  setTimeout(() => ranuraCristalBosque.classList.remove("recibiendo"), 900);

  mensaje.classList.add("progreso-visible");
  await esperarMovimiento(1650);
  mensaje.classList.add("saliendo");
  await esperarMovimiento(500);
  velo.classList.add("visible");
  await esperarMovimiento(850);
}

function activarPoseCinematica(poses, claseActiva) {
  poses.forEach((pose) => {
    pose.classList.toggle("visible", pose.classList.contains(claseActiva));
  });
}

async function volarCristalHaciaPanel() {
  const escena = contenedorEscenario.getBoundingClientRect();
  const destino = ranuraCristalBosque.getBoundingClientRect();
  const cristal = document.createElement("img");
  const inicioX = escena.left + escena.width * 0.61;
  const inicioY = escena.top + escena.height * 0.35;
  const destinoX = destino.left + destino.width / 2;
  const destinoY = destino.top + destino.height / 2;
  cristal.className = "cristal-volador-santuario";
  cristal.alt = "";
  cristal.src = "assets/images/elements/cristal-sabiduria-esmeralda.png";
  cristal.style.left = `${inicioX}px`;
  cristal.style.top = `${inicioY}px`;
  document.body.appendChild(cristal);
  await esperarCargaImagen(cristal);

  if (
    prefiereReducirMovimiento.matches ||
    saltoNarrativoSolicitado() ||
    !cristal.animate
  ) {
    detenerSonido("diamanteRecolectado");
    cristal.remove();
    return;
  }

  const puntoMedioX = inicioX + (destinoX - inicioX) * 0.52;
  const puntoMedioY = Math.min(inicioY, destinoY) - 55;
  detenerSonido("diamanteRecolectado");
  reproducirSonido("cristalCasilla");
  const vuelo = cristal.animate(
    [
      {
        left: `${inicioX}px`,
        top: `${inicioY}px`,
        opacity: 0,
        transform: "translate(-50%, -50%) scale(0.65) rotate(0deg)",
      },
      {
        left: `${inicioX}px`,
        top: `${inicioY - 8}px`,
        opacity: 1,
        transform: "translate(-50%, -50%) scale(0.82) rotate(4deg)",
        offset: 0.12,
      },
      {
        left: `${puntoMedioX}px`,
        top: `${puntoMedioY}px`,
        opacity: 1,
        transform: "translate(-50%, -50%) scale(0.68) rotate(-5deg)",
        offset: 0.58,
      },
      {
        left: `${destinoX}px`,
        top: `${destinoY}px`,
        opacity: 0.9,
        transform: "translate(-50%, -50%) scale(0.34) rotate(0deg)",
      },
    ],
    {
      duration: 1450,
      easing: "cubic-bezier(0.42, 0, 0.2, 1)",
      fill: "forwards",
    },
  );

  await esperarAnimacionNarrativa(vuelo);
  detenerSonido("cristalCasilla");
  cristal.remove();
}

function limpiarCinematicaSantuario() {
  pantallaJuego
    .querySelectorAll(".cinematica-santuario, .cinematica-despertar-dragon")
    .forEach((capa) => capa.remove());
  document
    .querySelectorAll(".cristal-volador-santuario")
    .forEach((cristal) => cristal.remove());
  personajeImagen.classList.remove("oculto-cinematica");
  pantallaJuego.classList.remove("cinematica-santuario-activa");
  cinematicaSantuarioActiva = false;
}

function actualizarAmbienteHojasMision() {
  detenerAmbienteHojas();

  if (
    escenarioActual !== 0 ||
    ![2, 7].includes(misionActual) ||
    prefiereReducirMovimiento.matches
  ) {
    return;
  }

  const capaHojas = document.createElement("div");
  capaHojas.className = `capa-hojas-viento${
    misionActual === 7 ? " capa-hojas-puente" : ""
  }`;
  capaHojas.setAttribute("aria-hidden", "true");
  contenedorEscenario.insertBefore(capaHojas, personajeImagen);

  programarRafagaHojas(secuenciaAmbienteHojas, capaHojas);
}

function programarRafagaHojas(secuencia, capaHojas) {
  const hojasPuente = misionActual === 7;
  const demora = aleatorioEntre(
    hojasPuente ? intervaloMinimoHojaPuente : intervaloMinimoRafagaHojas,
    hojasPuente ? intervaloMaximoHojaPuente : intervaloMaximoRafagaHojas,
  );

  temporizadorRafagaHojas = setTimeout(() => {
    if (
      secuencia !== secuenciaAmbienteHojas ||
      escenarioActual !== 0 ||
      ![2, 7].includes(misionActual) ||
      !pantallaJuego.classList.contains("activa") ||
      !capaHojas.isConnected
    ) {
      detenerAmbienteHojas();
      return;
    }

    crearRafagaHojas(capaHojas);
    programarRafagaHojas(secuencia, capaHojas);
  }, demora);
}

function crearRafagaHojas(capaHojas) {
  const ancho = capaHojas.clientWidth;
  const alto = capaHojas.clientHeight;
  const cantidadHojas =
    misionActual === 7
      ? Math.floor(aleatorioEntre(1, 3))
      : Math.floor(aleatorioEntre(4, 9));

  for (let indice = 0; indice < cantidadHojas; indice++) {
    crearHojaViento(capaHojas, ancho, alto);
  }
}

function crearHojaViento(capaHojas, ancho, alto) {
  const hoja = document.createElement("img");
  const hojasPuente = misionActual === 7;
  const entradas = hojasPuente
    ? ["izquierda", "derecha"]
    : ["arriba", "izquierda", "derecha"];
  const entrada = entradas[Math.floor(Math.random() * entradas.length)];
  const duracion = hojasPuente
    ? aleatorioEntre(6500, 9000)
    : aleatorioEntre(4800, 7200);
  const retraso = hojasPuente ? aleatorioEntre(0, 350) : aleatorioEntre(0, 700);
  const tamano = hojasPuente ? aleatorioEntre(18, 30) : aleatorioEntre(28, 54);
  let inicioX;
  let inicioY;
  let finX;
  let finY;

  if (entrada === "arriba") {
    inicioX = aleatorioEntre(0, ancho);
    inicioY = -tamano - 10;
    finX = inicioX + aleatorioEntre(-ancho * 0.3, ancho * 0.3);
    finY = alto + tamano + 20;
  } else if (entrada === "izquierda") {
    inicioX = -tamano - 10;
    inicioY = hojasPuente
      ? aleatorioEntre(alto * 0.34, alto * 0.52)
      : aleatorioEntre(0, alto * 0.7);
    finX = ancho + tamano + 20;
    finY = inicioY +
      (hojasPuente
        ? aleatorioEntre(-alto * 0.04, alto * 0.12)
        : aleatorioEntre(alto * 0.12, alto * 0.42));
  } else {
    inicioX = ancho + tamano + 10;
    inicioY = hojasPuente
      ? aleatorioEntre(alto * 0.34, alto * 0.52)
      : aleatorioEntre(0, alto * 0.7);
    finX = -tamano - 20;
    finY = inicioY +
      (hojasPuente
        ? aleatorioEntre(-alto * 0.04, alto * 0.12)
        : aleatorioEntre(alto * 0.12, alto * 0.42));
  }

  const recorridoX = finX - inicioX;
  const recorridoY = finY - inicioY;
  const onda = aleatorioEntre(hojasPuente ? 8 : 18, hojasPuente ? 20 : 48) *
    (Math.random() < 0.5 ? -1 : 1);
  const rotacionInicial = aleatorioEntre(-180, 180);
  const giroTotal =
    aleatorioEntre(420, 900) * (Math.random() < 0.5 ? -1 : 1);

  const numeroHoja = Math.random() < 0.5 ? 1 : 2;
  hoja.className = `hoja-viento hoja-viento-${numeroHoja}${
    hojasPuente ? " hoja-viento-puente" : ""
  }`;
  hoja.alt = "";
  hoja.draggable = false;
  hoja.src = `assets/images/elementos/hoja-${numeroHoja}.png?v=20260717-hojas-transparentes-1`;
  hoja.style.left = `${inicioX}px`;
  hoja.style.top = `${inicioY}px`;
  hoja.style.width = `${tamano}px`;
  hoja.style.setProperty("--duracion-hoja", `${duracion}ms`);
  hoja.style.setProperty("--retraso-hoja", `${retraso}ms`);

  [0.25, 0.5, 0.75, 1].forEach((progreso, indice) => {
    const sufijo = ["25", "50", "75", "100"][indice];
    const desviacion = progreso === 1 ? 0 : onda * (indice % 2 === 0 ? 1 : -1);
    hoja.style.setProperty(
      `--hoja-x-${sufijo}`,
      `${recorridoX * progreso}px`,
    );
    hoja.style.setProperty(
      `--hoja-y-${sufijo}`,
      `${recorridoY * progreso + desviacion}px`,
    );
    hoja.style.setProperty(
      `--hoja-rotacion-${sufijo}`,
      `${rotacionInicial + giroTotal * progreso}deg`,
    );
  });

  hoja.style.setProperty("--hoja-rotacion-inicial", `${rotacionInicial}deg`);
  capaHojas.appendChild(hoja);

  const eliminarHoja = () => hoja.remove();
  hoja.addEventListener("animationend", eliminarHoja, { once: true });
  setTimeout(eliminarHoja, duracion + retraso + 500);
}

function actualizarTormentaMision() {
  detenerTormenta();

  if (escenarioActual !== 0 || misionActual !== 3) return;

  const capaTormenta = document.createElement("div");
  const lluviaCercana = document.createElement("div");
  const destello = document.createElement("div");
  const secuencia = secuenciaTormenta;

  capaTormenta.className = "capa-tormenta";
  capaTormenta.setAttribute("aria-hidden", "true");
  lluviaCercana.className = "lluvia-cercana";
  destello.className = "destello-rayo";
  capaTormenta.appendChild(lluviaCercana);
  capaTormenta.appendChild(destello);
  contenedorEscenario.appendChild(capaTormenta);

  programarRayo(secuencia, capaTormenta, destello);
}

function actualizarNieblaMision() {
  detenerNiebla();

  if (escenarioActual !== 0 || misionActual !== 4) return;

  const capaNiebla = document.createElement("div");
  const configuraciones = [
    { nombre: "lejana", duracion: [31, 38], retraso: -17 },
    { nombre: "media", duracion: [37, 46], retraso: -29 },
    { nombre: "cercana", duracion: [52, 65], retraso: -41 },
  ];
  const secuencia = secuenciaNiebla;

  capaNiebla.className = "capa-niebla";
  capaNiebla.setAttribute("aria-hidden", "true");

  configuraciones.forEach(({ nombre, duracion, retraso }) => {
    const franja = document.createElement("div");
    franja.className = `niebla niebla-${nombre}`;
    franja.style.setProperty(
      "--duracion-niebla",
      `${aleatorioEntre(duracion[0], duracion[1]).toFixed(2)}s`,
    );
    franja.style.setProperty(
      "--retraso-niebla",
      `${retraso - aleatorioEntre(0, 11).toFixed(2)}s`,
    );
    franja.style.setProperty(
      "--desfase-vertical-niebla",
      `${aleatorioEntre(-2.5, 2.5).toFixed(2)}%`,
    );

    if (!prefiereReducirMovimiento.matches) {
      franja.addEventListener("animationiteration", () => {
        if (secuencia !== secuenciaNiebla || !franja.isConnected) return;

        const variacion = aleatorioEntre(0.94, 1.07);
        const nuevaDuracion =
          aleatorioEntre(duracion[0], duracion[1]) * variacion;
        franja.style.setProperty(
          "--duracion-niebla",
          `${nuevaDuracion.toFixed(2)}s`,
        );
        franja.style.setProperty(
          "--variacion-opacidad-niebla",
          aleatorioEntre(-0.025, 0.025).toFixed(3),
        );
      });
    }

    capaNiebla.appendChild(franja);
  });

  contenedorEscenario.insertBefore(capaNiebla, personajeImagen);
  programarClaroSenderoNiebla(secuencia, capaNiebla);
}

function programarClaroSenderoNiebla(secuencia, capaNiebla) {
  const demora = aleatorioEntre(
    intervaloMinimoClaroNiebla,
    intervaloMaximoClaroNiebla,
  );

  temporizadorNiebla = setTimeout(() => {
    if (
      secuencia !== secuenciaNiebla ||
      escenarioActual !== 0 ||
      misionActual !== 4 ||
      !pantallaJuego.classList.contains("activa") ||
      !capaNiebla.isConnected
    ) {
      detenerNiebla();
      return;
    }

    capaNiebla.classList.add("sendero-despejado");

    temporizadorNiebla = setTimeout(() => {
      if (secuencia !== secuenciaNiebla || !capaNiebla.isConnected) return;

      capaNiebla.classList.remove("sendero-despejado");
      programarClaroSenderoNiebla(secuencia, capaNiebla);
    }, aleatorioEntre(duracionMinimaClaroNiebla, duracionMaximaClaroNiebla));
  }, demora);
}

function detenerNiebla() {
  secuenciaNiebla++;

  if (temporizadorNiebla) {
    clearTimeout(temporizadorNiebla);
    temporizadorNiebla = null;
  }

  contenedorEscenario
    .querySelectorAll(".capa-niebla")
    .forEach((capa) => capa.remove());
}

function actualizarMiradasLobosMision() {
  detenerMiradasLobos();

  if (escenarioActual !== 0 || misionActual !== 5) return;

  const capaMiradas = document.createElement("div");
  const posicionesMiradas = [
    { x: 23.9, y: 33.4 },
    { x: 81.65, y: 38.55 },
    { x: 45.3, y: 45.6 },
    { x: 53.2, y: 47.25 },
  ];
  const secuencia = secuenciaMiradasLobos;

  capaMiradas.className = "capa-miradas-lobos";
  capaMiradas.setAttribute("aria-hidden", "true");

  posicionesMiradas.forEach(({ x, y }, indice) => {
    const mirada = document.createElement("div");
    mirada.className = "mirada-lobo";
    mirada.style.left = `${x}%`;
    mirada.style.top = `${y}%`;
    mirada.style.setProperty(
      "--duracion-respiracion-lobo",
      `${aleatorioEntre(6.2, 9.4).toFixed(2)}s`,
    );
    mirada.style.setProperty(
      "--retraso-respiracion-lobo",
      `${-aleatorioEntre(0, 8).toFixed(2)}s`,
    );
    mirada.dataset.indiceLobo = indice;
    capaMiradas.appendChild(mirada);
  });

  contenedorEscenario.insertBefore(capaMiradas, personajeImagen);
  programarBrilloOjosLobos(secuencia, capaMiradas);
}

function programarBrilloOjosLobos(secuencia, capaMiradas) {
  const demora = aleatorioEntre(
    intervaloMinimoMiradaLobos,
    intervaloMaximoMiradaLobos,
  );

  temporizadorMiradasLobos = setTimeout(() => {
    if (
      secuencia !== secuenciaMiradasLobos ||
      escenarioActual !== 0 ||
      misionActual !== 5 ||
      !pantallaJuego.classList.contains("activa") ||
      !capaMiradas.isConnected
    ) {
      detenerMiradasLobos();
      return;
    }

    const miradas = [...capaMiradas.querySelectorAll(".mirada-lobo")];
    const cantidad = Math.random() < 0.38 ? 2 : 1;
    let indiceInicial = Math.floor(Math.random() * miradas.length);

    if (indiceInicial === ultimoLoboIluminado) {
      indiceInicial = (indiceInicial + 1 + Math.floor(Math.random() * 3)) % 4;
    }

    const indices = [indiceInicial];

    if (cantidad === 2) {
      let segundoIndice;
      do {
        segundoIndice = Math.floor(Math.random() * miradas.length);
      } while (segundoIndice === indiceInicial);
      indices.push(segundoIndice);
    }

    ultimoLoboIluminado = indiceInicial;
    const duracion = aleatorioEntre(
      duracionMinimaMiradaLobos,
      duracionMaximaMiradaLobos,
    );

    indices.forEach((indice) => {
      miradas[indice].style.setProperty(
        "--duracion-brillo-lobo",
        `${duracion.toFixed(0)}ms`,
      );
      miradas[indice].classList.add("brillando");
    });

    temporizadorMiradasLobos = setTimeout(() => {
      if (secuencia !== secuenciaMiradasLobos || !capaMiradas.isConnected) {
        return;
      }

      indices.forEach((indice) => miradas[indice].classList.remove("brillando"));
      programarBrilloOjosLobos(secuencia, capaMiradas);
    }, duracion);
  }, demora);
}

function detenerMiradasLobos() {
  secuenciaMiradasLobos++;
  ultimoLoboIluminado = -1;

  if (temporizadorMiradasLobos) {
    clearTimeout(temporizadorMiradasLobos);
    temporizadorMiradasLobos = null;
  }

  contenedorEscenario
    .querySelectorAll(".capa-miradas-lobos")
    .forEach((capa) => capa.remove());
}

function actualizarPresenciaBosqueMision() {
  detenerPresenciaBosque();

  if (escenarioActual !== 0 || misionActual !== 6) return;

  const capaPresencia = document.createElement("div");
  const secuencia = secuenciaPresenciaBosque;

  capaPresencia.className = "capa-presencia-bosque";
  capaPresencia.setAttribute("aria-hidden", "true");
  contenedorEscenario.insertBefore(capaPresencia, personajeImagen);

  if (!imagenSiluetaBosque) {
    imagenSiluetaBosque = new Image();
    imagenSiluetaBosque.src =
      "assets/images/elementos/silueta-bosque-prohibido.png";
  }

  programarPresenciaFugazBosque(
    secuencia,
    capaPresencia,
    aleatorioEntre(
      demoraInicialMinimaPresenciaBosque,
      demoraInicialMaximaPresenciaBosque,
    ),
  );
}

function programarPresenciaFugazBosque(
  secuencia,
  capaPresencia,
  demoraForzada = null,
) {
  const demora =
    demoraForzada ??
    aleatorioEntre(
      intervaloMinimoPresenciaBosque,
      intervaloMaximoPresenciaBosque,
    );

  temporizadorPresenciaBosque = setTimeout(() => {
    if (
      secuencia !== secuenciaPresenciaBosque ||
      escenarioActual !== 0 ||
      misionActual !== 6 ||
      !pantallaJuego.classList.contains("activa") ||
      !capaPresencia.isConnected
    ) {
      detenerPresenciaBosque();
      return;
    }

    if (contenedorEscenario.querySelector(".descenso-arana")) {
      programarPresenciaFugazBosque(
        secuencia,
        capaPresencia,
        aleatorioEntre(4000, 8000),
      );
      return;
    }

    const duracion = crearPresenciaFugazBosque(capaPresencia);

    temporizadorPresenciaBosque = setTimeout(() => {
      if (
        secuencia !== secuenciaPresenciaBosque ||
        !capaPresencia.isConnected
      ) {
        return;
      }

      capaPresencia.querySelector(".presencia-fugaz")?.remove();
      programarPresenciaFugazBosque(secuencia, capaPresencia);
    }, duracion + 100);
  }, demora);
}

function crearPresenciaFugazBosque(capaPresencia) {
  const rutas = [
    { x: 30, y: 35, dx: 8, dy: 2, altura: 27, opacidad: 0.22 },
    { x: 69, y: 37, dx: -9, dy: 1, altura: 25, opacidad: 0.19 },
    { x: 41, y: 48, dx: 11, dy: -1, altura: 31, opacidad: 0.16 },
    { x: 60, y: 45, dx: -10, dy: 2, altura: 28, opacidad: 0.18 },
  ];
  let indiceRuta = Math.floor(Math.random() * rutas.length);

  if (indiceRuta === ultimaRutaPresenciaBosque) {
    indiceRuta = (indiceRuta + 1 + Math.floor(Math.random() * 3)) % rutas.length;
  }

  ultimaRutaPresenciaBosque = indiceRuta;
  const ruta = rutas[indiceRuta];
  const duracion = aleatorioEntre(
    duracionMinimaPresenciaBosque,
    duracionMaximaPresenciaBosque,
  );
  const silueta = imagenSiluetaBosque.cloneNode();

  silueta.className = "presencia-fugaz";
  silueta.alt = "";
  silueta.draggable = false;
  silueta.style.left = `${ruta.x}%`;
  silueta.style.top = `${ruta.y}%`;
  silueta.style.height = `${ruta.altura}%`;
  silueta.style.setProperty(
    "--recorrido-x-presencia",
    `${(capaPresencia.clientWidth * ruta.dx) / 100}px`,
  );
  silueta.style.setProperty("--recorrido-y-presencia", `${ruta.dy}px`);
  silueta.style.setProperty("--opacidad-presencia", ruta.opacidad);
  silueta.style.setProperty("--duracion-presencia", `${duracion.toFixed(0)}ms`);
  capaPresencia.appendChild(silueta);

  return duracion;
}

function detenerPresenciaBosque() {
  secuenciaPresenciaBosque++;
  ultimaRutaPresenciaBosque = -1;

  if (temporizadorPresenciaBosque) {
    clearTimeout(temporizadorPresenciaBosque);
    temporizadorPresenciaBosque = null;
  }

  contenedorEscenario
    .querySelectorAll(".capa-presencia-bosque")
    .forEach((capa) => capa.remove());
}

function actualizarAranaBosqueMision() {
  detenerAranaBosque();

  if (escenarioActual !== 0 || misionActual !== 6) return;

  const capaAranas = document.createElement("div");
  const secuencia = secuenciaAranaBosque;

  capaAranas.className = "capa-aranas-bosque";
  capaAranas.setAttribute("aria-hidden", "true");
  contenedorEscenario.insertBefore(capaAranas, personajeImagen);

  if (!imagenAranaBosque) {
    imagenAranaBosque = new Image();
    imagenAranaBosque.src =
      "assets/images/elementos/arana-bosque-prohibido.png";
  }

  programarDescensoAranaBosque(
    secuencia,
    capaAranas,
    aleatorioEntre(
      demoraInicialMinimaAranaBosque,
      demoraInicialMaximaAranaBosque,
    ),
  );
}

function programarDescensoAranaBosque(
  secuencia,
  capaAranas,
  demoraForzada = null,
) {
  const demora =
    demoraForzada ??
    aleatorioEntre(intervaloMinimoAranaBosque, intervaloMaximoAranaBosque);

  temporizadorAranaBosque = setTimeout(() => {
    if (
      secuencia !== secuenciaAranaBosque ||
      escenarioActual !== 0 ||
      misionActual !== 6 ||
      !pantallaJuego.classList.contains("activa") ||
      !capaAranas.isConnected
    ) {
      detenerAranaBosque();
      return;
    }

    if (contenedorEscenario.querySelector(".presencia-fugaz")) {
      programarDescensoAranaBosque(
        secuencia,
        capaAranas,
        aleatorioEntre(4000, 8000),
      );
      return;
    }

    const duracion = crearDescensoAranaBosque(capaAranas);

    temporizadorAranaBosque = setTimeout(() => {
      if (secuencia !== secuenciaAranaBosque || !capaAranas.isConnected) {
        return;
      }

      capaAranas.querySelector(".descenso-arana")?.remove();
      programarDescensoAranaBosque(secuencia, capaAranas);
    }, duracion + 100);
  }, demora);
}

function crearDescensoAranaBosque(capaAranas) {
  const zonas = [
    { x: 23, descenso: 37 },
    { x: 39, descenso: 44 },
    { x: 59, descenso: 34 },
    { x: 76, descenso: 42 },
  ];
  let indiceZona = Math.floor(Math.random() * zonas.length);

  if (indiceZona === ultimaZonaAranaBosque) {
    indiceZona = (indiceZona + 1 + Math.floor(Math.random() * 3)) % zonas.length;
  }

  ultimaZonaAranaBosque = indiceZona;
  const zona = zonas[indiceZona];
  const duracion = aleatorioEntre(
    duracionMinimaAranaBosque,
    duracionMaximaAranaBosque,
  );
  const descenso = document.createElement("div");
  const arana = imagenAranaBosque.cloneNode();

  descenso.className = "descenso-arana";
  descenso.style.left = `${zona.x}%`;
  descenso.style.setProperty(
    "--longitud-hilo-arana",
    `${(capaAranas.clientHeight * zona.descenso) / 100}px`,
  );
  descenso.style.setProperty(
    "--duracion-descenso-arana",
    `${duracion.toFixed(0)}ms`,
  );
  descenso.style.setProperty(
    "--retraso-balanceo-arana",
    `${-aleatorioEntre(0, 2.8).toFixed(2)}s`,
  );

  arana.className = "arana-bosque";
  arana.alt = "";
  arana.draggable = false;
  descenso.appendChild(arana);
  capaAranas.appendChild(descenso);

  return duracion;
}

function detenerAranaBosque() {
  secuenciaAranaBosque++;
  ultimaZonaAranaBosque = -1;

  if (temporizadorAranaBosque) {
    clearTimeout(temporizadorAranaBosque);
    temporizadorAranaBosque = null;
  }

  contenedorEscenario
    .querySelectorAll(".capa-aranas-bosque")
    .forEach((capa) => capa.remove());
}

function programarRayo(secuencia, capaTormenta, destello) {
  const demora = aleatorioEntre(intervaloMinimoRayo, intervaloMaximoRayo);

  temporizadorRayo = setTimeout(() => {
    temporizadorRayo = null;

    if (
      secuencia !== secuenciaTormenta ||
      escenarioActual !== 0 ||
      misionActual !== 3 ||
      !pantallaJuego.classList.contains("activa") ||
      !capaTormenta.isConnected
    ) {
      detenerTormenta();
      return;
    }

    activarDestelloRayo(destello);
    programarRayo(secuencia, capaTormenta, destello);
  }, demora);
}

function activarDestelloRayo(destello) {
  destello.classList.remove("activo");
  void destello.offsetWidth;
  destello.classList.add("activo");
  reproducirTruenoRayo();
}

function reproducirTruenoRayo() {
  // Punto de sincronizacion futuro: reproducir aqui el archivo independiente
  // assets/sounds/trueno.mp3 cuando ese recurso sea incorporado al proyecto.
}

function detenerTormenta() {
  secuenciaTormenta++;

  if (temporizadorRayo) {
    clearTimeout(temporizadorRayo);
    temporizadorRayo = null;
  }

  contenedorEscenario
    .querySelectorAll(".capa-tormenta")
    .forEach((capa) => capa.remove());
}

function aleatorioEntre(minimo, maximo) {
  return minimo + Math.random() * (maximo - minimo);
}

function obtenerSrcExplorador(estado) {
  return `assets/images/personajes/explorador-${estado}.png`;
}

function crearRutasSpritesCaminata(
  vestuario,
  nombreBase = "explorador-caminata",
) {
  return Array.from(
    { length: 4 },
    (_, indice) =>
      `assets/images/personajes/caminata/${vestuario}/` +
      `${nombreBase}-${indice + 1}.png`,
  );
}

function obtenerSpritesCaminata(
  escenario = escenarioActual,
  variante = "misiones",
) {
  const spritesPorEscenario =
    variante === "portal"
      ? spritesPortalPorEscenario
      : spritesCaminataPorEscenario;

  return spritesPorEscenario[escenario] || [];
}

async function ejecutarLlegadaBosqueInicial() {
  if (!personajeImagen.classList.contains("llegada-bosque-preparada")) return;
  personajeImagen.classList.remove("llegada-bosque-preparada");
  if (escenarioActual !== 0 || misionActual !== 0 || desafiosCompletados !== 0 || !pantallaJuego.classList.contains("activa")) return;
  const controles = [...teclado.querySelectorAll("button"), btnPista];
  const estados = controles.map(control => control.disabled);
  controles.forEach(control => { control.disabled = true; });
  try {
    if (!prefiereReducirMovimiento.matches) {
      personajeImagen.classList.add("llegada-bosque-activa");
      iniciarCicloCaminata(0);
      await esperarMovimiento(duracionCaminataExplorador);
    }
  } finally {
    detenerCicloCaminata();
    personajeImagen.classList.remove("llegada-bosque-activa");
    if (escenarioActual === 0 && misionActual === 0 && pantallaJuego.classList.contains("activa")) {
      controles.forEach((control, indice) => { control.disabled = estados[indice]; });
    }
  }
}

function iniciarCicloCaminata(
  escenario = escenarioActual,
  variante = "misiones",
) {
  detenerCicloCaminata();

  const sprites = obtenerSpritesCaminata(escenario, variante);
  if (sprites.length === 0) return;

  srcReposoCaminata =
    personajeImagen.getAttribute("src") || obtenerSrcExplorador("feliz");
  let indice = 0;

  const mostrarSiguienteSprite = () => {
    personajeImagen.src = sprites[indice];
    indice = (indice + 1) % sprites.length;
  };

  mostrarSiguienteSprite();
  temporizadorSpriteCaminata = setInterval(
    mostrarSiguienteSprite,
    intervaloSpriteCaminata,
  );
}

function detenerCicloCaminata() {
  if (temporizadorSpriteCaminata) {
    clearInterval(temporizadorSpriteCaminata);
    temporizadorSpriteCaminata = null;
  }

  if (!srcReposoCaminata) return;

  personajeImagen.src = srcReposoCaminata;
  srcReposoCaminata = "";
}

function cargarImagenExplorador(estado) {
  if (imagenesExploradorPrecargadas.has(estado)) {
    return imagenesExploradorPrecargadas.get(estado);
  }

  const promesaCarga = precargarImagen(obtenerSrcExplorador(estado));
  imagenesExploradorPrecargadas.set(estado, promesaCarga);

  return promesaCarga;
}

function precargarImagen(src) {
  const recursoExistente = imagenesPrecargadas.get(src);
  if (recursoExistente) return recursoExistente.promesa;

  const imagen = new Image();
  imagen.decoding = "async";

  const promesa = new Promise((resolve) => {
    let finalizada = false;
    const finalizar = async () => {
      if (finalizada) return;
      finalizada = true;

      if (imagen.naturalWidth > 0 && imagen.decode) {
        await imagen.decode().catch(() => {});
      }

      resolve();
    };

    imagen.addEventListener("load", finalizar, { once: true });
    imagen.addEventListener("error", finalizar, { once: true });
    imagen.src = src;

    if (imagen.complete) void finalizar();
  });

  imagenesPrecargadas.set(src, { imagen, promesa });
  return promesa;
}

function precargarRecursosCriticosMision(
  escenario = escenarioActual,
  mision = misionActual,
) {
  const escena = obtenerEscenaMision(escenario, mision);
  const nombreFondo = obtenerNombreFondoMision(escenario, mision, escena);
  const estadoExplorador = obtenerEstadoBaseExplorador(escenario, mision);

  return Promise.all([
    GameResources.world([
      ...escenasPorEscenario[escenario].flatMap(escena => escena.fondos.map(nombre => `assets/images/fondos/${nombre}`)),
      ...(escenario === 4 ? [...AzrakWorld.betrayal, ...AzrakWorld.finale]
        .flatMap(shot => (shot.actors || []).map(actor => `assets/images/personajes/versus/${actor.file}`)) : []),
    ], escenario),
    precargarImagen(`assets/images/fondos/${nombreFondo}`),
    escenario === 0 && mision === 2
      ? precargarImagen("assets/images/elementos/tronco-antiguo-caido-bosque.png")
      : Promise.resolve(),
    cargarImagenExplorador(estadoExplorador),
  ]);
}

function obtenerSiguienteMisionParaPrecarga(escenario, mision) {
  const escenasActuales = escenasPorEscenario[escenario];

  if (mision + 1 < escenasActuales.length) {
    return { escenario, mision: mision + 1 };
  }

  if (escenario + 1 < escenasPorEscenario.length) {
    return { escenario: escenario + 1, mision: 0 };
  }

  return null;
}

async function precargarRecursosSecundariosMision(escenario, mision) {
  await Promise.all(
    ["pensando", "acierto", "desanimado", "celebrando"].map(
      cargarImagenExplorador,
    ),
  );

  const escenaActual = obtenerEscenaMision(escenario, mision);
  const siguienteMision = obtenerSiguienteMisionParaPrecarga(escenario, mision);
  const rutas = escenaActual.fondos.map(
    (nombre) => `assets/images/fondos/${nombre}`,
  );

  if (siguienteMision) {
    const siguienteEscena = obtenerEscenaMision(
      siguienteMision.escenario,
      siguienteMision.mision,
    );
    rutas.push(
      ...siguienteEscena.fondos.map(
        (nombre) => `assets/images/fondos/${nombre}`,
      ),
    );
  }

  rutas.push(...obtenerSpritesCaminata(escenario));

  if (escenario === 0 && mision >= 7) {
    rutas.push(...obtenerSpritesCaminata(escenario, "portal"));
  }

  await Promise.all(rutas.map(precargarImagen));

  if (escenario === 0 && mision >= 8) {
    precargarRecursosCinematicaSantuario();
  }
}

function programarPrecargaRecursosSecundarios() {
  const escenario = escenarioActual;
  const mision = misionActual;

  setTimeout(() => {
    void precargarRecursosSecundariosMision(escenario, mision);
  }, 700);
}

function precargarImagenesHojas() {
  [1, 2].forEach((numero) => {
    void precargarImagen(
      `assets/images/elementos/hoja-${numero}.png?v=20260717-hojas-transparentes-1`,
    );
  });
}

function precargarRecursosCinematicaSantuario() {
  [
    "explorador-acercandose-cristal.png",
    "explorador-brazo-extendido.png",
    "explorador-sosteniendo-cristal.png",
    "cristal-sabiduria-esmeralda.png",
  ].forEach((nombre) => {
    void precargarImagen(`assets/images/elements/${nombre}`);
  });
}

// Mapa de aventura. Las repeticiones nunca escriben sobre la partida principal.
function obtenerProgresoMapa() {
  let progreso = {};
  try { progreso = JSON.parse(leerProgresoAventuraV2() || "{}") || {}; } catch { /* Partida nueva. */ }
  const mundo = Math.min(aventura.length - 1, Math.max(0, Number(progreso.escenarioActual) || 0));
  const mision = Math.min(obtenerCantidadMisiones(mundo) - 1, Math.max(0, Number(progreso.misionActual) || 0));
  return { progreso, mundo, mision, ultimo: Math.min(aventura.length - 1,
    Math.max(mundo, Number(progreso.maximoEscenarioDesbloqueado) || 0)) };
}

function estadoMisionMapa(mundo, mision, datos = obtenerProgresoMapa()) {
 if(globalThis.AdventureAccountV2?.installed)return AdventureAccountV2.mapStatus(mundo,mision);
  if (mundo > datos.ultimo) return "bloqueada";
  const finales = [false, datos.progreso.mundoDosCompletado, datos.progreso.mundoTresCompletado,
    datos.progreso.mundoCuatroCompletado, datos.progreso.estadoFinalAzrak === "completo"];
  if (mundo < datos.mundo || mundo < datos.ultimo || finales[mundo]
      || (mundo === datos.mundo && mision < datos.mision)) return "completada";
  return mundo === datos.mundo && mision === datos.mision ? "actual" : "bloqueada";
}

async function abrirMapaAventura() {
 try{await AdventureAccountV2.wait();}catch{return;}cargarProgreso();
  const mapa = document.getElementById("mapaAventura");
  const datos = obtenerProgresoMapa();
  const guardado = Boolean(leerProgresoAventuraV2());
  const terminado = datos.progreso.estadoFinalAzrak === "completo";
  const continuar = document.getElementById("continuarMapaAventura");
  continuar.textContent = terminado ? "Aventura completada · Elegí una misión" : guardado ? "▶ Continuar aventura" : "✦ Comenzar aventura";
  continuar.disabled = terminado;
  document.getElementById("nuevaDesdeMapa").hidden = !guardado;
  const visto = Number(localStorage.getItem("mapaMundoVistoGA") || 0);
  document.getElementById("estadoMapaAventura").textContent = terminado
    ? "Los cinco cristales están a salvo. ¡Podés recorrer la historia otra vez!"
    : datos.ultimo > visto ? `¡Nuevo mundo desbloqueado! Aren llegó a ${aventura[datos.ultimo].nombre}.`
    : `Tu próximo destino: ${aventura[datos.mundo].nombre} · Misión ${datos.mision + 1}`;
  const camino = document.getElementById("caminoMapaAventura");
  camino.replaceChildren();
  aventura.forEach((mundo, indice) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = `mapa-mundo mapa-mundo-${indice}`;
    boton.dataset.mundo = indice;
    boton.disabled = !AdventureAccountV2.worldAllowed(indice);
    boton.setAttribute("aria-controls", "misionesMapaAventura");
    const numero = document.createElement("span");
    numero.className = "mapa-numero";
    numero.textContent = boton.disabled ? "🔒" : String(indice + 1).padStart(2, "0");
    const titulo = document.createElement("strong");
    titulo.textContent = mundo.nombre;
    const estado = document.createElement("small");
    const completadas = Array.from({length: obtenerCantidadMisiones(indice)}, (_, m) => estadoMisionMapa(indice, m, datos)).filter(e => e === "completada").length;
    estado.textContent = boton.disabled ? "Completá el mundo anterior para desbloquear" : `${completadas} de ${obtenerCantidadMisiones(indice)} misiones completadas`;
    boton.append(numero, titulo, estado);
    if (indice === datos.mundo) {
      const aren = document.createElement("img");
      aren.src = "assets/images/personajes/explorador-feliz.png";
      aren.alt = "Aren está aquí";
      aren.className = datos.ultimo > visto ? "mapa-aren mapa-aren-llegando" : "mapa-aren";
      boton.append(aren);
      boton.setAttribute("aria-current", "location");
    }
    if (indice === datos.ultimo && datos.ultimo > visto) boton.classList.add("mapa-recien-abierto");
    boton.addEventListener("click", () => mostrarMisionesMapa(indice, true));
    camino.append(boton);
  });
  mostrarMisionesMapa(datos.mundo);
  if(navigator.onLine&&!modoPruebasActivo)void AventuraShop.connect().then(()=>AdventureRewards.recover()).catch(()=>{});
  if (!mapa.open) mapa.showModal();
  mapa.scrollTop = 0;
  localStorage.setItem("mapaMundoVistoGA", String(datos.ultimo));
}

function mostrarMisionesMapa(mundo, desplazar = false) {
  const datos = obtenerProgresoMapa();
  if (mundo > datos.ultimo) return;
  const panel = document.getElementById("misionesMapaAventura");
  panel.replaceChildren();
  document.querySelectorAll(".mapa-mundo").forEach(b => b.setAttribute("aria-expanded", String(Number(b.dataset.mundo) === mundo)));
  const titulo = document.createElement("h3");
  titulo.id = "tituloMisionesMapa";
  titulo.tabIndex = -1;
  titulo.textContent = aventura[mundo].nombre;
  panel.append(titulo);
  const historias = [historiaBosque, historiaDesierto, historiaCumbres, historiaHielo, historiaAzrak];
  historias[mundo].forEach((historia, mision) => {
    const estado = estadoMisionMapa(mundo, mision, datos);
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "mapa-mision";
    boton.dataset.mision = mision;
    boton.disabled = estado === "bloqueada";
    const nombre = document.createElement("strong");
    nombre.textContent = `${mision + 1}. ${historia.titulo}`;
    const accion = document.createElement("span");
    accion.textContent = estado === "completada" ? "✓ Completada · Volver a jugar" : estado === "actual" ? "▶ Continuar" : "🔒 Pendiente";
    const recompensa=document.createElement('small');recompensa.className='mapa-recompensa precio-con-moneda';
    const estadoPremio=AdventureRewards.status(mundo,mision);
    const etiqueta=estadoPremio==='claimed'?'claimed':estadoPremio==='processing'?'processing':estadoPremio==='playing_online'?'playing':estadoPremio==='replay_required'?'interrupted':estadoPremio==='unavailable'?'unavailable':estado==='completada'?'replay':'available';
    GameUI.text(recompensa,GameUI.key('adventure.rewards.'+etiqueta));boton.dataset.rewardState=estadoPremio;
    boton.append(nombre, accion,recompensa);
    if(estado==='actual'&&estadoPremio==='replay_required')GameUI.text(accion,GameUI.key('adventure.rewards.restart'));
    boton.addEventListener("click", () => seleccionarMisionMapa(mundo, mision,{desdeInicio:estado==='actual'&&estadoPremio==='replay_required'}));
    panel.append(boton);
  });
  if (desplazar) { titulo.focus({preventScroll:true}); panel.scrollIntoView({block:"start", behavior:"smooth"}); }
}

async function seleccionarMisionMapa(mundo, mision,{desdeInicio=false}={}) {
  if (AventuraMapa.iniciando) return;
  const estado = estadoMisionMapa(mundo, mision);
  if (estado === "bloqueada") return;
  AventuraMapa.iniciando = true;
  try {
    const destino = document.querySelector(`.mapa-mundo[data-mundo="${mundo}"]`);
    const aren = document.querySelector(".mapa-aren");
    if (destino && aren && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      destino.scrollIntoView({block:"center"});
      destino.append(aren);
      await aren.animate([{transform:"translate(-45px, 12px)",opacity:0},{transform:"translate(0, 0)",opacity:1}], {duration:550,easing:"ease-out"}).finished;
    }
    // Cerrar el mapa mientras Aren camina cancela la selección.
    if (!document.getElementById("mapaAventura").open) return;
    if (estado === "actual"&&!desdeInicio) { await continuarDesdeMapa(); return; }
    if (modoPruebasActivo) actualizarModoPruebas(false);
    reiniciarEstadoAventura();
    AventuraMapa.repeticion = estado === "actual" ? null : { mundo, mision, completa: false };
    document.getElementById("mapaAventura").close();
    cristalesObtenidos = mundo;
    if (mundo === 0 && mision === 9) cristalesObtenidos = 1;
    prepararMisionElegida(mundo, mision);
  } finally { AventuraMapa.iniciando = false; }
}

function continuarRepeticionAventura() {
  const repeticion = AventuraMapa.repeticion;
  if (!repeticion) return;
  let mundo = repeticion.mundo;
  let mision = repeticion.mision + 1;
  if (mision >= obtenerCantidadMisiones(mundo)) { mundo++; mision = 0; }
  const estado = mundo < aventura.length ? estadoMisionMapa(mundo, mision) : "bloqueada";
  if (estado === "bloqueada") {
    mostrarPantalla(pantallaMenu);
    return;
  }
  btnSiguiente.classList.add("oculto");
  limpiarCinematicaSantuario();
  ocultarMensajeDesafioSuperado();
  if (estado === "actual") {
    finalizarRepeticionAventura();
    void continuarDesdeMapa();
    return;
  }
  // Reset temporary puzzle and character state; the saved adventure stays untouched.
  reiniciarEstadoAventura();
  AventuraMapa.repeticion = { mundo, mision, completa: false };
  cristalesObtenidos = mundo;
  prepararMisionElegida(mundo, mision);
}

function finalizarRepeticionAventura() {
  cancelarSecuenciaNarrativaActual();
  ocultarMensajeDesafioSuperado();
  detenerSonidos();
  reiniciarEstadoAventura();
  AventuraMapa.repeticion = null;
  globalThis.AdventureOnline?.clear();
  void AdventureRewards.cancel();
  cargarPersonajesDesbloqueados();
  cargarProgreso();
  actualizarDisponibilidadPersonajesVersus();
}

function volverDesdeMapaAventura() {
  document.getElementById("mapaAventura").close();
  if (!selectorModosJuego.open) selectorModosJuego.showModal();
}
document.getElementById("cerrarMapaAventura").addEventListener("click", volverDesdeMapaAventura);
document.getElementById("mapaAventura").addEventListener("cancel", evento => {
  evento.preventDefault();
  volverDesdeMapaAventura();
});
document.getElementById("continuarMapaAventura").addEventListener("click", () => {
  const datos = obtenerProgresoMapa();
  if (AventuraMapa.iniciando) return;
  if (estadoMisionMapa(datos.mundo, datos.mision, datos) === "completada") {
    void continuarDesdeMapa();
  } else {
    void seleccionarMisionMapa(datos.mundo, datos.mision);
  }
});
document.getElementById("nuevaDesdeMapa").addEventListener("click", () => btnNuevaAventura.click());

for (const campo of [aliasSalaVersus, aliasPerfilVersus]) {
  campo.addEventListener("input", () => {
    const mensaje = VersusRoom.aliasInapropiado(campo.value) ? "Elegí otro nombre: no se permiten malas palabras ni insultos." : "";
    campo.setCustomValidity(mensaje);
    campo.setAttribute("aria-invalid", String(Boolean(mensaje)));
    let aviso = document.getElementById(campo.id + "Moderacion");
    if (!aviso) {
      aviso = document.createElement("p");
      aviso.id = campo.id + "Moderacion";
      aviso.setAttribute("aria-live", "polite");
      aviso.style.cssText = "color:#ffd6a0;font-size:13px;line-height:1.4";
      campo.insertAdjacentElement("afterend", aviso);
      campo.setAttribute("aria-describedby", [campo.getAttribute("aria-describedby"), aviso.id].filter(Boolean).join(" "));
    }
    aviso.textContent = mensaje;
  });
}

CharacterMusic.configure(() => ({
  opponent: personajeRivalVersus,
  lobby: !modalTutorialVersus.classList.contains('oculto') ? null
    : pantallaSalaVersus.classList.contains('activa') && !inicioSalaVersus.classList.contains('oculto') ? 'multiplayer'
    : pantallaMenu.classList.contains('activa')
      && (selectorModosJuego.open || document.getElementById('mapaAventura').open) ? 'adventure' : null,
  duel: pantallaVersus.classList.contains("activa")
    && resultadoRondaVersus.classList.contains("oculto")
    && !tutorialCombateVersus.activo,
  sceneAllowed: pantallaJuego.classList.contains("activa") || pantallaVersus.classList.contains("activa"),
}));

I18n.subscribe(() => { actualizarSalaVersus(adaptadorSalasVersus.obtenerSala()); });

window.addEventListener('offline',()=>{
  const duelo = autoridadDueloAventura?.active() ? {...dueloAventuraActivo} : null;
  AdventureRewards.disconnected();
  if(globalThis.AdventureOnline?.handles(escenarioActual,misionActual,'word')&&!AdventureOnline.view().phaseDone)continuarPalabraAventuraSinConexion();
  else globalThis.AdventureOnline?.clear();
  if (duelo) continuarDueloAventuraSinConexion(duelo);
});
window.addEventListener('online',()=>{void AdventureRewards.recover();});
function actualizarEstadosRecompensaMapa(){
 const map=document.getElementById('mapaAventura');if(!map?.open)return;
 const selected=document.querySelector('.mapa-mundo[aria-expanded="true"]');if(selected)mostrarMisionesMapa(Number(selected.dataset.mundo));
}
window.addEventListener('adventure-rewards-updated',actualizarEstadosRecompensaMapa);
window.addEventListener('wallet-updated',actualizarEstadosRecompensaMapa);


function leerProgresoAventuraV2(){return globalThis.AdventureAccountV2?.installed?AdventureAccountV2.story():localStorage.getItem("progresoAventuraGA");}
function aplicarProgresoCuentaV2(){
 const p=JSON.parse(AdventureAccountV2.story()||'null')||{};
 escenarioActual=p.escenarioActual??0;misionActual=p.misionActual??0;desafiosCompletados=p.desafiosCompletados??0;desafioActual=desafiosCompletados+1;
 historialPalabrasAventura=p.historialPalabrasAventura||{};historialPalabrasPorIdioma=p.historialPalabrasPorIdioma||{};
 cristalesObtenidos=p.cristalesObtenidos??0;muralSantuarioCompletado=p.muralSantuarioCompletado===true;portalAbierto=p.portalAbierto===true;
 mundoDosCompletado=p.mundoDosCompletado===true;mundoTresCompletado=p.mundoTresCompletado===true;mundoCuatroCompletado=p.mundoCuatroCompletado===true;
 estadoFinalAzrak=p.estadoFinalAzrak||'shadow';primerDueloNivorCompletado=p.primerDueloNivorCompletado===true;estadoPrimerEncuentroShadow=p.estadoPrimerEncuentroShadow||'pendiente';
 estadoPruebaKairos=p.estadoPruebaKairos||'pendiente';estadoEncuentroCalamo=p.estadoEncuentroCalamo||'pendiente';hombreLoboDescubierto=p.hombreLoboDescubierto===true;maximoEscenarioDesbloqueado=p.maximoEscenarioDesbloqueado??0;
 guardianaDesbloqueada=AdventureAccountV2.owns('guardiana');magoDesbloqueado=AdventureAccountV2.owns('mago');dragonDesbloqueado=AdventureAccountV2.owns('dragon');nivorDesbloqueado=AdventureAccountV2.owns('dragon_hielo');azrakDesbloqueado=AdventureAccountV2.owns('azrak');
 monedas=saldoTiendaOMonedas(0);actualizarJugador();actualizarMenuPrincipal();actualizarDisponibilidadPersonajesVersus();
}
window.addEventListener('adventure-account-ready',()=>{globalThis.AdventureOnline?.clear();aplicarProgresoCuentaV2();});
window.addEventListener('adventure-account-cleared',()=>{globalThis.AdventureOnline?.clear();aplicarProgresoCuentaV2();});
window.addEventListener('adventure-state-updated',()=>{actualizarDisponibilidadPersonajesVersus();actualizarEstadosRecompensaMapa();});
// Reconciliation is distinct from per-letter updates: applying a checkpoint
// during combat would reset transient gameplay. Refresh only an idle view.
window.addEventListener('adventure-account-recovered',()=>{
 if(!pantallaMenu.classList.contains('activa'))return;
 aplicarProgresoCuentaV2();
 if(document.getElementById('mapaAventura')?.open)void abrirMapaAventura();
});


window.addEventListener('account-state-updated',event=>{const s=AccountRuntimeV3.state();if(!s)return;progresoServidorTorre={userId:s.userId,managed:true,completed:Object.fromEntries(s.tower.progress.map(p=>[p.character,p.completed]))};if(!partidaOnlineIniciada&&!torreEnCurso&&!dueloAventuraActivo&&pantallaSeleccionPersonajeVersus.classList.contains('oculto')){const ch=s.preferences.selectedCharacter;if(ch&&personajesVersus[ch]&&personajeDisponibleVersus(ch))personajeJugadorVersus=ch;} });
window.addEventListener('account-state-cleared',()=>{progresoServidorTorre=null;personajeJugadorVersus='explorador';torreAutoritativa?.stop();});
