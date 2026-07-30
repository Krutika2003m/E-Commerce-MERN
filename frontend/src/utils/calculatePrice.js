// Calculate the discounted (final) price for a product
export const getDiscountedPrice = (price, discount = 0) => {
  const discountAmount = (price * discount) / 100;
  return price - discountAmount;
};

// Calculate totals for a list of cart items: [{ product: {price, discount}, quantity }]
export const calculateCartTotals = (items = []) => {
  let subtotal = 0;
  let totalDiscount = 0;
  let totalQuantity = 0;

  items.forEach((item) => {
    const price = item.product?.price || 0;
    const discount = item.product?.discount || 0;
    const qty = item.quantity || 0;

    subtotal += price * qty;
    totalDiscount += (price * discount * qty) / 100;
    totalQuantity += qty;
  });

  const finalAmount = subtotal - totalDiscount;
  const shippingCharge = finalAmount >= 1000 || finalAmount === 0 ? 0 : 100;

  return {
    totalProducts: items.length,
    totalQuantity,
    subtotal,
    totalDiscount,
    shippingCharge,
    finalAmount: finalAmount + shippingCharge,
  };
};
