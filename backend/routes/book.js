const express = require("express");
const router = express.Router();
const pool = require("../db");
const utils = require("../utils");
//const { BOOK_TABLE } = require("../config");

router.get("/title", (request, response) => {
  const { title } = request.query;

  const statement = `SELECT * FROM books WHERE title LIKE ?`;

  pool.execute(statement, [`%${title}%`], (err, result) => {
    if (err) {
      return response.send(utils.createError(err.message));
    } else {
      if (result.length === 0) {
        return response
          .status(404)
          .send(utils.createError("No books found with this title"));
      } else {
        return response.send(utils.createSuccess(result));
      }
    }
  });
});

// // fetch books by author
// router.get("/author/:author", (request, response) => {
//   const { author } = request.params;

//   console.log("author", author);

//   const statement = `SELECT * FROM ${BOOK_TABLE} WHERE author =?`;
//   pool.execute(statement, [author], (err, result) => {
//     if (err) {
//       response.send(utils.createError(err.message));
//     } else {
//       if (result.length === 0) {
//         response
//           .status(404)
//           .send(utils.createError("No books found for this author"));
//       } else {
//         response.send(utils.createSuccess(result));
//       }
//     }
//   });
// });

// fetch all books
router.get("/all", (request, response) => {
  const statement = `SELECT * FROM ${BOOK_TABLE}`;

  pool.execute(statement, (err, result) => {
    if (err) {
      return response.send(utils.createError(err.message));
    } else {
      return response.send(utils.createSuccess(result));
    }
  });
});

// add book
router.post("/add", (request, response) => {
  const { title, author, price, stock_quantity } = request.body;

  const statement = `
    INSERT INTO ${BOOK_TABLE} (title, author, price, stock_quantity)
    VALUES (?,?,?, ?)
  `;

  pool.execute(
    statement,
    [title, author, price, stock_quantity],
    (err, result) => {
      if (err) {
        return response.send(utils.createError(err.message));
      } else {
        return response.send(utils.createSuccess("Book added successfully..."));
      }
    }
  );
});

// update book
router.put("/update/:id", (request, response) => {
  const { id } = request.params;
  const { title, author, price, stock_quantity } = request.body;

  const statement = `
    UPDATE ${BOOK_TABLE}
    SET title =?, author =?, price =?, stock_quantity =?
    WHERE book_id =?
  `;

  pool.execute(
    statement,
    [title, author, price, stock_quantity, id],
    (err, result) => {
      if (err) {
        return response.send(utils.createError(err.message));
      } else {
        return response.send(
          utils.createSuccess("Book updated successfully...")
        );
      }
    }
  );
});

// delete book
router.delete("/delete/:id", (request, response) => {
  const { id } = request.params;

  const statement = `DELETE FROM ${BOOK_TABLE} WHERE book_id =?`;

  pool.execute(statement, [id], (err, result) => {
    if (err) {
      return response.send(utils.createError(err.message));
    } else {
      return response.send(utils.createSuccess("Book deleted successfully..."));
    }
  });
});

// fetch book by id
router.get("/:id", (request, response) => {
  const { id } = request.params;

  const statement = `SELECT * FROM ${BOOK_TABLE} WHERE book_id =?`;

  pool.execute(statement, [id], (err, result) => {
    if (err) {
      return response.send(utils.createError(err.message));
    } else {
      if (result.length === 0) {
        return response.send(utils.createSuccess("No Books Found"));
      }

      return response.send(utils.createSuccess(result[0]));
    }
  });
});

module.exports = router;
