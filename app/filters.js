// Filtering and sorting for the deal list. Pure functions over the deals:
// nothing here touches the page, so the list page can be tested on its own.

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const saved = (d) => Math.round((d.was - d.price) * 100) / 100;

export function categories(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function stores(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

// Every filter is optional: an empty value means "any".
export function applyFilters(deals, { query = '', category = '', store = '', minOff = 0 }) {
  const q = query.trim().toLowerCase();
  return deals.filter((d) => {
    if (q !== '' && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (category !== '' && d.category !== category) return false;
    if (store !== '' && d.store !== store) return false;
    if (percentOff(d) < minOff) return false;
    return true;
  });
}

export const SORTS = {
  discount: { label: 'Biggest discount first', run: (a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a) },
  saving: { label: 'Biggest saving ($) first', run: (a, b) => saved(b) - saved(a) },
  price: { label: 'Lowest price first', run: (a, b) => a.price - b.price },
};

export function applySort(deals, sortKey) {
  const sort = SORTS[sortKey] ?? SORTS.discount;
  return [...deals].sort(sort.run);
}
