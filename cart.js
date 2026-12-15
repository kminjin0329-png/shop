export function addProductToCart(cart, product) {
  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    return cart.map((item) =>
      item.id === product.id
        ? { ...item, quantity: Math.min(item.quantity + 1, 99) }
        : item
    );
  }

  return [...cart, { ...product, quantity: 1 }];
}

export function removeProductFromCart(cart, productId) {
  return cart.filter((item) => item.id !== productId);
}

export function calculateCartSummary(cart) {
  return cart.reduce(
    (summary, item) => {
      const price = Number.isInteger(item.price) && item.price >= 0 ? item.price : 0;
      const quantity =
        Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 99
          ? item.quantity
          : 0;

      return {
        total: summary.total + price * quantity,
        count: summary.count + quantity,
      };
    },
    { total: 0, count: 0 }
  );
}
