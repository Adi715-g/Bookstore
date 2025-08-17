import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  View,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
} from "react-native";
import { Button, TextInput, Title } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { register } from "../services/userServices";
import {
  showErrorToast,
  showSuccessToast,
} from "../components/ShowToastMessages";

const Register = ({ navigation }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      const response = await register(firstName, lastName, email, password);
      //   console.log(`response: ${response}`);

      if (response.status === "error") {
        // alert("Registration failed: " + response.error);
        showErrorToast("Registration Failed.", response.error);
      } else {
        console.log("Registration successful!");
        showSuccessToast("Registration Successful!", "You can now log in.");

        navigation.navigate("Login");
      }
    } catch (error) {
      console.error("Error during registration:", error);
      //   alert("An error occurred. Please try again.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.avoidingView}
      >
        <View style={styles.formContainer}>
          <Title style={styles.title}>Register</Title>

          <TextInput
            label="First Name"
            value={firstName}
            onChangeText={setFirstName}
            style={styles.input}
            autoCapitalize="words"
          />

          <TextInput
            label="Last Name"
            value={lastName}
            onChangeText={setLastName}
            style={styles.input}
            autoCapitalize="words"
          />

          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <TextInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true}
            style={styles.input}
            autoCapitalize="none"
          />

          <Button
            mode="elevated"
            buttonColor="#007BFF"
            textColor="#ffffff"
            onPress={handleRegister}
            style={styles.button}
          >
            Register
          </Button>

          <View style={styles.loginContainer}>
            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
              <Text style={styles.loginLink}>
                Already have an account? Login Now
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  avoidingView: {
    flex: 1,
  },
  formContainer: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    textAlign: "center",
    marginBottom: 20,
    fontSize: 24,
    fontWeight: "bold",
  },
  input: {
    color: "#000000",
    backgroundColor: "#ffffff",
    marginBottom: 10,
    width: "80%",
    alignSelf: "center",
  },
  button: {
    marginTop: 10,
    width: 200,
    alignSelf: "center",
  },
  loginContainer: {
    alignItems: "center",
    marginTop: 20,
  },
  loginLink: {
    color: "#007BFF",
    fontSize: 16,
  },
});

export default Register;
