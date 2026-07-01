const expect = require('chai').expect;
const Mortgage = require('../../src/js/lib/mortgage');

describe('Mortgage Calculator', () => {
  let mortgage = null;

  beforeEach(() => {

    mortgage = new Mortgage(300000, 3.75, 30, 12);
  });

  it('should create a Mortgage instance successfully', () => {
    expect(mortgage).to.be.an.instanceof(Mortgage);
  });

  it('should have a monthlyPayment function', () => {
    expect(mortgage.monthlyPayment).to.exist;
  });

  it('should return a value when monthlyPayment is called with valid inputs', () => {
    const payment = mortgage.monthlyPayment();
    expect(payment).to.not.be.null;
    expect(payment).to.not.be.undefined;
  });

  it('should calculate the correct monthly payment for known values', () => {

    expect(mortgage.monthlyPayment()).to.equal('1389.35');
  });
});