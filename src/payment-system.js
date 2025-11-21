/* eslint-disable max-classes-per-file */

class Payment {
  status = "pending";
  constructor(amount, recipient, status) {
    this.amount = amount;
    this.recipient = recipient;
    if (status) this.status = status;
  }

  process() {
    this.status = "completed";
    return `Payment of $${this.amount} to ${this.recipient} completed`;
  }

  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status}`;
  }
}

class CreditCardPayment extends Payment {
  status = "pending";
  constructor(amount, recipient, cardNumber) {
    super(amount, recipient);
    this.cardNumber = cardNumber;
    this.last4Digits = this.cardNumber.slice(
      this.cardNumber.length - 4,
      this.cardNumber.length
    );
  }

  process() {
    this.status = "completed";
    return `Payment of $${this.amount} to ${this.recipient} ${this.status} via Credit Card ****${this.last4Digits}`;
  }

  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status} (Card: ****${this.last4Digits})`;
  }
}

class PayPalPayment extends Payment {
  constructor(amount, recipient, email) {
    super(amount, recipient);
    this.email = email;
  }

  process() {
    this.status = "completed";
    return `Payment of $${this.amount} to ${this.recipient} ${this.status} via PayPal (${this.email})`;
  }

  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status} (PayPal: ${this.email})`;
  }
}

const processPayments = (payments) => {
  console.log(Payment.getDetails());
  console.log(Payment.process());
};

module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};
