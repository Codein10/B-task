import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        Alert.alert("Login Info", `Email: ${email}\nPassword: ${password}`);
        navigation.navigate("Posts");
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Login</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter Email"
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={styles.input}
                placeholder="Enter Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />
            <Button title="Login" onPress={handleLogin} />
            <View style={styles.buttonContainer} >
                <Button title=" Go to Counter Screen" onPress={() => navigation.navigate("Counter")} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 20 },
    input: { borderWidth: 1, padding: 10, marginVertical: 10, borderRadius: 5 },
    header: { fontSize: 24, marginBottom: 20, textAlign: "center", fontWeight: "bold" },
    buttonContainer: { marginTop: 10 }
});
