const fmt = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
// test
export const inr = (n: number) => fmt.format(n);
export const pctOff = (price: number, mrp: number) => Math.round(((mrp - price) / mrp) * 100);
