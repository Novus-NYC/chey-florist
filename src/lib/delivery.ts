export const deliveryFees = {
  '10301': 5,
  '10302': 10,
  '10303': 5,
  '10304': 10,
  '10305': 10,
  '10306': 15,
  '10307': 20,
  '10308': 15,
  '10309': 20,
  '10310': 5,
  '10312': 20,
  '10314': 10,
} as const;

export function deliveryFee(zip: string) {
  const normalized = zip.trim();
  return Object.hasOwn(deliveryFees, normalized)
    ? deliveryFees[normalized as keyof typeof deliveryFees]
    : undefined;
}
