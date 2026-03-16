const jwt = require("jsonwebtoken");

exports.authMiddleware = async (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.render("auth/login", {
            title: "Вход",
            layout: "layouts/auth",
        });
    }

    try {
        const decoded = await jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();
    }
    catch (err) {
        console.log("Ошибка в мидлваре с токеном");
        res.render("error");
    }
}