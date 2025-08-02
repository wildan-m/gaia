import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { View, StyleSheet, Dimensions } from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

interface BackgroundShapeProps {
  width?: number;
  height?: number;
}

export default function BackgroundShape({ 
  width = screenWidth, 
  height = 225 
}: BackgroundShapeProps) {
  return (
    <View style={styles.container}>
      <Svg 
        width={width} 
        height={height} 
        viewBox="0 0 440 225" 
        fill="none"
        style={styles.svg}
      >
        <Path 
          d="M0 0H440V225C440 225 348 200.5 220 200.5C92 200.5 0 225 0 225V0Z" 
          fill="#F5EDDF"
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: -1,
  },
  svg: {
    width: '100%',
  },
});