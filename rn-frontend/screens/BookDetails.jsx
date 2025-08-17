import { useRoute } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { Button, Card, IconButton, Text } from "react-native-paper";
import { SafeAreaView, StyleSheet, ActivityIndicator } from "react-native";
import { fetchBookById, orderBooks } from "../services/bookServices";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  showErrorToast,
  showSuccessToast,
} from "../components/ShowToastMessages";

export default function BookDetails() {
  const route = useRoute();
  const { bookId } = route.params;

  const [bookDetail, setBookDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchBook = async () => {
      setLoading(true);
      try {
        const response = await fetchBookById(bookId);
        if (response.status === "success") {
          setBookDetail(response.data);
        }
      } catch (error) {
        console.error("Error fetching book details:", error);
      } finally {
        setLoading(false);
      }
    };

    const fetchUser = async () => {
      try {
        const userData = await AsyncStorage.getItem("user");
        if (userData) {
          const u = JSON.parse(userData);
          setUserId(u.user_id);
        } else {
          console.log("No user data found");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };
    fetchBook();
    fetchUser();
  }, [bookId]);

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ActivityIndicator size="large" color="#0000ff" />
      </SafeAreaView>
    );
  }

  if (!bookDetail) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Text>No details available for this book.</Text>
      </SafeAreaView>
    );
  }

  // order book
  const handleOrder = async (bookId) => {
    try {
      const orderDetail = await orderBooks(bookId, userId, quantity);
      if (orderDetail.status === "success") {
        // alert(orderDetail.data);
        showSuccessToast("Book Purchased Successfully...", orderDetail.data);
      } else {
        // alert("Error ordering book: " + orderDetail.data);
        showErrorToast("Error ordering book.", orderDetail.data);
      }
    } catch (error) {
      console.log("error " + error);
    }
  };

  const incrementQuantity = () => {
    setQuantity((prevQuantity) => prevQuantity + 1);
  };

  const decrementQuantity = () => {
    setQuantity((prevQuantity) => (prevQuantity > 1 ? prevQuantity - 1 : 1));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleLarge">
            <Text style={styles.labelTitle}>Title:</Text> {bookDetail.title}
          </Text>
          <Text variant="titleMedium">
            <Text style={styles.labelTitle}>Author:</Text> {bookDetail.author}
          </Text>
          <Text variant="titleMedium">
            <Text style={styles.labelTitle}>Price:</Text> ${bookDetail.price}
          </Text>
          <Text variant="titleMedium">
            <Text style={styles.labelTitle}>In Stock:</Text>{" "}
            {bookDetail.stock_quantity}
          </Text>

          <Text variant="titleMedium" style={styles.labelText}>
            <Text style={styles.labelTitle}>Quantity:</Text>
          </Text>
          <SafeAreaView style={styles.quantityContainer}>
            <IconButton
              icon="minus"
              onPress={decrementQuantity}
              size={20}
              disabled={quantity <= 1}
            />
            <Text variant="bodyLarge" style={styles.quantityText}>
              {quantity}
            </Text>
            <IconButton
              icon="plus"
              onPress={incrementQuantity}
              size={20}
              disabled={quantity >= bookDetail.stock_quantity}
            />
          </SafeAreaView>
        </Card.Content>

        <Card.Actions style={styles.actionContainer}>
          <Button
            mode="eleveted"
            buttonColor="#007BFF"
            textColor="#ffffff"
            onPress={() => handleOrder(bookDetail.book_id)}
          >
            Order
          </Button>
        </Card.Actions>
      </Card>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    marginTop: 30,
    backgroundColor: "#f0f8ff",
  },
  card: {
    backgroundColor: "#e6f2ff",
    marginVertical: 8,
    padding: 15,
    width: "90%",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 5,
  },
  labelTitle: {
    color: "#555555",
  },
  labelText: {
    marginTop: 10,
    fontWeight: "bold",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 10,
  },
  quantityText: {
    fontSize: 20,
    marginHorizontal: 10,
  },
  actionContainer: {
    justifyContent: "flex-end",
    marginTop: 10,
  },
});
