module.exports = function requestValidator(req, res, next) {
  const { username, age } = req.body;

  if (!username || typeof username !== "string") {
    return res.status(400).json({
      error: "Invalid or missing username",
    });
  }

  if (username.length > 50) {
    return res.status(400).json({
      error: "Username too long",
    });
  }

  if (age && typeof age !== "number") {
    return res.status(400).json({
      error: "Age must be a number",
    });
  }

  const dangerousPattern = /[$<>;]/;
  if (dangerousPattern.test(username)) {
    return res.status(400).json({
      error: "Invalid characters detected",
    });
  }

  next();
};
