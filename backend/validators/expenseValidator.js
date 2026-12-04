const { body } = require("express-validator");

const expenseValidation = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Expense title is required"),

  body("amount")
    .isFloat({ gt: 0 })
    .withMessage("Amount must be greater than zero"),

  body("category")
    .notEmpty()
    .withMessage("Category is required"),

  body("paymentMethod")
    .notEmpty()
    .withMessage("Payment method is required"),
];

module.exports = { expenseValidation };