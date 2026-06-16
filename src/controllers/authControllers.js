const userModel = require("../models/userModels");

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Vui lòng nhập đầy đủ tài khoản và mật khẩu!" });
    }

    const user = await userModel.findByUsername(username);

    if (!user) {
      return res
        .status(401)
        .json({ message: "Tài khoản không tồn tại trên hệ thống!" });
    }

    if (password !== user.password) {
      return res.status(401).json({ message: "Mật khẩu không chính xác!" });
    }

    return res.status(200).json({
      status: "success",
      message: "Đăng nhập thành công!",
      data: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Lỗi server: " + error.message });
  }
};

module.exports = {
  login,
};
