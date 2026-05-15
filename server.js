const express = require("express");
const bcrypt = require("bcrypt");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(__dirname));

// Главная страница
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Страница регистрации
app.get("/register", (req, res) => {
    res.sendFile(path.join(__dirname, "register.html"));
});

// Обработчик регистрации (POST)
app.post("/register", async (req, res) => {
    console.log("Получены данные:", req.body);
    
    const name = req.body.firstname?.trim();
    const email = req.body.email?.trim();
    const password = req.body.password?.trim();
    const confirmPassword = req.body.confirm_password?.trim();

    if (!name) {
        return res.send("<h3>Ошибка: Введите имя</h3><a href='/register'>Назад</a>");
    }

    if (name.length < 2) {
        return res.send("<h3>Ошибка: Имя слишком короткое</h3><a href='/register'>Назад</a>");
    }

    if (!email || !password || !confirmPassword) {
        return res.send("<h3>Ошибка: Заполните все поля</h3><a href='/register'>Назад</a>");
    }

    if (password !== confirmPassword) {
        return res.send("<h3>Ошибка: Пароли не совпадают</h3><a href='/register'>Назад</a>");
    }

    try {
        const hash = await bcrypt.hash(password, 10);
        console.log("=== Новая регистрация ===");
        console.log("Имя:", name);
        console.log("Email:", email);
        console.log("Хеш пароля:", hash);
        console.log("=========================");
        
        res.sendFile(path.join(__dirname, "about.html"));
    } catch (error) {
        console.log(error);
        res.status(500).send("<h3>Ошибка сервера</h3><a href='/register'>Назад</a>");
    }
});

// Обработчик логина (POST)
app.post("/login", (req, res) => {
    console.log("Login attempt:", req.body);
    // Здесь можно добавить проверку логина
    res.sendFile(path.join(__dirname, "about.html"));
});

app.listen(3000, () => {
    console.log("Сервер запущен на http://localhost:3000");
});