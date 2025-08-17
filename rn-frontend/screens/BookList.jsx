// import { View, ScrollView, StyleSheet } from "react-native";
import { StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";
import { fetchAllBooks } from "../services/bookServices";
import { SafeAreaView } from "react-native-safe-area-context";
import BookComponent from "./Book";
import { Button, Searchbar } from "react-native-paper";
import { FlatList } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { showSuccessToast } from "../components/ShowToastMessages";

export default function BookList({ navigation }) {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("user");
      showSuccessToast("Logged Out...");
      navigation.reset({
        index: 0,
        routes: [{ name: "Login" }],
      });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  useEffect(() => {
    const fetchBooks = async () => {
      const response = await fetchAllBooks();
      setBooks(response.data);
    };

    fetchBooks();

    navigation.setOptions({
      headerRight: () => (
        <Button
          mode="text"
          onPress={() => navigation.navigate("MyOrders")}
          labelStyle={{
            color: "#f0f0f0",
            fontWeight: "bold",
            fontSize: 16,
          }}
          style={{ marginRight: 10 }}
        >
          My Orders
        </Button>
      ),
      headerLeft: () => (
        <Button
          mode="text"
          onPress={handleLogout}
          labelStyle={{
            color: "#f0f0f0",
            fontWeight: "bold",
            fontSize: 16,
          }}
          style={{ marginLeft: 10 }}
        >
          Logout
        </Button>
      ),
    });
  }, [navigation]);

  // Filter books based on search query
  const filteredBooks = Array.isArray(books)
    ? books.filter((book) =>
        book.title.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  const handleClick = (bookId) => {
    if (bookId) {
      navigation.navigate("BookDetails", { bookId });
    } else {
      console.error("bookId is undefined");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Searchbar
        style={styles.searchBar}
        placeholder="Search by Title"
        onChangeText={setSearch}
        value={search}
      />
      {/* <ScrollView contentContainerStyle={styles.scrollView}>
        {filteredBooks.map((book) => (
          <BookComponent
            key={book.book_id}
            bookData={book}
            onPress={() => {
              handleClick(book.book_id);
            }}
          />
        ))}
      </ScrollView> */}
      <FlatList
        data={filteredBooks}
        renderItem={({ item }) => (
          <BookComponent
            key={item.book_id}
            bookData={item}
            onPress={() => handleClick(item.book_id)}
          />
        )}
        keyExtractor={(item) => item.book_id.toString()}
        contentContainerStyle={styles.scrollView}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollView: {
    paddingHorizontal: 10,
    paddingTop: 4,
  },

  searchBar: {
    marginBottom: 8,
    backgroundColor: "#ffffff",
    width: "94%",
    alignSelf: "center",
    borderRadius: 8,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,

    elevation: 5,
  },
});
