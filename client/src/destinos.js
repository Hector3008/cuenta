// Registro único de destinos de Inicio (pieza 5.22) y la regla que decide cuáles ve cada persona.
// Es lógica pura (sin React ni navegador) para poder probarla con `node --test`.
//
// IMPORTANTE: mostrar u ocultar un acceso aquí NO es seguridad. La seguridad vive en el backend
// (`requierePermiso` y las comprobaciones de cada operación): un destino mostrado de más no abre nada.

/** Misma regla que `permite` del núcleo (core/src/permisos.js). Los tests fijan los mismos casos. */
export function permite(permisos, requerido) {
  const [recurso] = requerido.split(":");
  return permisos.some((p) => p === "*" || p === requerido || p === `${recurso}:*`);
}

/**
 * Cada destino:
 *  - id: el valor que se guarda en `Usuario.paginaPrincipal`. Nunca una URL. Formato validado por el
 *    núcleo: 1 a 3 segmentos en minúsculas, números y "_", separados por punto.
 *  - requiere: permiso (formato `recurso:accion`), una lista de permisos (hacen falta todos) o null si basta con haber entrado.
 *  - requiereAlguno: (opcional) lista de permisos de los que basta uno; sirve cuando un servicio tiene varias estaciones y la
 *    tarjeta es una sola (topd). Se suma a `requiere`.
 *  - servicio: código del servicio que la empresa debe tener contratado y activo, o null.
 *  - disponible: solo los que ya tienen pantalla se muestran. Los demás documentan lo previsto.
 *  - abre: { pantalla } para una pantalla de `cuenta`, o { enlace } con una ruta relativa al gateway
 *    (por ejemplo "tobt/"). null mientras no esté disponible.
 *
 * Agregar el front de un servicio nuevo = registrar (o activar) una línea aquí.
 */
export const DESTINOS = [
  {
    id: "cuenta.perfil",
    titulo: "Mi perfil",
    descripcion: "Tus datos, tu contraseña y el PIN de tablet.",
    requiere: null,
    servicio: null,
    disponible: true,
    abre: { pantalla: "perfil" },
  },
  {
    id: "empresa.equipo",
    titulo: "Equipo",
    descripcion: "Altas, bajas, roles y PIN del personal.",
    requiere: "usuario:gestionar",
    servicio: null,
    disponible: true,
    abre: { pantalla: "admin:equipo" },
  },
  {
    id: "empresa.catalogo",
    titulo: "Catálogo",
    descripcion: "Ítems, precios y categorías.",
    requiere: "catalogo:leer",
    servicio: null,
    disponible: true,
    abre: { pantalla: "admin:catalogo" },
  },
  {
    id: "empresa.fidelizacion",
    titulo: "Fidelización",
    descripcion: "Puntos, niveles y beneficios canjeables.",
    requiere: "fidelizacion:canjear",
    servicio: null,
    disponible: true,
    abre: { pantalla: "admin:fidelizacion" },
  },
  {
    id: "empresa.promociones",
    titulo: "Promociones",
    descripcion: "2x1, descuentos por combo y por horario.",
    requiere: "promocion:leer",
    servicio: "tobt",
    disponible: true,
    abre: { pantalla: "admin:promociones" },
  },
  {
    id: "empresa.anuncios",
    titulo: "Anuncios",
    descripcion: "Eventos y publicidad que salen en la carta.",
    requiere: "anuncio:leer",
    servicio: "tobt",
    disponible: true,
    abre: { pantalla: "admin:anuncios" },
  },
  {
    id: "empresa.resenas",
    titulo: "Reseñas",
    descripcion: "Opiniones de los clientes sobre los platos: ver las reportadas y ocultar las ofensivas.",
    requiere: "resena:leer",
    servicio: "tobt",
    disponible: true,
    abre: { pantalla: "admin:resenas" },
  },
  {
    id: "empresa.juego",
    titulo: "Juego de agatas",
    descripcion: "Colores, premios, preguntas y reglas del juego; el QR del local.",
    requiere: "juego:configurar",
    servicio: "agatas",
    disponible: true,
    abre: { pantalla: "admin:juego" },
  },
  {
    id: "juego.mesero",
    titulo: "Canjear premios",
    descripcion: "Validar el código de un premio del juego y entregarlo.",
    requiere: "juego:validar",
    servicio: "agatas",
    disponible: true,
    abre: { enlace: "agatas/app/?m=mesero" },
  },
  {
    id: "empresa.inventario",
    titulo: "Inventario",
    descripcion: "Insumos, compras, mermas y conteo; recetas de los platos y su costo.",
    requiere: "kardex:leer",
    servicio: "tobt",
    disponible: true,
    abre: { pantalla: "admin:inventario" },
  },
  {
    id: "empresa.reportes",
    titulo: "Reportes",
    descripcion: "Ventas en el tiempo, por categoría, mesero y cliente, platos y horas pico.",
    requiere: "reporte:leer",
    servicio: "tobt",
    disponible: true,
    abre: { pantalla: "admin:reportes" },
  },
  {
    id: "empresa.facturas",
    titulo: "Facturas",
    descripcion: "Facturas que pidieron los clientes: cuáles faltan por emitir.",
    requiere: ["documento:leer", "estacion:administracion"],
    servicio: "tobt",
    disponible: true,
    abre: { pantalla: "admin:facturas" },
  },
  {
    id: "empresa.datos",
    titulo: "Empresa",
    descripcion: "Datos de la empresa y sus roles.",
    requiere: null,
    servicio: null,
    disponible: true,
    abre: { pantalla: "admin:empresa" },
  },
  {
    id: "empresa.clientes",
    titulo: "Clientes",
    descripcion: "Fichas, búsqueda y consentimientos.",
    requiere: "cliente:leer",
    servicio: null,
    disponible: true,
    abre: { pantalla: "admin:clientes" },
  },
  {
    id: "tobt.pedidos",
    titulo: "Pedidos",
    descripcion: "Abrir pedidos, pedir ítems, entregar y cobrar.",
    requiere: "documento:leer",
    servicio: "tobt",
    disponible: true,
    abre: { enlace: "tobt/" },
  },
  {
    id: "tobt.cocina",
    titulo: "Cocina",
    descripcion: "Ítems en preparación, uno por tarjeta.",
    requiere: "estacion:cocina",
    servicio: "tobt",
    disponible: true,
    abre: { enlace: "tobt/#cocina" },
  },
  {
    id: "tobt.disponibilidad",
    titulo: "Platos agotados",
    descripcion: "Marcar lo que hoy no hay y quitarlo cuando vuelve.",
    requiere: "catalogo:disponibilidad",
    servicio: "tobt",
    disponible: true,
    abre: { enlace: "tobt/#disponibilidad" },
  },
  {
    id: "topd.estaciones",
    titulo: "Topd",
    descripcion: "Proformas, almacén, revisión del despacho y bandeja.",
    requiere: null,
    // Cada persona entra con la estación que su rol permite; topd muestra solo esas pestañas.
    requiereAlguno: ["estacion:creacion", "estacion:produccion", "estacion:revision", "estacion:bandeja", "estacion:supervision", "estacion:configuracion"],
    servicio: "topd",
    disponible: true,
    abre: { enlace: "topd/" },
  },
  {
    id: "stock.dashboard",
    titulo: "Stock",
    descripcion: "Dashboard de la snapshot diaria de stock y su predicción.",
    requiere: "stock:leer",
    servicio: "stock",
    disponible: true,
    abre: { enlace: "stock/" },
  },
];

/** Los destinos que esta persona puede ver ahora: disponibles, con servicio contratado y con permiso. */
export function destinosAccesibles(yo, catalogo = DESTINOS) {
  const permisos = yo?.permisos ?? [];
  const servicios = yo?.servicios ?? [];
  return catalogo.filter(
    (d) =>
      d.disponible &&
      d.abre &&
      (!d.servicio || servicios.includes(d.servicio)) &&
      [].concat(d.requiere ?? []).every((r) => permite(permisos, r)) &&
      (!d.requiereAlguno?.length || d.requiereAlguno.some((r) => permite(permisos, r))),
  );
}

/**
 * El destino de `paginaPrincipal` si todavía aplica en la empresa activa; si no (otra empresa, rol
 * cambiado, destino retirado o sin elegir) devuelve null y se queda en Inicio, sin error.
 */
export function resolverPaginaPrincipal(yo, catalogo = DESTINOS) {
  if (!yo?.paginaPrincipal) return null;
  return destinosAccesibles(yo, catalogo).find((d) => d.id === yo.paginaPrincipal) ?? null;
}

// ---------- "ya se abrió la página principal en esta sesión del navegador" ----------
// Se abre una sola vez por persona y empresa y por pestaña: si no, Inicio sería inalcanzable.
// sessionStorage puede fallar (ventana privada, datos bloqueados): se envuelve en try/catch y,
// si falla, se actúa como si ya se hubiera abierto (mejor Inicio que un bucle de redirecciones).
const PREFIJO = "cuenta.pagina:";

export const claveDeSesion = (yo) => `${PREFIJO}${yo?.usuario?.id ?? ""}:${yo?.empresaActivaId ?? ""}`;

export function yaSeAbrio(clave, almacen = globalThis.sessionStorage) {
  try {
    return almacen.getItem(clave) === "1";
  } catch {
    return true;
  }
}

export function marcarAbierta(clave, almacen = globalThis.sessionStorage) {
  try {
    almacen.setItem(clave, "1");
  } catch {
    /* sin almacenamiento: yaSeAbrio() devolverá true y no habrá redirección */
  }
}

/** Al cerrar sesión se olvidan las marcas, para que la próxima entrada vuelva a abrir la página principal. */
export function olvidarMarcas(almacen = globalThis.sessionStorage) {
  try {
    const claves = [];
    for (let i = 0; i < almacen.length; i++) {
      const k = almacen.key(i);
      if (k?.startsWith(PREFIJO)) claves.push(k);
    }
    claves.forEach((k) => almacen.removeItem(k));
  } catch {
    /* nada que olvidar */
  }
}
