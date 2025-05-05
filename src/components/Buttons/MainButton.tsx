import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { PrimaryColor } from '../../../Styles/Colors/Primary';
import { Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;

interface props {
    title?: string;
    style: {
        backgroundColor?: string;
        titleSize?: number;
        titleColor?: string;
    };
    onPress: any;
}

export const MainButton = ({ title, style, onPress }: props) => {
    return (
      <TouchableOpacity
        style={[
            styles.background,
            style?.backgroundColor ? { backgroundColor: style.backgroundColor } : null,
        ]}
        onPress={onPress}
      >
        <Text
          style={[
            styles.title,
            style?.titleSize ? { fontSize: style.titleSize } : null,
            style?.titleColor ? { color: style.titleColor } : null,
          ]}
        >
          {title}
        </Text>
      </TouchableOpacity>
    );
  };

const styles = StyleSheet.create({
    block: {
        width: screenWidth - (16 * 2),
    },
    background: {
        backgroundColor: PrimaryColor.PRIMARY,
    },
    title: {
        fontSize: 18,
        color: PrimaryColor.WHITE,
    },
});


