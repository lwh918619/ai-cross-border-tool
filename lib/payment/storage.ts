import fs from "fs/promises";
import path from "path";
import { OrderRecord } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const ORDER_FILE = path.join(DATA_DIR, "orders.json");

/**
 * 读取订单列表
 */
export async function readOrders(): Promise<OrderRecord[]> {
  try {
    const content = await fs.readFile(ORDER_FILE, "utf-8");
    return JSON.parse(content) as OrderRecord[];
  } catch {
    return [];
  }
}

/**
 * 保存订单列表
 */
export async function saveOrders(orders: OrderRecord[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(ORDER_FILE, JSON.stringify(orders, null, 2), "utf-8");
}

/**
 * 更新订单
 */
export async function updateOrder(order: OrderRecord): Promise<void> {
  const orders = await readOrders();
  const index = orders.findIndex((item) => item.id === order.id);
  if (index >= 0) {
    orders[index] = order;
  } else {
    orders.unshift(order);
  }
  await saveOrders(orders);
}





