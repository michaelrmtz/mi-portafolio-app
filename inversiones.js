import { instituciones } from "./instituciones.js";
import { guardarInstituciones } from "./almacenamiento.js";

const contenidoModal = document.getElementById('contenido-modal');
const modal = document.getElementById('modal');

export const mostrarFormularioInversion = (institucion, renderizarInstituciones, indice = null) => {
    const inversion = indice !== null ? institucion.inversiones[indice] : null;
    contenidoModal.innerHTML = `
                    <h2> ${institucion.nombre} </h2>
                    <p class="subtitulo-modal">Registrar inversión</p>
                    <form id="formulario-inversion">
                    
                    <label>Tipo:</label>
                    <select id="tipo">

                        <option
                            value="plazo"
                            ${inversion?.tipo === 'plazo' ? 'selected' : ''}>
                            A plazo
                        </option>

                        <option
                            value="vista"
                            ${inversion?.tipo === 'vista' ? 'selected' : ''}>
                            A la vista
                        </option>

                    </select>

                        <label>Monto:</label>
                        <input type="number" id="monto" step="0.01" value="${inversion?.monto || ''}">

                        <label>Tasa:</label>
                        <input type="number" id="tasa" step="0.01" value="${inversion?.tasa || ''}">

                        <label>Plazo:</label>
                        <input type="number" id="plazo" value="${inversion?.plazo || ''}">

                        <label>Fecha de inicio:</label>
                        <input type="date" id="fecha-inicio" value="${inversion?.fechaInicio || ''}"/>

                        <label>Vencimiento:</label>
                        <input type="date" id="vencimiento" value="${inversion?.vencimiento || ''}">

                        <button type="submit">
                            Guardar
                        </button>
                    </form>
                `;
    const formularioInversion = document.getElementById('formulario-inversion');
    formularioInversion.addEventListener('submit', e => {
        e.preventDefault();
        const tipo = document.getElementById('tipo').value;
        const monto = document.getElementById('monto').value;
        const tasa = document.getElementById('tasa').value;
        const plazo = document.getElementById('plazo').value;
        const fechaInicio = document.getElementById('fecha-inicio').value;
        const vencimiento = document.getElementById('vencimiento').value;
        if (indice !== null) {
            institucion.inversiones[indice] = {
                tipo,
                monto,
                tasa,
                plazo,
                fechaInicio,
                vencimiento,
            }
        } else {
            institucion.inversiones.push({
                tipo,
                monto,
                tasa,
                plazo,
                fechaInicio,
                vencimiento,
            });
        }
        guardarInstituciones(instituciones);
        renderizarInstituciones();
        mostrarInstitucion(institucion, renderizarInstituciones);
    });
};

export const mostrarInstitucion = (institucion, renderizarInstituciones) => {
    const capitalTotal = institucion.inversiones.reduce((total, inversion) =>
        total + Number(inversion.monto),
        0
    );
    const inversionesHTML = institucion.inversiones.map((inversion, indice) => {
        const informacionPlazo = inversion.tipo === 'plazo'
            ? `
            <div class="detalle-inversion">
                <span>Vencimiento:</span>
                <strong>${inversion.vencimiento}</strong>
            </div>
        `
            : `
            <div class="detalle-inversion">
                <span>Liquidez:</span>
                <strong>💧 Diaria</strong>
            </div>

            <div class="detalle-inversion">
                <span>Vencimiento:</span>
                <strong>Sin vencimiento</strong>
            </div>
        `;
        const informacionTipo =
            inversion.tipo === 'plazo'
                ? `
            <div class="detalle-inversion">
                <span>Plazo:</span>
                <strong>${inversion.plazo} días</strong>
            </div>
        `
                : '';
        return `<div class="tarjeta-inversion">
            <div class="detalle-inversion">
                <span>Monto:</span>
                <strong>$${inversion.monto}</strong>
            </div>
            <div class="detalle-inversion">
                <span>Tipo:</span>
                <strong>${inversion.tipo || 'plazo'}</strong>
            </div>
            <div class="detalle-inversion">
                <span>Tasa:</span>
                <strong>${inversion.tasa}%</strong>
            </div>
            ${informacionTipo}
            ${informacionPlazo}
            <div class="detalle-inversion">
                <button
                    class="btn-editar"
                    data-indice="${indice}"
                >
                Editar
                </button>
                <button
                    class="btn-eliminar"
                    data-indice="${indice}"
                >
                    Eliminar
                </button>
            </div>
        </div>`
    }).join('');
    contenidoModal.innerHTML = `
        <h2>🏦 ${institucion.nombre}</h2>

        <p class="subtitulo-modal">
            Resumen de institución
        </p>
        <p class="resumen-institucion">
            Capital total: $${capitalTotal}
        </p>
        <p class="resumen-institucion">
            Inversiones: ${institucion.inversiones.length}
        </p>
        ${inversionesHTML}
        <button id="agregar-inversion">
            Agregar inversión
        </button>

        <button id="cerrar-modal">
            Cerrar
        </button>
    `;
    const botonCerrar = document.getElementById('cerrar-modal');
    const botonAgregarInversion = document.getElementById('agregar-inversion');
    const botonEliminar = document.querySelectorAll('.btn-eliminar');
    const botonesEditar = document.querySelectorAll('.btn-editar');

    botonCerrar.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    botonAgregarInversion.addEventListener('click', () => {
        mostrarFormularioInversion(institucion, renderizarInstituciones);
    });
    botonEliminar.forEach(boton => {
        boton.addEventListener('click', () => {
            const indice = Number(boton.dataset.indice);
            institucion.inversiones.splice(indice, 1);
            guardarInstituciones(instituciones);
            renderizarInstituciones();
            mostrarInstitucion(institucion, renderizarInstituciones);
        });
    });
    botonesEditar.forEach(boton => {
        boton.addEventListener('click', () => {
            const indice = Number(boton.dataset.indice);
            mostrarFormularioInversion(institucion, renderizarInstituciones, indice);
        });
    });
};