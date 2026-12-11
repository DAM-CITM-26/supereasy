function PantallaCesta({ estado }) {
    if (estado.cesta.length === 0) return Vacio({ icono: '🧺', texto: 'Tu cesta está vacía. Añade productos desde su ficha.' })
    const totales = totalesPorSuper(estado.cesta, PRODUCTOS, SUPERMERCADOS)
    const nombres = Object.keys(totales).sort((a, b) => totales[a] - totales[b])
    const mejor = nombres[0]
    const lineas = estado.cesta.map((l) => {
      const producto = PRODUCTOS.find((p) => p.id === l.productoId)
      return `<li><a class="crece enlace-fila" href="#/producto/${producto.id}"><h3>${producto.nombre}</h3></a>${SelectorCantidad({ nombre: 'cesta-' + producto.id, etiqueta: '', valor: l.cantidad, min: 0, max: 20 })}</li>`
    })
    return `
      <div class="stack">
        <ul class="list">${lineas.join('')}</ul>
        <label class="field">Presupuesto (€)<input type="number" min="0" step="1" value="${estado.presupuesto}" data-campo="presupuesto"></label>
        ${mejor
          ? `<section class="formulario stack">
               <p>🏆 Lo más barato: <b>${mejor}</b>, ${euros(totales[mejor])}</p>
               ${totales[mejor] > estado.presupuesto ? `<p>⚠️ Te pasas del presupuesto en ${euros(totales[mejor] - estado.presupuesto)}.</p>` : '<p>✅ Dentro del presupuesto.</p>'}
               <table class="tabla"><tbody>${nombres.map((n) => `<tr><td>${n}</td><td>${euros(totales[n])}</td></tr>`).join('')}</tbody></table>
             </section>`
          : '<p class="formulario">Ningún supermercado tiene todos los productos de tu cesta.</p>'}
      </div>`
  }