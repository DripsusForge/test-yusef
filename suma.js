// suma.js — funciones de ejemplo para los tests

function suma(a, b) { return a + b; }

function getUser(id) { return { id, name: 'Ana', role: 'admin' }; }

function getWelcome(name) { return `Bienvenido, ${name}!`; }

function getItems() { return ['manzana', 'pera', 'uva']; }

function getConfig() { return null; }

function calcPrice(n) { return n * 1.19; }

function dividir(a, b) {
  if (b === 0) throw new Error('División por cero');
  return a / b;
}

function enviarEmail(dest, logger) {
  logger('OK');
  return true;
}

function fetchUser(id) {
  return id === 99
    ? Promise.reject(new Error('Not found'))
    : Promise.resolve({ id, name: 'Ana' });
}

module.exports = {
  suma,
  getUser,
  getWelcome,
  getItems,
  getConfig,
  calcPrice,
  dividir,
  enviarEmail,
  fetchUser,
};