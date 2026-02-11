const authorize = (req, res, next) => {
  console.log("Authorizing user...");
  next();
};

module.exports = authorize;
