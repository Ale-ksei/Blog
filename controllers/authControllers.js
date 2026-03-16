const bd = require("../dataService/bd");
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");

exports.registrget = async (req, res) => {
    res.render('auth/registr', {
        title: "Регистрация",
        error: "Обязательны все поля",
        layout: "layouts/auth",
    });
}

exports.registrpost = async (req, res) => {
    const saltRound = 10;
    console.log(saltRound);
    const body = req.body;
    if (!body) return res.status(404).render("error");

    try {
        const nickname = body.nickname;
        const password = body.password;
        const email = body.email;

        if (!nickname || !password || !email) {
            return res.render("auth/registr", {
                title: "Регистрация",
                error: "Обязательны все поля",
                layout: "layouts/auth",
            });
        }

        const users = await bd.query("SELECT * FROM users WHERE user_name = $1", [nickname]);
        const emails = await bd.query("SELECT * FROM users WHERE email_user = $1", [email]);
        if (users.rows && users.rows.length > 0) {
            return res.render("auth/registr", {
                title: "Регистрация",
                name: "Такой пользователь уже существует",
                layout: "layouts/auth"
            });
        }

        if (password.length < 6 || password.length > 15) {
            return res.render("auth/registr", {
                title: "Регистрация",
                span: "Ваш пароль должен быть больше 6 и меньше 15",
                layout: "layouts/auth"
            });
        }

        if (emails.row && emails.row.length > 0) {
            return res.render("auth/registr", {
                title: "Регистрация",
                email: "Такой email существует <a href='/login'>Войти</a>",
                layout: "layouts/auth"
            })
        }

        const hashedpassword = await bcrypt.hash(password, saltRound);

        await bd.query("INSERT INTO users (user_name, password_user, email_user) VALUES ($1, $2, $3) RETURNING *", [nickname, hashedpassword, email]);
        return res.redirect("login");
    }
    catch (err) {
        console.log(err);
        return res.render("error");
    }
    
};

exports.getlogin = async (req, res) => {
    res.render("auth/login", {
        title: "Вход",
        layout: "layouts/auth"
    });
};

exports.getFirstAuth = async (req, res) => {
    res.render("auth/firstauth", {
        title: "Авторизация",
        layout: "layouts/auth"
    });
};

exports.postlogin = async (req, res) => {
    const body = req.body;

    if (!body) {
        console.log("У пользователя нет данных(body)");
        return res.render("error");
    }

    const {password, email, nickname} = body;

    try {
        if (!email || !password || !nickname) {
            return res.render("auth/login", {
                title: "Вход",
                error: "Все поля обязательны",
                layout: "layouts/auth"
            });

        }

        const passwordBD = await bd.query("SELECT * FROM users WHERE password_user = $1", [password]);
        const emailBD = await bd.query("SELECT * FROM users WHERE email_user = $1", [email]);
        const nicknameBD = await bd.query("SELECT * FROM users WHERE user_name = $1", [nickname]);

        if (password < 6 || password > 15) {
            return res.render("auth/login", {
                title: "Вход",
                password: "Пароль должен быть >6 и <15",
                layout: "layouts/auth"
            });
        }

        if (emailBD.row && emailBD.row.length === 0) {
            return res.render("auth/login", {
                title: "Вход",
                span: "Такого пользователя не сушествует<br> <a href='/auth/registr'>Зарегистрироваться</a>",
                layout: "layouts/auth"
            });
        }

        if (nicknameBD.row && nicknameBD.row.length === 0) {
            return res.render("auth/login", {
                title: "Вход",
                name: "Неверное имя",
                layout: "layouts/auth"
            });
        }

        if (passwordBD.row && passwordBD.row.length === 0) {
            return res.render("auth/login", {
                title: "Вход",
                password: "Неверный пароль",
                layout: "layouts/auth"
            });
        }

        const id = await bd.query("SELECT id FROM users WHERE user_name = $1", [nickname]);

        const token = jwt.sign(
            {
                iserID: id,
                username: nickname
            },
            process.env.JWT_SECRET,
            {expiresIn: "1d"}
        );

        res.cookies("token", token, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000,
            sameSite: "Strict"
        });

        res.redirect("/");

    }
    catch (err) {
        console.log("Ошибка при входе", err);
        return res.render("/login", {
            title: 'Вход',
            error: 'Ошибка при входе',
            layout: 'layouts/auth'
        });
    }
};