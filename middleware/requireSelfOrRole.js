function requireSelfOrRole(paramName, ...allowedRoles) {
  return (req, res, next) => {
    const { sub, role } = req.auth ?? {};
    const requestedId = req.params[paramName];

    if (allowedRoles.includes(role) || (role === "user" && String(sub) === String(requestedId))) {
      return next();
    }

    return res.status(403).json({ msg: "Forbidden" });
  };
}

module.exports = requireSelfOrRole;
