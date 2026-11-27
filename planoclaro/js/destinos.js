/* destinos.js — Vista editorial Maestro + Detalle de destinos turísticos del Perú.
   Selector de destinos arriba + Ficha completa abajo (costos, entradas, transporte, calendario de meses y enlace a hospedajes).
   Sin emojis: usa iconos SVG de PC.icono y tokens de PlanoClaro. */
PC.destinos = {
  filtroActual: { tipo: 'todos', region: 'todos', busqueda: '' },
  seleccionadoId: 'cusco',

  tipoLabel: { historico: 'Histórico', naturaleza: 'Naturaleza', cultural: 'Cultural', playa: 'Playa', aventura: 'Aventura' },
  tipoIcono: { historico: 'edificio', naturaleza: 'mundo', cultural: 'libro', playa: 'brujula', aventura: 'ubicacion' },
  MESES: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],

  render() {
    const datos = window.PC_TURISMO;
    if (!datos) { document.getElementById('destinos').textContent = 'Cargando datos…'; return; }
    const h = PC.h, cont = document.getElementById('destinos');
    PC.vaciar(cont,
      this._barraFiltros(datos.destinos),
      h('p', { class: 'nota', id: 'destinos-contador', style: 'margin-bottom:.8rem' }, ''),
      h('div', { id: 'destinos-selector', class: 'destinos-selector', role: 'list' }),
      h('section', { id: 'destino-ficha', class: 'destino-ficha', 'aria-live': 'polite' })
    );
    this._vincularFiltros(datos.destinos);
    this._actualizarVista(datos.destinos, false);
  },

  _barraFiltros(destinos) {
    const h = PC.h;
    const tipos = ['todos', ...new Set(destinos.map(d => d.tipo))];
    const regiones = ['todos', ...new Set(destinos.map(d => d.region))];
    return h('div', { class: 'barra-filtros', id: 'destinos-filtros', role: 'search' },
      h('div', { class: 'barra-filtros__busqueda' },
        h('label', { for: 'dest-buscar', class: 'sr-only' }, 'Buscar destino'),
        h('input', { type: 'search', id: 'dest-buscar', class: 'barra-filtros__input', placeholder: 'Buscar destino (ej. Cusco, selva, playa, Titicaca…)' })
      ),
      h('div', { class: 'barra-filtros__grupos' },
        h('div', { class: 'filtro-chip-grupo', role: 'group', 'aria-label': 'Filtrar por tipo' },
          h('span', { class: 'filtro-chip-etq' }, 'Tipo:'),
          ...tipos.map(t => h('button', {
            type: 'button',
            class: `filtro-chip${this.filtroActual.tipo === t ? ' filtro-chip--activo' : ''}`,
            dataset: { destTipo: t }, 'aria-pressed': String(this.filtroActual.tipo === t)
          }, t === 'todos' ? 'Todos' : (this.tipoLabel[t] || t)))
        ),
        h('div', { class: 'filtro-chip-grupo', role: 'group', 'aria-label': 'Filtrar por región' },
          h('span', { class: 'filtro-chip-etq' }, 'Región:'),
          ...regiones.map(r => h('button', {
            type: 'button',
            class: `filtro-chip${this.filtroActual.region === r ? ' filtro-chip--activo' : ''}`,
            dataset: { destRegion: r }, 'aria-pressed': String(this.filtroActual.region === r)
          }, r === 'todos' ? 'Todas' : r))
        )
      )
    );
  },

  _vincularFiltros(destinos) {
    const cont = document.getElementById('destinos-filtros');
    if (cont && !cont.dataset.listened) {
      cont.dataset.listened = '1';
      cont.addEventListener('click', e => {
        const btnTipo = e.target.closest('[data-dest-tipo]');
        const btnRegion = e.target.closest('[data-dest-region]');
        if (btnTipo) {
          this.filtroActual.tipo = btnTipo.dataset.destTipo;
          cont.querySelectorAll('[data-dest-tipo]').forEach(b => {
            b.classList.toggle('filtro-chip--activo', b === btnTipo);
            b.setAttribute('aria-pressed', String(b === btnTipo));
          });
          this._actualizarVista(destinos, false);
        }
        if (btnRegion) {
          this.filtroActual.region = btnRegion.dataset.destRegion;
          cont.querySelectorAll('[data-dest-region]').forEach(b => {
            b.classList.toggle('filtro-chip--activo', b === btnRegion);
            b.setAttribute('aria-pressed', String(b === btnRegion));
          });
          this._actualizarVista(destinos, false);
        }
      });
    }
    const inp = document.getElementById('dest-buscar');
    if (inp && !inp.dataset.listened) {
      inp.dataset.listened = '1';
      inp.addEventListener('input', e => {
        this.filtroActual.busqueda = e.target.value.trim().toLowerCase();
        this._actualizarVista(destinos, false);
      });
    }
  },

  _filtrados(destinos) {
    const f = this.filtroActual;
    let lista = destinos;
    if (f.tipo !== 'todos') lista = lista.filter(d => d.tipo === f.tipo);
    if (f.region !== 'todos') lista = lista.filter(d => d.region === f.region);
    if (f.busqueda) {
      lista = lista.filter(d =>
        `${d.nombre} ${d.region} ${d.descripcion} ${(d.etiquetas || []).join(' ')}`.toLowerCase().includes(f.busqueda)
      );
    }
    return lista;
  },

  _precioMinimoLlegar(d) {
    const trans = Object.values(d.transporte || {});
    if (!trans.length) return null;
    const min = Math.min(...trans.map(t => Number(t.precioDesde)).filter(Number.isFinite));
    return Number.isFinite(min) ? min : null;
  },

  _actualizarVista(destinos, hacerScroll) {
    const h = PC.h;
    const lista = this._filtrados(destinos);
    const contador = document.getElementById('destinos-contador');
    const selCont = document.getElementById('destinos-selector');
    const fichaCont = document.getElementById('destino-ficha');

    if (contador) {
      contador.textContent = `${lista.length} ${lista.length === 1 ? 'destino disponible' : 'destinos disponibles'} · Toca uno para ver su guía completa, entradas y transporte.`;
    }

    if (!lista.length) {
      PC.vaciar(selCont);
      PC.vaciar(fichaCont, h('div', { class: 'sin-resultados', role: 'alert' },
        h('div', { class: 'sin-resultados__icono', 'aria-hidden': 'true' }, '!'),
        h('h3', { class: 'sin-resultados__titulo' }, 'No encontramos destinos con esos filtros'),
        h('p', { class: 'sin-resultados__texto' }, 'Prueba cambiando la región, el tipo de destino o limpiando la búsqueda.')
      ));
      return;
    }

    if (!lista.some(d => d.id === this.seleccionadoId)) {
      this.seleccionadoId = lista[0].id;
    }

    // 1) Selector compacto de destinos
    PC.vaciar(selCont, lista.map((d, i) => {
      const activo = d.id === this.seleccionadoId;
      const minBus = this._precioMinimoLlegar(d);
      const btn = h('button', {
        type: 'button',
        class: `destino-pill${activo ? ' destino-pill--activo' : ''}`,
        dataset: { destId: d.id },
        'aria-pressed': String(activo),
        style: `--i:${i}`
      },
        h('span', { class: 'destino-pill__icono', 'aria-hidden': 'true' }, PC.icono(this.tipoIcono[d.tipo] || 'mapa')),
        h('span', { class: 'destino-pill__info' },
          h('span', { class: 'destino-pill__nombre' }, d.nombre),
          h('span', { class: 'destino-pill__meta' },
            `${d.region}${minBus != null ? ` · Desde S/ ${minBus}` : ''}`
          )
        ),
        h('span', { class: 'destino-pill__flecha', 'aria-hidden': 'true' }, PC.icono('flecha'))
      );
      btn.addEventListener('click', () => {
        if (this.seleccionadoId === d.id) return;
        this.seleccionadoId = d.id;
        PC.sonido && PC.sonido.tocar('elegir');
        this._actualizarVista(destinos, true);
      });
      return btn;
    }));

    // 2) Ficha editorial completa del destino seleccionado
    const actual = lista.find(d => d.id === this.seleccionadoId) || lista[0];
    PC.vaciar(fichaCont, this._fichaCompleta(actual));
    if (hacerScroll) {
      fichaCont.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  },

  _bloqueCostos(titulo, icono, items, esRango) {
    const h = PC.h;
    if (!items.length) return null;
    return h('div', { class: 'destino-bloque' },
      h('h3', { class: 'destino-bloque__titulo' }, PC.icono(icono), h('span', null, titulo)),
      h('ul', { class: 'costos-lista' },
        items.map(([concepto, v]) => {
          const monto = esRango
            ? `S/ ${v.precioDesde}${v.precioHasta !== v.precioDesde ? ` – S/ ${v.precioHasta}` : ''}`
            : (v.precioDesde != null ? `S/ ${v.precioDesde} – S/ ${v.precioHasta}` : `S/ ${v.precio}`);
          return h('li', { class: 'costos-lista__item' },
            h('div', { class: 'costos-lista__texto' },
              h('strong', { class: 'costos-lista__concepto' }, concepto),
              v.nota ? h('p', { class: 'costos-lista__nota' }, v.nota) : null
            ),
            h('span', { class: 'costos-lista__monto' }, monto)
          );
        })
      )
    );
  },

  _fichaCompleta(d) {
    const h = PC.h;
    const entradas = Object.entries(d.costoEntradas || {});
    const transportes = Object.entries(d.transporte || {});
    const mejores = new Set(d.mejoresMeses || []);

    const btnHosp = h('button', { type: 'button', class: 'boton boton--primario' },
      PC.icono('hotel'), h('span', null, `Ver hospedajes en ${d.region}`)
    );
    btnHosp.addEventListener('click', () => {
      if (PC.hospedajes && PC.hospedajes.abrirConRegion) {
        PC.hospedajes.abrirConRegion(d.region);
      } else {
        PC.app.mostrar('hospedajes');
      }
    });

    const btnViaje = h('button', { type: 'button', class: 'boton boton--fantasma' },
      PC.icono('avion'), h('span', null, 'Internet para este viaje')
    );
    btnViaje.addEventListener('click', () => PC.app.iniciarCuestionario('viaje'));

    return h('article', { class: 'panel destino-detalle', dataset: { id: d.id } },
      h('header', { class: 'destino-detalle__cabeza' },
        h('div', { class: 'destino-detalle__titulo-wrap' },
          h('div', { class: 'destino-detalle__badges' },
            h('span', { class: 'chip-tipo' }, this.tipoLabel[d.tipo] || d.tipo),
            h('span', { class: 'destino-detalle__dato' }, PC.icono('ubicacion'), ` ${d.region}`),
            d.altitudMsnm ? h('span', { class: 'destino-detalle__dato' }, `${d.altitudMsnm} msnm`) : null
          ),
          h('h2', { class: 'destino-detalle__nombre' }, d.nombre),
          h('p', { class: 'destino-detalle__desc' }, d.descripcion)
        ),
        h('div', { class: 'destino-detalle__acciones' }, btnHosp, btnViaje)
      ),

      h('div', { class: 'destino-meses' },
        h('span', { class: 'destino-meses__etq' }, 'Mejor época para visitar:'),
        h('div', { class: 'destino-meses__fila', role: 'list', 'aria-label': 'Meses recomendados del año' },
          this.MESES.map(m => h('span', {
            role: 'listitem',
            class: `mes-chip${mejores.has(m) ? ' mes-chip--activo' : ''}`,
            'aria-label': `${m}: ${mejores.has(m) ? 'recomendado' : 'temporada regular o lluvias'}`
          }, m))
        )
      ),

      h('div', { class: 'destino-detalle__grid' },
        d.atracciones && d.atracciones.length ? h('div', { class: 'destino-bloque' },
          h('h3', { class: 'destino-bloque__titulo' }, PC.icono('estrella'), h('span', null, `${d.atracciones.length} lugares imprescindibles`)),
          h('ul', { class: 'destino-atracciones' },
            d.atracciones.map((a, idx) => h('li', null,
              h('span', { class: 'destino-atracciones__num', 'aria-hidden': 'true' }, String(idx + 1).padStart(2, '0')),
              h('span', null, a)
            ))
          )
        ) : null,

        this._bloqueCostos('Precios referenciales de entradas', 'billetera', entradas, false),
        this._bloqueCostos('Cómo llegar y transporte', 'calle', transportes, true)
      ),

      h('footer', { class: 'destino-detalle__pie' },
        d.etiquetas && d.etiquetas.length ? h('div', { class: 'turismo-card__etiquetas' },
          d.etiquetas.map(e => h('span', { class: 'etiqueta' }, e))
        ) : null,
        h('p', { class: 'nota' }, `Fuentes consultadas: ${(d.fuentes || []).map(u => PC.util.dominio(u)).join(', ')} · Precios referenciales en soles (S/) con IGV.`)
      )
    );
  }
};
