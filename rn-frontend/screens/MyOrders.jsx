import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Card } from "react-native-paper";
import { allOrders } from "../services/bookServices";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrdersData = async () => {
      setLoading(true);
      try {
        const userData = await AsyncStorage.getItem("user");

        if (userData) {
          const user = JSON.parse(userData);
          const userId = user.user_id;

          const response = await allOrders(userId);
          if (response) {
            setOrders(response.data);
          }
        } else {
          console.log("No user data found in AsyncStorage.");
        }
      } catch (error) {
        console.error("Error fetching user orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrdersData();
  }, []);

  const renderOrderItem = ({ item }) => (
    <Card style={styles.card}>
      <Card.Content>
        <Text style={styles.orderText}>
          <Text style={styles.labelTitle}>Order ID:</Text> {item.purchase_id}
        </Text>
        <Text style={styles.orderText}>
          <Text style={styles.labelTitle}>Book Title:</Text> {item.book_title}
        </Text>
        <Text style={styles.orderText}>
          <Text style={styles.labelTitle}>Author:</Text> {item.book_author}
        </Text>
        <Text style={styles.orderText}>
          <Text style={styles.labelTitle}>Quantity:</Text> {item.quantity}
        </Text>
        <Text style={styles.orderText}>
          <Text style={styles.labelTitle}>Total Price:</Text> $
          {item.total_price}
        </Text>
        <Text style={styles.orderText}>
          <Text style={styles.labelTitle}>Date:</Text>{" "}
          {new Date(item.purchase_date).toLocaleDateString()}
        </Text>
      </Card.Content>
    </Card>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.purchase_id.toString()}
          renderItem={renderOrderItem}
          contentContainerStyle={styles.flatListContent}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  flatListContent: {
    width: "100%",
  },
  card: {
    backgroundColor: "#91c6ff",
    marginVertical: 10,
    padding: 15,
    width: "100%",
  },
  labelTitle: {
    color: "#555555",
  },
  orderText: {
    fontSize: 16,
    marginVertical: 4,
  },
});
