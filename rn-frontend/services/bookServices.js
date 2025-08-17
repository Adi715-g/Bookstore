import axios from "axios";
import { URL } from "./config";

export const fetchAllBooks = async () => {
  const books = await axios.get(URL + "/book/all");
  return books.data;
};

// export const fetchBookByTitle = async (title) => {
//   const books = await axios.get(config.URL + "/book", {
//     params: {
//       title,
//     },
//   });
//   debugger;
// };

export const fetchBookById = async (bookId) => {
  const book = await axios.get(URL + "/book/" + bookId);
  return book.data;
};

export const orderBooks = async (bookId, userId, quantity) => {
  const order = await axios.post(URL + "/purchase/order", {
    bookId,
    userId,
    quantity,
  });

  return order.data;
};

export const allOrders = async (userId) => {
  try {
    const orders = await axios.get(URL + "/purchase/orders/" + userId);
    if (orders.length == 0) return [];
    return orders.data;
  } catch (error) {
    console.log("error: ", error);
  }
};
