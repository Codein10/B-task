import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Alert,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import FeatherIcon from 'react-native-vector-icons/Feather';
import * as ImagePicker from 'expo-image-picker';
import axios from 'axios';
import LoadingScreen from './LoadingScreen'; // Adjust the path as needed

const { width } = Dimensions.get('window');

const PharmacyCard = ({ image, name, distance, rating, reviews }) => (
  <View style={styles.pharmacyCard}>
    <Image source={image} style={styles.pharmacyImage} resizeMode="cover" />
    <View style={styles.pharmacyInfo}>
      <Text style={styles.pharmacyName}>{name}</Text>
      <Text style={styles.pharmacyDistance}>{distance}km Away</Text>
      <View style={styles.ratingContainer}>
        <Icon name="star" size={14} color="#FFC107" />
        <Text style={styles.ratingText}>
          {rating} ({reviews} review)
        </Text>
      </View>
    </View>
  </View>
);

const PrescriptionScreen = ({ navigation }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [linkInput, setLinkInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false); // For file upload loading

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled) {
        setSelectedImage(result.assets[0].uri);
        uploadImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error("Image Picker Error:", error);
      Alert.alert("Error", "Failed to pick image");
    }
  };

  const uploadImage = async (uri) => {
    setUploadLoading(true); // Start loading for file upload
    try {
      const formData = new FormData();
      formData.append("image", {
        uri,
        type: "image/jpeg",
        name: "prescription.jpg",
      });

      const response = await axios.post(
        "http://10.238.186.81:5000/api/upload/upload",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (response.data.success) {
        Alert.alert("Success", "Image uploaded successfully!");
        console.log("Uploaded Image URL:", response.data.url);
      } else {
        Alert.alert("Error", "Upload failed");
      }
    } catch (error) {
      console.error("Upload Error:", error);
      Alert.alert("Error", "Something went wrong while uploading");
    } finally {
      setUploadLoading(false); // Stop loading regardless of success or failure
    }
  };

  const uploadLink = async (imageUrl) => {
    setLoading(true);
    try {
      const response = await axios.post(
        "http://10.238.186.81:5000/api/images/upload-link",
        {
          imageUrl: imageUrl
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.success) {
        Alert.alert("Success", "Link uploaded successfully!");
        console.log("Uploaded Image URL:", response.data.url);
        return response.data.url;
      } else {
        Alert.alert("Error", "Link upload failed");
        return null;
      }
    } catch (error) {
      console.error("Upload Link Error:", error);
      Alert.alert("Error", "Something went wrong while uploading the link");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleLinkSubmit = async () => {
    if (linkInput.trim() === '') {
      Alert.alert("Error", "Please enter a valid link");
      return;
    }

    // Validate URL format
    const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
    if (!urlPattern.test(linkInput)) {
      Alert.alert("Error", "Please enter a valid URL");
      return;
    }

    // Upload the link
    const uploadedUrl = await uploadLink(linkInput);
    
    if (uploadedUrl) {
      // If upload was successful, set the selected image to the returned URL
      setSelectedImage(uploadedUrl);
    }
    
    // Reset and close modal
    setLinkInput('');
    setModalVisible(false);
  };

  // Show loading screen when uploadLoading is true
  if (uploadLoading) {
    return <LoadingScreen />;
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 20 }}>
        {/* Header Section */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={28} color="#000" />
          </TouchableOpacity>
          <View style={styles.locationContainer}>
            <Icon name="place" size={20} color="#00bcd4" />
            <Text style={styles.locationText}>Mohali</Text>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>Pharmacy Nearby</Text>

        {/* Pharmacy Cards */}
        <View style={styles.pharmacyCardsRow}>
          <PharmacyCard
            image={require('../assets/icons/pathlab.jpg')}
            name="Path lab pharmacy"
            distance={5}
            rating={4.5}
            reviews={120}
          />
          <PharmacyCard
            image={require('../assets/icons/24pharmacy.png')}
            name="24 pharmacy"
            distance={5}
            rating={4.5}
            reviews={120}
          />
        </View>

        <View style={styles.uploadSection}>
          <Text style={styles.uploadTitle}>Upload Prescription</Text>
          <Text style={styles.uploadSubtitle}>
            We will show the pharmacy that fits as per your prescription.
          </Text>

          <View style={styles.uploadOptions}>
            <TouchableOpacity 
              style={styles.uploadOption} 
              onPress={() => setModalVisible(true)}
            >
              <FeatherIcon name="link" size={40} color="#00bcd4" />
              <Text style={styles.uploadOptionText}>Upload Link</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.uploadOption} onPress={pickImage}>
              <FeatherIcon name="upload" size={40} color="#00bcd4" />
              <Text style={styles.uploadOptionText}>Upload File</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.continueButton}>
            <Text style={styles.continueButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

     
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setLinkInput('');
          setModalVisible(false);
        }}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalContainer}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Enter Prescription Link</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Paste your prescription link here"
              placeholderTextColor="#999"
              value={linkInput}
              onChangeText={setLinkInput}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="url"
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  setLinkInput('');
                  setModalVisible(false);
                }}
                disabled={loading}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.submitButton, loading && styles.disabledButton]}
                onPress={handleLinkSubmit}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.submitButtonText}>Submit</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: width * 0.05 },
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: 20, paddingBottom: 15 },
  locationContainer: { flexDirection: 'row', alignItems: 'center', marginLeft: 15 },
  locationText: { fontSize: 18, fontWeight: '500', marginLeft: 6 },
  title: { fontWeight: '700', fontSize: 22, marginVertical: 20 },
  pharmacyCardsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  pharmacyCard: { width: (width * 0.9) / 2 - 10, backgroundColor: '#fff', borderWidth: 1, borderColor: '#ccc', borderRadius: 10, overflow: 'hidden' },
  pharmacyImage: { width: '100%', height: 110 },
  pharmacyInfo: { padding: 8 },
  pharmacyName: { fontWeight: '600', fontSize: 16, marginBottom: 4 },
  pharmacyDistance: { fontSize: 13, color: '#666', marginBottom: 4 },
  ratingContainer: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { color: '#666', fontSize: 13, marginLeft: 4 },
  uploadSection: { marginBottom: 30 },
  uploadTitle: { fontSize: 20, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
  uploadSubtitle: { textAlign: 'center', fontSize: 14, color: '#444', marginBottom: 20, paddingHorizontal: 10 },
  uploadOptions: { flexDirection: 'row', borderWidth: 1, borderColor: '#ccc', borderRadius: 10, overflow: 'hidden', justifyContent: 'space-around', marginBottom: 20 },
  uploadOption: { flex: 1, paddingVertical: 20, alignItems: 'center', borderRightWidth: 1, borderColor: '#ccc' },
  uploadOptionText: { marginTop: 10, fontWeight: '600', fontSize: 15 },
  continueButton: { backgroundColor: '#54b69e', paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
  continueButtonText: { color: '#fff', fontSize: 18, fontWeight: '600', letterSpacing: 0.5 },
  
  // Modal styles
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '85%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#333',
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    color: '#333',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  cancelButton: {
    backgroundColor: '#f1f1f1',
  },
  submitButton: {
    backgroundColor: '#54b69e',
  },
  disabledButton: {
    backgroundColor: '#a0cfc2',
  },
  cancelButtonText: {
    color: '#333',
    fontWeight: '600',
  },
  submitButtonText: {
    color: 'white',
    fontWeight: '600',
  },
});

export default PrescriptionScreen;