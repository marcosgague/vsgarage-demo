(function () {
  "use strict";

  var datos = window.VS_GARAGE;
  var coches = datos.vehiculos;
  var euros = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 0, useGrouping: true });

  function precio(n) { return euros.format(n).replace(/(\d)(?=(\d{3})+$)/, "$1.") + " €"; }
  function km(n) { return euros.format(n).replace(/(\d)(?=(\d{3})+$)/, "$1.") + " km"; }
  function nombre(c) { return c.marca + " " + c.modelo; }
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (s) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s];
    });
  }
  function enlaceWa(mensaje) {
    return "https://wa.me/" + datos.whatsapp + "?text=" + encodeURIComponent(mensaje);
  }
  function mensajeCoche(c) {
    return "Hola, os escribo desde vuestra web. ¿Sigue disponible el " + nombre(c) + "?";
  }

  /* ---------- Tarjetas del stock ---------- */
  function tarjeta(c) {
    var img = c.imagenes[0];
    return (
      '<li class="tarjeta">' +
        '<a class="tarjeta__enlace" href="#coche-' + c.id + '">' +
          '<span class="tarjeta__foto">' +
            '<img src="' + img.src + '" alt="' + esc(img.alt) + '" loading="lazy" width="1600" height="900">' +
            (img.ejemplo ? '<span class="etiqueta-ejemplo">Imagen de ejemplo</span>' : "") +
            '<span class="tarjeta__precio"><span>' + precio(c.precio) + '</span><small>al contado</small></span>' +
          "</span>" +
          '<span class="tarjeta__cuerpo">' +
            '<span class="tarjeta__marca">' + esc(c.marca) + "</span>" +
            '<span class="tarjeta__modelo">' + esc(c.modelo) + "</span>" +
            '<span class="tarjeta__datos">' +
              "<span><small>Año</small>" + c.anio + "</span><span><small>Kilómetros</small>" + km(c.km) + "</span><span><small>Combustible</small>" + esc(c.combustible) + "</span>" +
            "</span>" +
            '<span class="tarjeta__ver">Ver ficha<svg class="icono" aria-hidden="true"><use href="#i-flecha"/></svg></span>' +
          "</span>" +
        "</a>" +
      "</li>"
    );
  }

  document.getElementById("rejilla-stock").innerHTML = coches.map(tarjeta).join("");


  /* ---------- Opiniones y redes ---------- */
  document.getElementById("nota-cifra").textContent = datos.google.nota;
  document.getElementById("nota-pie").innerHTML =
    'Valoración media en Google con ' + datos.google.total + ' reseñas. <a href="' + datos.google.url + '" target="_blank" rel="noopener">Ver todas en Google</a>';
  document.getElementById("lista-opiniones").innerHTML = datos.opiniones.map(function (o) {
    return '<li class="opinion"><blockquote><p>' + esc(o.texto) + '</p></blockquote>' +
      '<p class="opinion__autor"><span>' + esc(o.autor) + '</span> · ' + esc(o.cuando) + ' en Google</p></li>';
  }).join("");
  document.getElementById("lista-redes").innerHTML = datos.redes.map(function (r) {
    return '<a href="' + r.url + '" target="_blank" rel="noopener">' + esc(r.nombre) + ' <span>' + esc(r.usuario) + '</span></a>';
  }).join("");

  /* ---------- Enlaces de WhatsApp fijos ---------- */
  document.querySelectorAll('[data-wa="general"]').forEach(function (a) {
    a.href = enlaceWa("Hola, os escribo desde vuestra web. Me gustaría información sobre vuestros coches.");
  });

  document.getElementById("form-busco").addEventListener("submit", function (e) {
    e.preventDefault();
    enlaceBusco.click();
  });

  /* El botón es un enlace normal: su destino se actualiza mientras se escribe. */
  var formBusco = document.getElementById("form-busco");
  var enlaceBusco = document.getElementById("enlace-busco");
  function actualizarBusco() {
    var modelo = formBusco.modelo.value.trim() || "[marca y modelo]";
    var presupuesto = formBusco.presupuesto.value.trim().replace(/\s*€$/, "") || "[importe]";
    enlaceBusco.href = enlaceWa("Hola, busco un " + modelo + " y mi presupuesto es de " + presupuesto + " €. ¿Podéis ayudarme?");
  }
  formBusco.addEventListener("input", actualizarBusco);
  actualizarBusco();

  /* ---------- Ficha ---------- */
  var vistaPortada = document.getElementById("vista-portada");
  var vistaFicha = document.getElementById("vista-ficha");
  var barraWa = document.getElementById("barra-wa");

  function fila(etq, valor) {
    return "<div><dt>" + etq + "</dt><dd>" + valor + "</dd></div>";
  }

  function detalles(c) {
    var m = c.medidas;
    var campos = [
      ["Cambio", c.cambio], ["Cilindrada", c.cilindrada],
      ["Distintivo DGT", c.etiqueta], ["Carrocería", c.carroceria],
      ["Puertas", c.puertas], ["Plazas", c.plazas], ["Color", c.color],
      ["Largo × ancho × alto", m && [m.largo, m.ancho, m.alto].join(" × ") + " mm"]
    ].filter(function (par) { return par[1]; });
    var html = campos.length ? '<section class="detalle"><h2>Ficha técnica</h2><dl class="datos">' +
      campos.map(function (par) { return fila(par[0], esc(par[1])); }).join("") + "</dl></section>" : "";
    if (c.equipamiento && c.equipamiento.length) {
      html += '<section class="detalle"><h2>Equipamiento</h2><ul>' +
        c.equipamiento.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") + "</ul></section>";
    }
    return html;
  }

  function pintarFicha(c) {
    var principal = c.imagenes[0];
    var wa = enlaceWa(mensajeCoche(c));
    var miniaturas = c.imagenes.length > 1
      ? '<div class="galeria__minis" role="list">' + c.imagenes.map(function (img, i) {
          return '<button type="button" role="listitem" class="galeria__mini" data-i="' + i + '" aria-label="Ver foto ' + (i + 1) + ' de ' + c.imagenes.length + '"' + (i === 0 ? ' aria-current="true"' : "") + '>' +
            '<img src="' + img.src + '" alt="" loading="lazy"></button>';
        }).join("") + "</div>"
      : "";

    vistaFicha.innerHTML =
      '<div class="contenedor">' +
        '<a class="volver" href="#stock"><svg class="icono" aria-hidden="true"><use href="#i-flecha"/></svg>Volver al stock</a>' +
        '<div class="ficha__rejilla">' +
          '<div class="galeria">' +
            '<div class="galeria__principal">' +
              '<img id="foto-principal" src="' + principal.src + '" alt="' + esc(principal.alt) + '" width="1600" height="900">' +
              (principal.ejemplo ? '<span class="etiqueta-ejemplo">Imagen de ejemplo</span>' : "") +
            "</div>" +
            miniaturas +
          "</div>" +
          '<div class="ficha__info">' +
            '<p class="ficha__marca">' + esc(c.marca) + "</p>" +
            '<h1 class="ficha__modelo" tabindex="-1">' + esc(c.modelo) + "</h1>" +
            '<p class="ficha__precio"><span>' + precio(c.precio) + '</span><small>al contado</small></p>' +
            (c.ivaIncluido || c.garantia ? '<p class="condiciones">' +
              [c.ivaIncluido && "IVA incluido", c.garantia && "Garantía de " + esc(c.garantia)].filter(Boolean).join(" · ") + "</p>" : "") +
            (c.precioFinanciado ? '<p class="condiciones">Precio financiado ' + precio(c.precioFinanciado) + ". Consulta las condiciones con VS Garage.</p>" : "") +
            '<dl class="datos">' +
              fila("Año", c.anio) +
              fila("Kilómetros", km(c.km)) +
              fila("Combustible", esc(c.combustible)) +
              fila("Potencia", c.cv + " CV") +
            "</dl>" +
            '<div class="botones botones--ficha">' +
              '<a class="boton boton--primario" href="' + wa + '" target="_blank" rel="noopener"><svg class="icono" aria-hidden="true"><use href="#i-whatsapp"/></svg>Preguntar por este coche</a>' +
              '<a class="boton boton--contorno" href="#stock">Volver al stock</a>' +
            "</div>" +
            '<p class="ficha__nota">Te responde una persona del concesionario. Puedes preguntar también por teléfono: <a href="tel:+34650964045">' + datos.telefono + "</a>.</p>" +
          "</div>" +
        "</div>" +
      detalles(c) + "</div>";

    barraWa.querySelector("a").href = wa;

    var foto = document.getElementById("foto-principal");
    vistaFicha.querySelectorAll(".galeria__mini").forEach(function (b) {
      b.addEventListener("click", function () {
        var img = c.imagenes[+b.dataset.i];
        vistaFicha.querySelectorAll(".galeria__mini").forEach(function (o) { o.removeAttribute("aria-current"); });
        b.setAttribute("aria-current", "true");
        foto.classList.add("cambiando");
        setTimeout(function () {
          foto.src = img.src;
          foto.alt = img.alt;
          foto.classList.remove("cambiando");
        }, 140);
      });
    });
  }

  /* ---------- Rutas por hash ---------- */
  function ruta() {
    var h = location.hash;
    var m = h.match(/^#coche-([\w-]+)$/);
    var coche = m && coches.find(function (c) { return c.id === m[1]; });

    if (coche) {
      pintarFicha(coche);
      vistaPortada.hidden = true;
      vistaFicha.hidden = false;
      barraWa.hidden = false;
      document.body.classList.add("en-ficha");
      document.title = nombre(coche) + " · VS Garage Premium Cars";
      window.scrollTo({ top: 0, behavior: "instant" });
      var t = vistaFicha.querySelector(".ficha__modelo");
      if (t) t.focus({ preventScroll: true });
      return;
    }

    var vieneDeFicha = vistaPortada.hidden;
    vistaPortada.hidden = false;
    vistaFicha.hidden = true;
    barraWa.hidden = true;
    document.body.classList.remove("en-ficha");
    document.title = "VS Garage Premium Cars · Coches de ocasión en Almendralejo";
    var destino = h && h.length > 1 && document.getElementById(h.slice(1));
    if (vieneDeFicha) {
      // Al volver de una ficha, la portada acaba de mostrarse: saltamos sin animación.
      var raiz = document.documentElement;
      raiz.style.scrollBehavior = "auto";
      requestAnimationFrame(function () {
        if (destino) destino.scrollIntoView({ block: "start" });
        else window.scrollTo(0, 0);
        setTimeout(function () { raiz.style.scrollBehavior = ""; }, 50);
      });
    } else if (!destino) {
      window.scrollTo(0, 0);
    }
  }

  window.addEventListener("hashchange", ruta);
  ruta();
})();
