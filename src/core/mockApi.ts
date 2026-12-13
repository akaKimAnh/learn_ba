export type Method = "GET" | "POST";
interface Order {
  id: string;
  itemId: string;
  quantity: number;
}
interface Request {
  method: Method;
  path: string;
  token: string;
  body: string;
}

const menu = [
  { id: "tea-01", name: "Ô long sữa", priceVnd: 39000 },
  { id: "tea-02", name: "Trà đào", priceVnd: 35000 },
];

export function mockRequest(request: Request, orders: Order[]) {
  const respond = (status: number, data: unknown, next = orders) => ({
    status,
    data,
    orders: next,
  });
  if (request.path === "/menu") {
    return request.method === "GET"
      ? respond(200, menu)
      : respond(405, { code: "METHOD_NOT_ALLOWED", allow: ["GET"] });
  }
  if (request.path !== "/orders")
    return respond(404, { code: "PATH_NOT_FOUND" });
  if (request.token !== "Bearer demo-tea")
    return respond(401, { code: "DEMO_TOKEN_REQUIRED" });
  if (request.method === "GET") return respond(200, orders);
  let item: Partial<Order> | null;
  try {
    item = JSON.parse(request.body) as Partial<Order> | null;
  } catch {
    return respond(400, { code: "INVALID_JSON" });
  }
  if (
    !item ||
    typeof item !== "object" ||
    typeof item.itemId !== "string" ||
    !menu.some((menuItem) => menuItem.id === item?.itemId) ||
    typeof item.quantity !== "number" ||
    !Number.isInteger(item.quantity) ||
    item.quantity < 1 ||
    item.quantity > 10
  ) {
    return respond(422, {
      code: "INVALID_ORDER",
      fields: {
        itemId: menu.map((entry) => entry.id),
        quantity: "1–10, integer",
      },
    });
  }
  const order = {
    id: `MOCK-${orders.length + 1}`,
    itemId: item.itemId,
    quantity: item.quantity,
  };
  return respond(201, order, [...orders, order]);
}
