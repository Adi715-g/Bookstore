const express = require("express");
const router = express.Router();
const pool = require("../db");
const utils = require("../utils");
//const { USER_TABLE, SECRET_KEY } = require("../config");
const crypto = require("crypto-js");
const jwt = require("jsonwebtoken");

router.post("/register", (request, response) => {
  const { firstName, lastName, email, password } = request.body;

  const encryptedPassword = String(crypto.SHA256(password));

  const statement = `INSERT INTO users
  (first_name, last_name, email, password) VALUES(?,?,?,?)`;

  pool.execute(
    statement,
    [firstName, lastName, email, encryptedPassword],
    (err, result) => {
      if (err) return response.send(utils.createError(err.message));
      else
        response.send(utils.createSuccess("User registered successfully..."));
    }
  );
});

router.post("/login", (request, response) => {
  const { email, password } = request.body;

  const encryptedPassword = String(crypto.SHA256(password));

  const statement = `SELECT 
      user_id, first_name, last_name, email, created_at 
      FROM users
      WHERE email =? AND password =?`;

  pool.execute(statement, [email, encryptedPassword], (err, users) => {
    if (err) return response.send(utils.createError(err));
    else {
      if (users.length == 0)
        return response.send(utils.createError("No user found"));
      else {
        const { user_id, first_name, last_name, email, role } = users[0];

        const token = jwt.sign(
          {
            userId: user_id,
            firstName: first_name,
            lastName: last_name,
            email,
            role,
          },
          SECRET_KEY
        );

        return response.send(
          utils.createSuccess({
            token,
            user_id,
            first_name,
            last_name,
            email,
            role,
          })
        );
      }
    }
  });
});

// router.get("/profile", (request, response) => {
//   const statement = `
//     SELECT first_name, last_name, email
//     FROM ${USER_TABLE}
//     WHERE user_id = ?
//   `;
//   pool.query(statement, [request.user["userId"]], (error, users) => {
//     if (error) {
//       response.send(utils.createError(error));
//     } else {
//       if (users.length == 0) {
//         response.send(utils.createError("user does not exist"));
//       } else {
//         response.send(utils.createSuccess(users[0]));
//       }
//     }
//   });
// });

// router.put("/update-password", (request, response) => {
//   const { password } = request.body;
//   console.log("password updated", password);

//   // encrypt the password
//   const encryptedPassword = String(crypto.SHA256(password));

//   const statement = `
//     UPDATE ${USER_TABLE}
//     SET password = ?
//     WHERE user_id = ?
//   `;
//   pool.execute(
//     statement,
//     [encryptedPassword, request.user["userId"]],
//     (error, result) => {
//       console.log("error: " + error);

//       response.send(
//         utils.createResult(error, "password updated successfully...")
//       );
//     }
//   );
// });

module.exports = router;
