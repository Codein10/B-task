import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import LoadingScreen from "./LoadingScreen"; // Adjust the path as needed

const API_URL = "http://10.238.186.81:5000/api/auth/login";

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    setIsLoading(true); // Start loading

    try {
      const response = await axios.post(API_URL, {
        email,
        password,
      });

      if (response.data?.data?.token) {
        const token = response.data.data.token;
        const user = response.data.data.user;

        // ✅ Save token & user in AsyncStorage
        await AsyncStorage.setItem("token", token);
        await AsyncStorage.setItem("user", JSON.stringify(user));

        // ✅ Navigate to your home screen (MainTabs)
        navigation.replace("MainTabs");
      } else {
        Alert.alert("Error", "Invalid response from server");
      }
    } catch (error) {
      console.log("Login error:", error.response?.data || error.message);
      Alert.alert(
        "Error",
        error.response?.data?.message || "Login failed. Try again."
      );
    } finally {
      setIsLoading(false); // Stop loading regardless of success or failure
    }
  };

  // Show loading screen when isLoading is true
  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.loginText}>LOGIN</Text>
      <Text style={styles.titleText}>Healthcare</Text>

      {/* Email */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Email Id</Text>
        <View style={styles.inputBox}>
          <MaterialIcons name="email" size={20} color="black" style={styles.icon} />
          <TextInput
            placeholder="Enter email"
            style={styles.textInput}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>
      </View>

      {/* Password */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Password</Text>
        <View style={styles.inputBox}>
          <MaterialIcons name="lock" size={20} color="black" style={styles.icon} />
          <TextInput
            placeholder="Enter password"
            style={styles.textInput}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>
      </View>

      {/* Forgot Password */}
      <TouchableOpacity
        style={{ alignSelf: "flex-end", marginRight: 20, marginTop: 5 }}
      >
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </TouchableOpacity>

      {/* Register Link */}
      <View style={styles.registerContainer}>
        <Text>Don't Have an Account : </Text>
        <TouchableOpacity onPress={() => navigation.navigate("RegisterScreen")}>
          <Text style={styles.registerText}>Click here to register</Text>
        </TouchableOpacity>
      </View>

      {/* Login Button */}
      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginButtonText}>LOGIN</Text>
      </TouchableOpacity>
    </View>
  );
};

// --- styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
  },
  loginText: {
    fontSize: 14,
    fontWeight: "400",
    textAlign: "center",
    marginBottom: 40,
  },
  titleText: {
    fontSize: 40,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 50,
    fontFamily: "System",
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    marginBottom: 5,
    marginLeft: 10,
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 50,
  },
  icon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 0,
  },
  forgotText: {
    color: "#003399",
    fontSize: 13,
  },
  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 30,
  },
  registerText: {
    color: "#003399",
    fontWeight: "600",
  },
  loginButton: {
    backgroundColor: "#5D96B0",
    borderRadius: 10,
    paddingVertical: 15,
    marginHorizontal: 10,
  },
  loginButtonText: {
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
    color: "white",
  },
});

export default LoginScreen;