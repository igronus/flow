import { proxyActivities, sleep } from '@temporalio/workflow';

const { greet } = proxyActivities({
  startToCloseTimeout: '1 minute',
});

const { charge_payment, reserve_inventory, send_confirmation_email, ship_order } = proxyActivities({
  startToCloseTimeout: '1 minute',
});

/** A workflow that simply calls an activity */
export async function example(name) {
  return await greet(name);
}

export async function flow(name) {
  await charge_payment(name);
  await reserve_inventory(name);
  await send_confirmation_email(name);
  
  await sleep(3600 * 2 * 1000);
  
  return await ship_order(name);
}
