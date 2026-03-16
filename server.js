const express = require('express');
const helmet = require('helmet');
const limits = require("express-rate-limit");
const hbs = require('hbs');
const path = require("path"); 
const indexRouter = require("./routes/indexRouter");
const authRouter = require("./routes/authRouter");
require('dotenv').config();
const cookieParser = require('cookie-parser');

const PORT = process.env.PORT || 3000;
const app = express();
const limiter = limits({windowMs: 15*60*1000, max: 100});


app.use(express.urlencoded({extended: false}));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use(cookieParser());

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "hbs");
hbs.registerPartials(path.join(__dirname + "/views/partials"));
app.use(limiter);
app.use(helmet());

app.use("/", indexRouter);
app.use("/auth", authRouter);





app.listen(PORT, () => {
    console.log(`Ваш сервер запушен на порту ${PORT}`);
    console.log(`http://localhost:${PORT}`);
});
