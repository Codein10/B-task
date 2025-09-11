import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const DocumentsScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Documents</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.subtitle}>Your Medical Documents</Text>
        <View style={styles.card}>
          <Text style={styles.cardText}>No documents uploaded</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  content: {
    paddingHorizontal: 20,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  cardText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});

export default DocumentsScreen;
