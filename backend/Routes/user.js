const express = require("express");
const route = express.Router();
const db = require("../Database/Conn");
const jwt = require("jsonwebtoken");
const secretcode = "HARSHTARESTUDENT0987";
const bcrypt = require("bcryptjs");

function jwtverify(req, res, next) {
  let token = req.headers.authorization;

  if (token) {
    try {
      const decoded = jwt.verify(token, secretcode);
      next();
    } catch (err) {
      return res.status(403).json({ msg: "invalid token" });
    }
  } else {
    return res.status(404).json({ msg: "token not found" });
  }
}

route.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) {
      return res.status(500).json({ status: false, msg: "Hashing Error" });
    }

    db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashedPassword],
      (err, result) => {
        if (err) {
          return res.status(500).json({
            status: false,
            msg: "Registration Failed",
            error: err,
          });
        }
        if (result.affectedRows > 0) {
          return res.status(201).json({
            status: true,
            msg: "Registration Success",
          });
        }
      },
    );
  });
});

route.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT name, email FROM users WHERE email = ? AND password = ?",
    [email, password],
    (err, result) => {
      if (err) {
        return res.status(500).json({ err });
      }

      if (result.length > 0) {
        const user = result[0];

        const token = jwt.sign(
          { sname: user.name, semail: user.email },
          secretcode,
          { expiresIn: "1h" },
        );

        return res.status(200).json({
          status: true,
          msg: "Login Success",
          token: token,
          user: user,
          data: result,
        });
      }

      if (result.length === 0) {
        return res.status(403).json({
          status: false,
          msg: "Invalid Email And Password",
        });
      }
    },
  );
});

module.exports = route;
