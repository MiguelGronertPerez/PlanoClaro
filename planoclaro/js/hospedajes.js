/* hospedajes.js — Vista de hospedajes peruanos de todos los rangos.
   Desde el hostal más económico hasta el lodge más exclusivo. */
PC.hospedajes = {
  filtroActual: { rango: 'todos', region: 'todos', categoria: 'todos', busqueda: '' },

  rangoLabel: {
    economico: 'Económico (hasta S/ 100/noche)',
    moderado:  'Moderado (S/ 100–300/noche)',
    superior:  'Superior (S/ 300–700/noche)',
    exclusivo: 'Exclusivo (más de S/ 700/noche)'
  },
  rangoClase: { economico: 'eco', moderado: 'mod', superior: 'sup', exclusivo: 'excl' },
  categoriaLabel: { hostal: 'Hostal', hotel: 'Hotel', lodge: 'Lodge', crucero: 'Crucero' },
  categoriaIcono: { hostal: 'casa', hotel: 'hotel', lodge: 'edificio', crucero: 'mundo' },

  abrirConRegion(region) {
    const datos = window.PC_TURISMO;
    const existe = datos && datos.hospedajes.some(h => h.region === region);
    this.filtroActual = { rango: 'todos', region: existe ? region : 'todos', categoria: 'todos', busqueda: '' };
    PC.app.mostrar('hospedajes');
  },

  render() {
    const datos = window.PC_TURISMO;
    if (!datos) { document.getElementById('hospedajes').textContent = 'Cargando datos…'; return; }
    const h = PC.h, cont = document.getElementById('hospedajes');
    PC.vaciar(cont,
      this._intro(),
      this._barraFiltros(datos.hospedajes),
      h('p', { class: 'nota', style: 'margin-bottom:1rem' },
        `${datos.hospedajes.length} hospedajes verificados. Precios en S/ por noche con IGV. Consultar disponibilidad en la plataforma antes de reservar.`
      ),
      h('div', { id: 'hospedajes-grid', class: 'turismo-grid' })
    );
    this._vincularFiltros(datos.hospedajes);
    this._renderGrid(datos.hospedajes);
  },

  _intro() {
    const h = PC.h;
    const rangos = Object.entries(this.rangoLabel);
    return h('div', { class: 'hospedaje-rangos-resumen' },
      h('p', { class: 'intro', style: 'margin-bottom:1rem' },
        'Desde hostales mochileros hasta ecolodges 5 estrellas. Todas empresas peruanas o con operación en el Perú.'
      ),
      h('div', { class: 'rangos-chips', 'aria-label': 'Rangos de precio disponibles' },
        rangos.map(([k, v]) => h('span', { class: `rango-pill rango-pill--${this.rangoClase[k]}` }, v))
      )
    );
  },

  _barraFiltros(hospedajes) {
    const h = PC.h;
    const rangos = ['todos', 'economico', 'moderado', 'superior', 'exclusivo'];
    const regiones = ['todos', ...new Set(hospedajes.map(d => d.region))];
    const categorias = ['todos', ...new Set(hospedajes.map(d => d.categoria))];
    return h('div', { class: 'barra-filtros', id: 'hosp-filtros', role: 'search' },
      h('div', { class: 'barra-filtros__busqueda' },
        h('label', { for: 'hosp-buscar', class: 'sr-only' }, 'Buscar hospedaje'),
        h('input', { type: 'search', id: 'hosp-buscar', class: 'barra-filtros__input', placeholder: 'Buscar hospedaje (ej. Cusco, lodge, hostal, Miraflores…)' })
      ),
      h('div', { class: 'barra-filtros__grupos' },
        h('div', { class: 'filtro-chip-grupo', role: 'group', 'aria-label': 'Filtrar por precio' },
          h('span', { class: 'filtro-chip-etq' }, 'Rango:'),
          ...rangos.map(r => h('button', {
            type: 'button',
            class: `filtro-chip${this.filtroActual.rango === r ? ' filtro-chip--activo' : ''}`,
            dataset: { hospRango: r }, 'aria-pressed': String(this.filtroActual.rango === r)
          }, r === 'todos' ? 'Todos' : this.rangoLabel[r]))
        ),
        h('div', { class: 'filtro-chip-grupo', role: 'group', 'aria-label': 'Filtrar por región' },
          h('span', { class: 'filtro-chip-etq' }, 'Ciudad:'),
          ...regiones.map(r => h('button', {
            type: 'button',
            class: `filtro-chip${this.filtroActual.region === r ? ' filtro-chip--activo' : ''}`,
            dataset: { hospRegion: r }, 'aria-pressed': String(this.filtroActual.region === r)
          }, r === 'todos' ? 'Todas' : r))
        ),
        h('div', { class: 'filtro-chip-grupo', role: 'group', 'aria-label': 'Filtrar por tipo' },
          h('span', { class: 'filtro-chip-etq' }, 'Tipo:'),
          ...categorias.map(c => h('button', {
            type: 'button',
            class: `filtro-chip${this.filtroActual.categoria === c ? ' filtro-chip--activo' : ''}`,
            dataset: { hospCat: c }, 'aria-pressed': String(this.filtroActual.categoria === c)
          }, c === 'todos' ? 'Todos' : (this.categoriaLabel[c] || c)))
        )
      )
    );
  },

  _vincularFiltros(hospedajes) {
    const cont = document.getElementById('hosp-filtros');
    if (!cont || cont.dataset.listened) return;
    cont.dataset.listened = '1';
    cont.addEventListener('click', e => {
      const btnR = e.target.closest('[data-hosp-rango]');
      const btnReg = e.target.closest('[data-hosp-region]');
      const btnCat = e.target.closest('[data-hosp-cat]');
      if (btnR) {
        this.filtroActual.rango = btnR.dataset.hospRango;
        cont.querySelectorAll('[data-hosp-rango]').forEach(b => { b.classList.toggle('filtro-chip--activo', b === btnR); b.setAttribute('aria-pressed', String(b === btnR)); });
        this._renderGrid(hospedajes);
      }
      if (btnReg) {
        this.filtroActual.region = btnReg.dataset.hospRegion;
        cont.querySelectorAll('[data-hosp-region]').forEach(b => { b.classList.toggle('filtro-chip--activo', b === btnReg); b.setAttribute('aria-pressed', String(b === btnReg)); });
        this._renderGrid(hospedajes);
      }
      if (btnCat) {
        this.filtroActual.categoria = btnCat.dataset.hospCat;
        cont.querySelectorAll('[data-hosp-cat]').forEach(b => { b.classList.toggle('filtro-chip--activo', b === btnCat); b.setAttribute('aria-pressed', String(b === btnCat)); });
        this._renderGrid(hospedajes);
      }
    });
    const inp = document.getElementById('hosp-buscar');
    if (inp && !inp.dataset.listened) {
      inp.dataset.listened = '1';
      inp.addEventListener('input', e => {
        this.filtroActual.busqueda = e.target.value.trim().toLowerCase();
        this._renderGrid(hospedajes);
      });
    }
  },

  _renderGrid(hospedajes) {
    const h = PC.h, f = this.filtroActual;
    const rangoOrden = ['economico', 'moderado', 'superior', 'exclusivo'];
    let lista = hospedajes;
    if (f.rango !== 'todos') lista = lista.filter(d => d.rango === f.rango);
    if (f.region !== 'todos') lista = lista.filter(d => d.region === f.region);
    if (f.categoria !== 'todos') lista = lista.filter(d => d.categoria === f.categoria);
    if (f.busqueda) lista = lista.filter(d =>
      `${d.nombre} ${d.empresa} ${d.ciudad} ${d.region} ${d.descripcion} ${(d.etiquetas||[]).join(' ')}`.toLowerCase().includes(f.busqueda)
    );
    // Ordenar de más económico a más exclusivo
    lista = [...lista].sort((a, b) => rangoOrden.indexOf(a.rango) - rangoOrden.indexOf(b.rango));

    const grid = document.getElementById('hospedajes-grid');
    if (!lista.length) {
      PC.vaciar(grid, h('div', { class: 'sin-resultados', role: 'alert' },
        h('div', { class: 'sin-resultados__icono', 'aria-hidden': 'true' }, '!'),
        h('p', null, 'Sin hospedajes con esos filtros. Prueba otra región o rango de precio.')
      ));
      return;
    }
    PC.vaciar(grid, lista.map(d => this._tarjeta(d)));
    grid.querySelectorAll('.turismo-card').forEach((el, i) => el.style.setProperty('--i', i));
    if (PC.mov) PC.mov.revelar(grid);
  },

  _estrellas(n) {
    if (!n) return '';
    return `${n} estrellas`;
  },

  _tarjeta(d) {
    const h = PC.h, s = n => `S/ ${Number(n).toFixed(0)}`;
    const hayRango = d.precioDesde !== d.precioHasta;
    const precioTexto = hayRango ? `${s(d.precioDesde)} – ${s(d.precioHasta)}` : s(d.precioDesde);
    return h('article', {
      class: `turismo-card turismo-card--hosp turismo-card--${this.rangoClase[d.rango]} inclinable revelar`,
      dataset: { id: d.id }
    },
      h('div', { class: 'turismo-card__brillo', 'aria-hidden': 'true' }),

      h('div', { class: 'turismo-card__cabeza' },
        h('span', { class: 'turismo-card__icono', 'aria-hidden': 'true' }, PC.icono(this.categoriaIcono[d.categoria] || 'hotel')),
        h('div', null,
          h('div', { style: 'display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:.3rem' },
            h('span', { class: `rango-pill rango-pill--${this.rangoClase[d.rango]}` }, this.rangoLabel[d.rango]),
            h('span', { class: 'chip-tipo' }, this.categoriaLabel[d.categoria] || d.categoria)
          ),
          h('h3', { class: 'turismo-card__titulo' }, d.nombre),
          h('p', { class: 'turismo-card__region' },
            PC.icono('ubicacion'), ` ${d.ciudad}, ${d.region}`,
            d.estrellas ? h('span', { style: 'margin-left:.4rem' }, `· ${this._estrellas(d.estrellas)}`) : null
          )
        )
      ),

      h('div', { class: 'precio', style: 'margin:.7rem 0' },
        h('span', { class: 'precio__etq' }, 'Precio por noche (con IGV)'),
        h('span', { class: 'precio__monto plan__precio-destacado' }, precioTexto),
        h('span', { class: 'precio__per' }, ' / noche')
      ),

      h('p', { class: 'turismo-card__desc' }, d.descripcion),

      d.incluye && d.incluye.length ? h('div', { class: 'turismo-card__incluye' },
        h('strong', null, 'Incluye:'),
        h('ul', { class: 'turismo-card__lista turismo-card__lista--inline' },
          d.incluye.map(item => h('li', null, item))
        )
      ) : null,

      d.origen ? h('p', { class: 'nota' }, `Empresa: ${d.empresa} · ${d.origen}`) : null,

      d.aceptaWalletPeru ? h('p', { class: 'nota nota--ok' }, PC.icono('ok'), ' Acepta Yape / Plin') : null,

      d.etiquetas && d.etiquetas.length ? h('div', { class: 'turismo-card__etiquetas' },
        d.etiquetas.map(e => h('span', { class: 'etiqueta' }, e))
      ) : null,

      h('div', { class: 'turismo-card__pie' },
        d.plataformas && d.plataformas.length
          ? PC.enlaceExterno(d.plataformas[0], `Ver en ${PC.util.dominio(d.plataformas[0])}`, 'boton boton--primario boton--ancho')
          : null
      )
    );
  }
};
