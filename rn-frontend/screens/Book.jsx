import React from "react";
import { Avatar, Button, Card, Text } from "react-native-paper";
import { StyleSheet, View } from "react-native";

export default function BookComponent({ bookData, onPress }) {
  if (!bookData) {
    return null;
  }
  return (
    <View style={styles.container}>
      <Card style={styles.card} onPress={onPress}>
        <Card.Content>
          <Text variant="titleLarge" style={{ color: "#333333" }}>
            Title: <Text style={{ fontWeight: "bold" }}>{bookData.title}</Text>
          </Text>
          <Text variant="bodyMedium" style={{ color: "#333333" }}>
            Author:{" "}
            <Text style={{ fontWeight: "bold" }}>{bookData.author}</Text>
          </Text>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#91c6ff",
    marginVertical: 8,
    padding: 15,
    width: "94%",
    alignSelf: "center",
  },
});
