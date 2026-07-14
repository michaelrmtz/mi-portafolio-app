import { instituciones, crearInstitucion } from "../instituciones.js";
import { mostrarInstitucion } from "../inversiones.js";
import { guardarInstituciones, cargarInstituciones } from "../almacenamiento.js";

const formulario = document.getElementById('formulario');
const entradaInstitucion = document.getElementById('entrada-institucion');
const listaInstituciones = document.getElementById('lista-instituciones');
const contadorInstituciones = document.getElementById('contador-instituciones');
const modal = document.getElementById('modal');
const capitalTotalElemento = document.getElementById('capital-total');

instituciones.push(...cargarInstituciones());

const obtenerCapitalTotalPortafolio = () => {
    return instituciones.reduce(
        (total, institucion) => {

            const capitalInstitucion =
                institucion.inversiones.reduce(
                    (subtotal, inversion) =>
                        subtotal + Number(inversion.monto),
                    0
                );

            return total + capitalInstitucion;
        },
        0
    );
};


const renderizarInstituciones = () => {
    const capitalTotalPortafolio = obtenerCapitalTotalPortafolio();
    listaInstituciones.innerHTML = '';
    instituciones.forEach(institucion => {
        const capitalTotal = institucion.inversiones.reduce((total, inversion) =>
            total + Number(inversion.monto),
            0
        );
        const tarjeta = document.createElement('div');
        tarjeta.classList.add('tarjeta-institucion');
        tarjeta.innerHTML = `
            <h3> ${institucion.nombre} </h3>
            <p> Capital: $${capitalTotal} </p>
            <p> Inversiones: ${institucion.inversiones.length}</p>
            <button
                class="btn-editar-institucion">
                Editar
            </button>
            <button
                class="btn-eliminar-institucion">
                Eliminar
            </button>
        `;
        const botonEditar = tarjeta.querySelector('.btn-editar-institucion');
        const botonEliminar = tarjeta.querySelector('.btn-eliminar-institucion');

        botonEditar.addEventListener('click', e => {
            e.stopPropagation();
            const nuevoNombre = prompt('Nuevo nombre', institucion.nombre);
            if (!nuevoNombre?.trim()) {
                return;
            }
            institucion.nombre = nuevoNombre.trim();
            guardarInstituciones(instituciones);
            renderizarInstituciones();
        });
        botonEliminar.addEventListener('click', e => {
            e.stopPropagation();
            const confirmar = confirm(`¿Eliminar ${institucion.nombre}?`);
            if (!confirmar) {
                return;
            }
            const indice = instituciones.indexOf(institucion);
            instituciones.splice(indice, 1);
            guardarInstituciones(instituciones);
            renderizarInstituciones();

        });
        tarjeta.addEventListener('click', () => {
            modal.style.display = 'block';
            mostrarInstitucion(institucion, renderizarInstituciones);
        });
        listaInstituciones.appendChild(tarjeta);
    });

    contadorInstituciones.textContent = `Total instituciones: ${instituciones.length}`;
    capitalTotalElemento.textContent = `Capital total: $${capitalTotalPortafolio}`;
};

modal.addEventListener('click', e => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

formulario.addEventListener('submit', e => {
    e.preventDefault();
    const nombre = entradaInstitucion.value.trim();
    if (!nombre) {
        return;
    }
    crearInstitucion(nombre);
    guardarInstituciones(instituciones);
    renderizarInstituciones();
    entradaInstitucion.value = '';
});

renderizarInstituciones();
