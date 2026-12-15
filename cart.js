export const FREE_SHIPPING_MIN = 30000;
export const SHIPPING_FEE = 3000;

export function isValidQuantity(qty) {
  return Number.isInteger(qty) && qty >= 1 && qty <= 99;
}

export function addItem(cart, productId, qty = 1) {
  if (!isValidQuantity(qty)) {
    throw new RangeError(`허용되지 않는 수량: ${qty}`);
  }

  const existingItem = cart.find((item) => item.productId === productId);
  const nextQuantity = existingItem ? existingItem.quantity + qty : qty;

  if (!isValidQuantity(nextQuantity)) {
    throw new RangeError(`허용되지 않는 수량: ${nextQuantity}`);
  }

  if (existingItem) {
    return cart.map((item) =>
      item.productId === productId
        ? { ...item, quantity: nextQuantity }
        : item
    );
  }

  return [...cart, { productId, quantity: qty }];
}

export function removeItem(cart, productId) {
  return cart.filter((item) => item.productId !== productId);
}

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

export function setQuantity(cart, productId, qty) {
  if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
    throw new RangeError(`허용되지 않는 수량: ${qty}`);
  }

  return cart.map((item) =>
    item.id === productId || item.productId === productId
      ? { ...item, quantity: qty }
      : item
  );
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

export function toLines(cart, products) {
  return cart.map((item) => {
    const product = products.find(
      (candidate) => candidate.id === item.productId
    );

    if (!product) {
      throw new Error(`상품을 찾을 수 없습니다: ${item.productId}`);
    }

    return {
      productId: product.id,
      name: product.name,
      price: product.price,
      qty: item.quantity,
    };
  });
}

export function total(lines) {
  return lines.reduce((sum, line) => {
    if (!isValidQuantity(line.qty)) {
      throw new RangeError(`허용되지 않는 수량: ${line.qty}`);
    }

    return sum + line.price * line.qty;
  }, 0);
}

export function shippingFee(subtotal) {
  if (subtotal === 0 || subtotal >= FREE_SHIPPING_MIN) {
    return 0;
  }

  return SHIPPING_FEE;
}

export function summarize(cart, products) {
  const lines = toLines(cart, products);
  const subtotal = total(lines);
  const discount = 0;
  const shipping = shippingFee(subtotal);

  return {
    subtotal,
    discount,
    shipping,
    payable: subtotal - discount + shipping,
  };
}
