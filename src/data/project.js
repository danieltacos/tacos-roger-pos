// Información del proyecto escolar y de la app. Un solo lugar para el Footer y "Acerca de".
import appConfig from '../../app.json';

export const appInfo = {
  name: appConfig.expo.name, // "Tacos el Roger POS"
  version: appConfig.expo.version, // se toma de app.json para que no se desincronice
  description:
    'Punto de venta e inventario para la taquería Tacos el Roger. Permite tomar pedidos y cobrar ' +
    '(efectivo o tarjeta, con cálculo de cambio), administrar el menú, llevar el control de insumos ' +
    'con descuento automático al vender y consultar reportes de ventas. Los datos se guardan en el ' +
    'teléfono y se conservan al cerrar la app.',
  tech: 'React Native + Expo · React Navigation · AsyncStorage',
};

export const projectInfo = {
  member: 'Daniel Munguía de la Rosa',
  subject: 'Desarrollo de Aplicaciones Web en la Nube y Móviles',
  professor: 'Zeus Emanuel Gutiérrez Cobián',
  term: '2026B',
  institution: 'CUCEI - Universidad de Guadalajara',
};

// Filas para mostrar la información del proyecto.
export const projectCredits = [
  { icon: 'person-outline', label: 'Integrante', value: projectInfo.member },
  { icon: 'book-outline', label: 'Materia', value: projectInfo.subject },
  { icon: 'school-outline', label: 'Profesor', value: projectInfo.professor },
  { icon: 'calendar-outline', label: 'Calendario', value: projectInfo.term },
];
