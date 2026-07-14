export const instituciones = [];

export const crearInstitucion = nombre => {
    instituciones.push({
        nombre,
        inversiones: [],
    });
};