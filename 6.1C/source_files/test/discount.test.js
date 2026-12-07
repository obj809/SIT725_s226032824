const expect = require('chai').expect;
const { applyDiscount } = require('../utils/discount');

describe('applyDiscount()', function () {
  it('applies a percentage discount to a valid price', function () {
    expect(applyDiscount('29.99', 10)).to.equal(26.99);
  });

  it('handles 0% and 100% discounts', function () {
    expect(applyDiscount(22, 0)).to.equal(22);
    expect(applyDiscount(22, 100)).to.equal(0);
  });

  it('throws for a percent outside 0 to 100', function () {
    expect(() => applyDiscount(22, 150)).to.throw('Invalid percent');
    expect(() => applyDiscount(22, -5)).to.throw('Invalid percent');
  });

  it('throws for a non-numeric price', function () {
    expect(() => applyDiscount('abc', 10)).to.throw('Invalid price');
  });
});
