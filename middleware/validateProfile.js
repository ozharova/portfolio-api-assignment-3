function validateProfile(req, res, next) {
  const { name, email, professional_title, bio } = req.body || {};

  if (!name || !email || !professional_title) {
    return res.status(400).json({
      error: "Required fields are missing"
    });
  }

  if (typeof name !== "string" ||
      typeof email !== "string" ||
      typeof professional_title !== "string" ||
      (bio != null && typeof bio !== "string")) {
    return res.status(400).json({
      error: "Invalid field type"
    });
  }

  if (!email.includes("@")) {
    return res.status(400).json({
      error: "Invalid email"
    });
  }

  next();
}

module.exports = validateProfile;