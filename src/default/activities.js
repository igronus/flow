// export async function greet(name) {
//   return `Hello, ${name}!`;
// }

export async function charge_payment(name) {
  return `{
  "payment_id": "py_3abc123xyz",
  "status": "succeeded",
  "amount_charged": 100.00
}`;
}

export async function reserve_inventory(name) {
  return `{
  "order_id": "ORD-12345",
  "items": ["SHIRT-L-BLUE", "SHOES-42-BLACK"]
}`;
}

export async function send_confirmation_email(name) {
  return `{
  "order_id": "ORD-12345",
  "customer_email": "john@example.com",
  "payment_id": "py_3abc123xyz"
}`;
}

export async function ship_order(name) {
  return `{
  "order_id": "ORD-12345",
  "warehouse_location": "WAREHOUSE-NYC",
  "items": ["SHIRT-L-BLUE", "SHOES-42-BLACK"]
}`;
}
