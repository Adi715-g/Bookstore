import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { DefaultTheme } from "react-native-paper";
import Toast from "react-native-toast-message";

import Home from "./screens/Home";
import Login from "./screens/Login";
import BookList from "./screens/BookList";
import Register from "./screens/Register";
import BookDetails from "./screens/BookDetails";
import MyOrders from "./screens/MyOrders";

const Stack = createStackNavigator();

export default function App() {
  return (
    <>
      <NavigationContainer theme={MyTheme}>
        <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{
            headerStyle: {
              backgroundColor: "#007BFF",
            },
            headerTintColor: "#fff",
            headerTitleStyle: {
              fontWeight: "bold",
            },
          }}
        >
          <Stack.Screen
            name="Home"
            component={Home}
            options={{ title: "Book Shop" }}
          />
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Register" component={Register} />
          <Stack.Screen name="BookList" component={BookList} />
          <Stack.Screen name="BookDetails" component={BookDetails} />
          <Stack.Screen name="MyOrders" component={MyOrders} />
        </Stack.Navigator>
      </NavigationContainer>
      <Toast />
    </>
  );
}

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: "#007BFF",
    accent: "#0d6efd",
    background: "#f0f8ff",
    surface: "#ffffff",
    text: "#333333",
    placeholder: "#A9A9A9",
    error: "#dc3545",
    notification: "#ff6347",
  },
};
