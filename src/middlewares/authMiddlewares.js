const verifyToken = (req, res, next) => {
  const userRole = req.headers["x-user-role"];
  const userId = req.headers["x-user-id"];
  if (!userRole || !userId) {
    return res.status(401).json({ message: "Bạn không có quyền truy cập" });
  }
  next();
};
module.exports = {
  verifyToken,
};
