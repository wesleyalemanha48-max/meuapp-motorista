export let entregas = [
  { id: 1, retirada: "Restaurante A", entrega: "Cliente B", valor: 12.5, km: 3.2 },
  { id: 2, retirada: "Restaurante C", entrega: "Cliente D", valor: 8.0, km: 2.0 }
];

export const getEntregas = () => {
  return new Promise(resolve => {
    setTimeout(() => resolve(entregas), 500);
  });
};

export const aceitarEntrega = (id) => {
  entregas = entregas.filter(e => e.id !== id);
};