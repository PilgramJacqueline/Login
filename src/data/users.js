/*
 - ARREGLO CENTRAL DE USUARIOS
 - Este arreglo contiene todos los usuarios del sistema.
 - IMPORTANTE: Debe incluir al menos un usuario con rol 'user' y uno con rol 'admin'.
 - Solo es una similacin xd, ya en app en funcion esto vendria de la BD
 */
export const users = [
  // Usuario con rol 'user' - acceso a perfil básico
  {
    username: 'user1',
    fullName: 'Usuario Prueba',
    role: 'user',
    password: 'user1Pass',
  },
  {
    username: 'user2',
    fullName: 'Alan Salgado Arias',
    role: 'user',
    password: 'alan123',
  },
   
 
  {
    username: 'user3',
    fullName: 'Ernesto Dominguez Figueroa',
    role: 'user',
    password: 'ernesto123',
  },
  {
    username: 'user4',
    fullName: 'Santiago Acosta Sotelo',
    role: 'user',
    password: 'santiago123',
  },
  {
    username: 'user5',
    fullName: 'Jacqueline Pilgram Montes de Oca',
    role: 'user',
    password: 'pili123',
  },
 
  // Usuario con rol 'admin' - acceso a tabla de usuarios y perfil
  {
    username: 'admin1',
    fullName: 'Adminstrador Principal',
    role: 'admin',
    password: 'adminpass',
  },
   {
    username: 'admin2',
    fullName: 'Izabella Campos Nazario',
    role: 'admin',
    password: 'izabella123',
  },



];
