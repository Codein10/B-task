import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

const LoadingScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.circle}>
        <Svg width="50" height="50" viewBox="0 0 64 64" >
         
          <Circle cx="32" cy="32" r="30" stroke="#4DB2BC" strokeWidth="2" fill="none" />
         
          <Path
            d="M16 38c7-4 14 4 22 0 2-4-2-6-6-4-5 0-6 4-16 4z"
            fill="#4DB2BC"
          />
          <Path
            d="M36 28c4-6 8-6 12-6-2 6-6 10-12 6z"
            fill="#B3E5E7"
            opacity="0.6"
          />
        </Svg>
      </View>
    </View>
  );
};

const CIRCLE_SIZE = 80;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', 
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    borderWidth: 1.5,
    borderColor: '#4DB2BC',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default LoadingScreen;