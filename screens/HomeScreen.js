
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons'; 

const HomeScreen = ({navigation}) => {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView style={styles.container}>
      
     
      <View style={styles.header}>
        <View style={styles.leftSection}>
         
          <TouchableOpacity>
            <Icon name="menu" size={30} color="#000" />
          </TouchableOpacity>

          
          <Image
            source={require('../assets/icons/preview.jpg')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <TouchableOpacity style={styles.micButton}>
          <Icon name="mic" size={30} color="#000" />
        </TouchableOpacity>
      </View>

   
      <View style={styles.buttonsRow}>
        <TouchableOpacity onPress={()=>navigation.navigate("PrescriptionScreen")} style={styles.primaryButton}>
          <Text style={styles.buttonText}>Nearby Pharmacy</Text>
          <Image
            source={require('../assets/icons/location.gif')}
            style={styles.iconStyle}
          />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.primaryButton}
          onPress={() => navigation.navigate('ReminderScreen')}
        >
          <Text style={styles.buttonText}>Reminders</Text>
          <Image
            source={require('../assets/icons/t-icon.png')}
            style={styles.iconStyle}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.buttonsRow}>
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.buttonText}>Messages</Text>
          <Image
            source={require('../assets/icons/message.png') }
            style={styles.iconStyle}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.buttonText}>Calendar</Text>
          <Image
            source={require('../assets/icons/calender.png')}
            style={styles.iconStyle}
          />
        </TouchableOpacity>
      </View>

    
      <View style={styles.uploadSection}>
        <TouchableOpacity onPress={()=>navigation.navigate("PrescriptionScreen")}>
        <Text style={styles.uploadTitle}>UPLOAD PRESCRIPTION</Text>
        </TouchableOpacity>
        
        <Text style={styles.uploadDescription}>
          Upload a Prescription and Tell Us What you Need. We do the Rest. !
        </Text>

        <View style={styles.discountRow}>
          <Text style={styles.discountLabel}>Flat 25% OFF ON MEDICINES</Text>
          <TouchableOpacity style={styles.orderButton}>
            <Text style={styles.orderButtonText}>ORDER NOW</Text>
          </TouchableOpacity>
        </View>
      </View>

    
      <View style={styles.medicalService}>
        <View style={{ flex: 1 }}>
          <Text style={styles.medicalTitle}>Get the Best Medical Service</Text>
          <Text style={styles.medicalDesc}>
            Rem illum facere quo corporis Quis in saepe itaque ut quos pariatur. Qui numquam rerum hic repudiandae rerum id amet tempore nam molestias omnis qui earum voluptatem!
          </Text>
        </View>
        <Image
          source={require('../assets/icons/doctor.png')}
          style={styles.doctorImage}
          resizeMode="cover"
        />
      </View>

    
      <View style={styles.offerSection}>
        <View style={styles.offerTextContainer}>
          <Text style={styles.uptoText}>UPTO</Text>
          <Text style={styles.offerPercentage}>80 %</Text>
          <Text style={styles.offerDesc}>offer{'\n'}On Health Products</Text>
          <TouchableOpacity style={styles.shopButton}>
            <Text style={styles.shopButtonText}>SHOP NOW</Text>
          </TouchableOpacity>
        </View>

        <Image
          source={require('../assets/icons/vitamins.png')}
          style={styles.vitaminsImage}
          resizeMode="contain"
        />
      </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 100,
    height: 40,
   //arginLeft: 10,
  },
  micButton: {
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 35,
    padding: 6,
  },

  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 15,
    width: '48%',
    borderWidth: 1,
    borderColor: '#8C8C8C',
  },
  buttonText: {
    flex: 1,
    fontSize: 16,
    color: '#645859',
    fontWeight: '600',
  },
  iconStyle: {
    width: 28,
    height: 28,
  },

  uploadSection: {
    marginTop: 20,
  },
  uploadTitle: {
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 6,
  },
  uploadDescription: {
    fontSize: 13,
    marginBottom: 12,
    color: '#444',
  },
  discountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  discountLabel: {
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  orderButton: {
    backgroundColor: '#2B80FF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  orderButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  medicalService: {
    backgroundColor: '#CDF4CA',
    borderRadius: 12,
    flexDirection: 'row',
    padding: 20,
    marginTop: 20,
    alignItems: 'center',
  },
  medicalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#333',
  },
  medicalDesc: {
    fontSize:10,
    color: '#1D2E0F',
  },
  doctorImage: {
    width: 100,
    height: 150,
    marginLeft: 10,
  },

  offerSection: {
    backgroundColor: '#D2CEFF',
    borderRadius: 12,
    flexDirection: 'row',
    marginTop: 20,
    padding: 20,
    alignItems: 'center',
  },
  offerTextContainer: {
    flex: 1,
  },
  uptoText: {
    fontWeight: 'bold',
    fontSize: 16,
    transform: [{ rotate: '-90deg' }],
    width: 40,
    textAlign: 'center',
    color: '#000',
    //marginBottom: 6,
  },
  offerPercentage: {
    fontWeight: '900',
    fontSize: 25,
    color: '#000',
  },
  offerDesc: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  shopButton: {
    backgroundColor: '#2B80FF',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 6,
    marginTop: 15,
    alignSelf: 'flex-start',
  },
  shopButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },

  vitaminsImage: {
    width: 100,
    height: 200,
    marginLeft: 15,
  },

});

export default HomeScreen;