export default async function StripePayment(paymentID: string) {
  window.open(`https://buy.stripe.com/5kAg1BgTLe337Pq5kl?client_reference_id=${paymentID}`, '_blank')
}
