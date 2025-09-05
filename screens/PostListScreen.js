import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";

export default function PostListScreen({ navigation }) {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((res) => res.json())
            .then((data) => setPosts(data))
            .catch((err) => console.error(err));
    }, []);

    return (

        <View style={styles.flexContainer}>
            <View style={styles.headerContainer}>
                <Text style={styles.headerText}>View with title text</Text>
            </View>

            <FlatList
                data={posts}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.card}
                        onPress={() => navigation.navigate("Details", { post: item })}
                    >
                        <Text style={styles.title}>{item.title}</Text>
                        <Text numberOfLines={2}>{item.body}</Text>
                    </TouchableOpacity>
                )}
            />
            <View style={styles.footerContainer}>
                <Text style={styles.footerText}>End of List</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    flexContainer: { flex: 1 },
    headerContainer: { padding: 15, backgroundColor: "#007bff" },
    headerText: { fontSize: 20, fontWeight: "bold", color: "white", textAlign: "center" },
    card: {
        backgroundColor: "#f9f9f9",
        padding: 15,
        margin: 8,
        borderRadius: 8,
        elevation: 2,
    },
    title: { fontSize: 18, fontWeight: "600", marginBottom: 5 },
    footerContainer: { padding: 15, backgroundColor: "#eee", alignItems: "center" },
    footerText: { fontSize: 16, color: "gray" },
});
