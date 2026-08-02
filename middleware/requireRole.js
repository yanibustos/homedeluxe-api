const supportedRoles = new Set(["user", "admin"]);

function requireRole(...allowedRoles) {
  return (req, res, next) => {
    const role = req.auth?.role;

    if (!supportedRoles.has(role) || !allowedRoles.includes(role)) {
      return res.status(403).json({ msg: "Forbidden" });
    }

    return next();
  };
}

module.exports = requireRole;
