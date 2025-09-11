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


const API_URL = "http://10.238.186.81:5000/api/auth/register";

const RegisterScreen = ({ navigation }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      const response = await axios.post(API_URL, {
        name,
        email,
        password,
      });


      if (response.data?.data?.token) {
        const token = response.data.data.token;
        const user = response.data.data.user;

        await AsyncStorage.setItem("token", token);
        await AsyncStorage.setItem("user", JSON.stringify(user));

        Alert.alert("Success", response.data.message);
        navigation.navigate("LoginScreen");
      } else {
        Alert.alert("Error", "No token received from server");
      }
    } catch (error) {
      console.log("Full error:", JSON.stringify(error, null, 2));
      console.log("Error response:", error.response?.data);
      Alert.alert(
        "Error",
        error.response?.data?.message || error.message || "Something went wrong"
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.loginText}>REGISTER</Text>
      <Text style={styles.titleText}>Healthcare</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Name</Text>
        <View style={styles.inputBox}>
          <MaterialIcons
            name="person"
            size={20}
            color="black"
            style={styles.icon}
          />
          <TextInput
            placeholder="Enter Name"
            style={styles.textInput}
            value={name}
            onChangeText={setName}
          />
        </View>
      </View>


      <View style={styles.inputContainer}>
        <Text style={styles.label}>Email Id</Text>
        <View style={styles.inputBox}>
          <MaterialIcons
            name="email"
            size={20}
            color="black"
            style={styles.icon}
          />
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

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Password</Text>
        <View style={styles.inputBox}>
          <MaterialIcons
            name="lock"
            size={20}
            color="black"
            style={styles.icon}
          />
          <TextInput
            placeholder="Enter password"
            style={styles.textInput}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>
      </View>


      <View style={styles.registerContainer}>
        <Text>Have an Account : </Text>
        <TouchableOpacity onPress={() => navigation.navigate("LoginScreen")}>
          <Text style={styles.registerText}>Click here to Login</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.loginButton} onPress={handleRegister}>
        <Text style={styles.loginButtonText}>Register</Text>
      </TouchableOpacity>
    </View>
  );
};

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

export default RegisterScreen;
