import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { View, StyleSheet, Dimensions } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface BackgroundShapeProps {
  width?: number;
  height?: number;
}

export default function BackgroundShape({ 
  width = screenWidth, 
  height = screenHeight * 0.32 // 32% of screen height
}: BackgroundShapeProps) {
  return (
    <View style={styles.container}>
      <Svg 
        width={width} 
        height={height} 
        viewBox="0 0 440 300" 
        fill="none"
        style={styles.svg}
      >
        <Path 
          d="M0 0H440V300C440 300 348 275.5 220 275.5C92 275.5 0 300 0 300V0Z" 
          fill="#F5EDDF"
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: -50, // Extend above screen to cover status bar area
    left: 0,
    right: 0,
    zIndex: -1,
  },
  svg: {
    width: '100%',
  },
});