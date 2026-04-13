export const currency = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

export const shortDate = (value: string) =>
  new Date(value + 'T00:00:00').toLocaleDateString('pt-BR');

export const uid = (prefix: string) => `${prefix}_${Math.random().toString(36).slice(2, 9)}`;

export const nextCode = (prefix: string, list: string[]) => {
  const max = list.reduce((acc, item) => {
    const n = Number(item.split('-').pop());
    return Number.isFinite(n) ? Math.max(acc, n) : acc;
  }, 0);
  const padded = String(max + 1).padStart(3, '0');
  return `${prefix}-2026-${padded}`;
};
