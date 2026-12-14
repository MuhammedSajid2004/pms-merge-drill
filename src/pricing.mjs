export function quote(rules, nights) {
  const discount = Math.round((rules.basePriceCents * (rules.loyaltyDiscountPercent ?? 0)) / 100)
  const taxable = rules.basePriceCents - discount
  const nightlyTax = Math.round((taxable * rules.taxPercent) / 100)
  return (taxable + nightlyTax) * nights
}