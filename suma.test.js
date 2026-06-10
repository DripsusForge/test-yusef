// suma.test.js — 10 tests unitarios con Jest

const {
  suma,
  getUser,
  getWelcome,
  getItems,
  getConfig,
  calcPrice,
  dividir,
  enviarEmail,
  fetchUser,
} = require('./suma');

// 1. .toBe() — igualdad estricta para primitivos
test('1 · toBe · suma de 5 + 6 debe ser 11', () => {
  expect(suma(5, 6)).toBe(11);
});

// 2. .toEqual() — comparación profunda de objetos
test('2 · toEqual · getUser retorna el objeto completo esperado', () => {
  expect(getUser(1)).toEqual({ id: 1, name: 'Ana', role: 'admin' });
});

// 3. .toBeTruthy() / .toBeFalsy()
test('3 · toBeTruthy / toBeFalsy · verificar valores de JS', () => {
  expect(suma(1, 1)).toBeTruthy();
  expect(suma(0, 0)).toBeFalsy();
  expect('texto').toBeTruthy();
  expect('').toBeFalsy();
});

// 4. .toBeNull() / .toBeUndefined() / .toBeDefined()
test('4 · toBeNull / toBeDefined · getConfig retorna null y getUser está definido', () => {
  expect(getConfig()).toBeNull();
  expect(getUser(1)).toBeDefined();
  expect(getUser(1).role).not.toBeUndefined();
});

// 5. .toBeGreaterThan() / .toBeLessThan() / .toBeCloseTo()
test('5 · comparación numérica · precio con IVA está en rango válido', () => {
  const price = calcPrice(100);
  expect(price).toBeGreaterThan(100);
  expect(price).toBeLessThan(200);
  expect(0.1 + 0.2).toBeCloseTo(0.3);
});

// 6. .toBeNaN()
test('6 · toBeNaN · división 0/0 y parseo inválido producen NaN', () => {
  expect(0 / 0).toBeNaN();
  expect(parseInt('abc')).toBeNaN();
});

// 7. .toContain() / .toMatch()
test('7 · toContain / toMatch · string y array contienen el valor esperado', () => {
  expect(getWelcome('Luis')).toContain('Luis');
  expect(getWelcome('Luis')).toMatch(/Bienvenido/i);
  expect(getItems()).toContain('pera');
});

// 8. .toHaveLength() / .toMatchObject()
test('8 · toHaveLength / toMatchObject · longitud y subconjunto de propiedades', () => {
  expect(getItems()).toHaveLength(3);
  expect(getUser(5)).toMatchObject({ id: 5, role: 'admin' });
});

// 9. .toThrow()
test('9 · toThrow · dividir por cero lanza el error correcto', () => {
  expect(() => dividir(10, 0)).toThrow('División por cero');
  expect(() => dividir(10, 0)).toThrow(Error);
  expect(() => dividir(10, 2)).not.toThrow();
});

// 10. .resolves / .rejects — promesas async
test('10 · resolves · fetchUser resuelve con el usuario correcto', async () => {
  await expect(fetchUser(1)).resolves.toEqual({ id: 1, name: 'Ana' });
});

test('10 · rejects · fetchUser rechaza con "Not found" para id inexistente', async () => {
  await expect(fetchUser(99)).rejects.toThrow('Not found');
});