export type Cart = Record<string, number>;

export function changeQuantity(cart: Cart, key: string, delta: number): Cart {
  const next = { ...cart };
  const quantity = (next[key] ?? 0) + delta;
  if (quantity > 0) next[key] = quantity;
  else delete next[key];
  return next;
}

export function matchesProduct(names: string[], query: string, locale: string): boolean {
  const search = query.trim().toLocaleLowerCase(locale);
  return names.some(name => name.toLocaleLowerCase(locale).includes(search));
}
