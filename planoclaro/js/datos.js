/* Carga del catálogo: data/planes.json (http) o data/planes.js (file://). Si el panel admin guardó
   un catálogo editado, se usa ese (validado igual que el original). */
PC.datos = {
  async cargar() {
    let base = null;
    if (location.protocol !== 'file:') {
      try { const r = await fetch('data/planes.json', { cache: 'no-store' }); if (r.ok) base = this.validar(await r.json(), 'planes.json'); } catch (e) { /* respaldo */ }
    }
    if (!base && window.PLANOCLARO_DATA) base = this.validar(window.PLANOCLARO_DATA, 'planes.js');
    if (!base) throw new Error('No se pudo cargar el catálogo de planes.');
    base.original = base.planes;
    try {
      await PC.almacenListo;
      const adm = await PC.almacen.catalogoAdmin();
      if (adm && Array.isArray(adm.planes)) { const v = this.validar({ planes: adm.planes }, 'admin'); if (v.planes.length) { base.planes = v.planes; base.origen = 'admin'; } }
    } catch (e) { /* catálogo original */ }
    return base;
  },
  VERIF: ['oficial', 'secundaria', 'no_verificado', 'en_conflicto'],
  /* Validación de entrada: solo pasan planes con la forma esperada (tipos y rangos razonables). */
  errores(p) {
    const e = [], txt = (v, max = 200) => typeof v === 'string' && v.trim().length > 0 && v.length <= max;
    const num = (v, min, max) => typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max;
    if (!p || typeof p !== 'object') return ['Formato inválido'];
    if (!txt(p.id, 60) || !/^[a-z0-9-]+$/.test(p.id)) e.push('id: solo minúsculas, números y guiones');
    if (!['movil', 'hogar', 'viaje'].includes(p.tipo)) e.push('tipo: movil, hogar o viaje');
    if (!txt(p.operador, 40)) e.push('operador: obligatorio');
    if (!txt(p.nombre, 80)) e.push('nombre: obligatorio');
    const maxPrecio = p.tipo === 'viaje' ? 5000 : 2000;
    const minPrecio = p.tipo === 'viaje' ? 0 : 1;
    if (!num(p.precioRegular, minPrecio, maxPrecio)) e.push(`precio regular: entre S/ ${minPrecio} y S/ ${maxPrecio}`);
    if (p.precioPromo != null && !num(p.precioPromo, 0, maxPrecio)) e.push('precio promo: número o vacío');
    if (p.precioPromo != null && !num(p.mesesPromo, 1, 24)) e.push('meses de promoción: 1 a 24');
    if (p.tipo === 'movil' && p.gbAltaVelocidad != null && !num(p.gbAltaVelocidad, 0, 5000)) e.push('GB: número o vacío (ilimitado)');
    if (p.tipo === 'hogar' && !num(p.velocidadMbps, 1, 100000)) e.push('velocidad Mbps: obligatoria');
    if (!Array.isArray(p.fuentes) || !p.fuentes.length || p.fuentes.some(u => !PC.util.urlSegura(u))) e.push('fuentes: al menos una URL https://');
    if (!p.verificacion || !this.VERIF.includes(p.verificacion.precio)) e.push('verificación del precio: oficial, secundaria, no_verificado o en_conflicto');
    return e;
  },
  normalizar(p) {
    if (p && p.tipo === 'viaje') {
      return {
        ...p,
        precioRegular: p.precioRegular != null ? p.precioRegular : (p.precioPEN != null ? p.precioPEN : 0),
        precioPromo: p.precioPromo ?? null,
        mesesPromo: p.mesesPromo ?? 0,
        costoInstalacion: p.costoInstalacion ?? 0
      };
    }
    return p;
  },
  validar(d, origen) {
    if (!d || !Array.isArray(d.planes)) throw new Error('Catálogo con formato inválido.');
    const todos = [...d.planes, ...(Array.isArray(d.planesViaje) ? d.planesViaje : [])].map(p => this.normalizar(p));
    const planes = todos.filter(p => this.errores(p).length === 0);
    return { ...d, planes, origen };
  }
};
