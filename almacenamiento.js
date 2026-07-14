export const guardarInstituciones = instituciones => {
    localStorage.setItem('instituciones', JSON.stringify(instituciones));
};

export const cargarInstituciones = () => {
    return JSON.parse(localStorage.getItem('instituciones')) || [];
};