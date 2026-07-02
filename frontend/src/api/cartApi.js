const CART_KEY = "mp_cart_items";

const getItems = () => {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
};

const saveItems = (items) => {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
};

export const getCart = async () => {
  const items = getItems();
  return { items };
};

export const addToCart = async ({ product, name, image, price, quantity = 1 }) => {
  const items = getItems();
  const existing = items.find((i) => i.product === product);

  let updated;
  if (existing) {
    updated = items.map((i) =>
      i.product === product ? { ...i, quantity: i.quantity + quantity } : i
    );
  } else {
    updated = [...items, { product, name, image, price, quantity }];
  }

  saveItems(updated);
  return { items: updated };
};


export const removeFromCart = async (productId) => {
  const updated = getItems().filter((i) => i.product !== productId);
  saveItems(updated);
  return { items: updated };
};


export const clearCart = () => {
  localStorage.removeItem(CART_KEY);
};