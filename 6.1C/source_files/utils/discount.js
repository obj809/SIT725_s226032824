const applyDiscount = (price, percent) => {
  const p = Number(price);
  if (typeof price === 'boolean' || price === '' || !Number.isFinite(p) || p < 0) {
    throw new Error('Invalid price');
  }
  if (typeof percent !== 'number' || !Number.isFinite(percent) || percent < 0 || percent > 100) {
    throw new Error('Invalid percent');
  }
  return Math.round(p * (100 - percent)) / 100;
};

module.exports = { applyDiscount };
