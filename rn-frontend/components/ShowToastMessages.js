import Toast from "react-native-toast-message";

// Success Toast
export const showSuccessToast = (text1, text2) => {
  Toast.show({
    type: "success",
    position: "bottom",
    text1,
    text2,
    visibilityTime: 3000,
    autoHide: true,
    topOffset: 50,
    bottomOffset: 100,
    style: {
      backgroundColor: "#28a745", // Green background for success
      borderRadius: 10,
    },
    textStyle: {
      color: "#ffffff", // White text color
    },
  });
};

// Error Toast
export const showErrorToast = (text1, text2) => {
  Toast.show({
    type: "error",
    position: "bottom",
    text1,
    text2,
    visibilityTime: 3000,
    autoHide: true,
    topOffset: 50,
    bottomOffset: 100,
    style: {
      backgroundColor: "#dc3545", // Red background for error
      borderRadius: 10,
    },
    textStyle: {
      color: "#ffffff", // White text color
    },
  });
};

// Info Toast (with custom styles)
export const showInfoToast = (text1, text2) => {
  Toast.show({
    type: "info",
    position: "top",
    text1,
    text2,
    visibilityTime: 3000,
    autoHide: true,
    topOffset: 50,
    bottomOffset: 100,
    style: {
      backgroundColor: "#17a2b8", // Info blue background
      borderRadius: 10,
    },
    textStyle: {
      color: "#ffffff", // White text color
    },
  });
};
