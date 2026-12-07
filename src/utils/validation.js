const validator = require("validator");

const validateSignUpData = (req) => {
  const { name, email, password } = req.body;

  if (!name || name.trim().length < 3 || name.trim().length > 50) {
    throw new Error("Name must be between 3 and 50 characters");
  }
  if (!email || !validator.isEmail(email.trim())) {
    throw new Error("Email is not valid");
  }
  if (!password || !validator.isStrongPassword(password)) {
    throw new Error("Please enter a strong password");
  }
};

module.exports = {
  validateSignUpData,
};