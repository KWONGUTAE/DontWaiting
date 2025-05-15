import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PrimaryColor } from '../../../Styles/Colors/Primary';

interface titlesProps {
  title?: string;
  subTitle?: string;
}

export function TitleSubtitleSection({title, subTitle}: titlesProps) {
  return (
    <View style={styles.block}>
      <Text style={styles.title}>
        {title}
      </Text>
      <Text style={styles.subTitle}>
        {subTitle}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    justifyContent: 'flex-start',
    marginHorizontal: 8,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 40,
  },
  subTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 8,
    color: PrimaryColor.DARKGRAY,
  },
});



