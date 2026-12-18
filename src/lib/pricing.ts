import type { Artwork } from "@/data/artworks";

export function formatPrice(amount: number, currency = "EUR") {
  return new Intl.NumberFormat("en-IE", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount);
}

export function priceLabel(a: Pick<Artwork, "price" | "status">, showPrices: boolean, currency = "EUR"): string {
  if (!showPrices) return "";
  if (a.status === "sold") return "Sold";
  if (a.status === "archive") return "Not for sale";
  if (a.price == null) return "";
  return formatPrice(a.price, currency);
}

export function optionPriceLabel(price: number, showPrices: boolean, currency = "EUR") {
  return showPrices ? formatPrice(price, currency) : "";
}

export function sizeLabel(size: string | null) {
  return size ?? "";
}

export function artworkDescriptionLine(a: Pick<Artwork, "medium" | "size">) {
  return `${a.medium}${a.size ? `, ${a.size}` : ""}.`;
}
