import { View, Text } from "react-native";
import React from "react";
import { Button } from "react-native-paper";

const Home = ({ navigation }) => {
  const handleClick = () => {
    navigation.navigate("Login");
  };

  return (
    <View>
      <Text>Home</Text>
      <Button
        mode="elevated"
        buttonColor="#797979"
        textColor="#ffffff"
        onPress={handleClick}
      >
        Navigate to Login
      </Button>
    </View>
  );
};

export default Home;
