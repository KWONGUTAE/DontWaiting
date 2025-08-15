import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Gray, PrimaryColor } from '../../../Styles/Colors/Primary';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;
const width = (screenWidth - 16 * 2 - 20 * 5) / 4;

interface props {
  title?: string;
  IconName: string;
  onPress?: any;
  editWidth?: number;
  editHeight?: number;
  iconSize?: number;
}

export const IconButton = ({
  title,
  IconName,
  onPress,
  editWidth,
  editHeight,
  iconSize,
}: props) => {

  return (
    <TouchableOpacity
      style={[
        styles.block,
        editWidth && editHeight
          ? {
              width: width * editWidth,
              height: width * editHeight,
            }
          : {},
      ]}
      onPress={onPress}
    >
      <MaterialCommunityIcons name={IconName} size={iconSize ? iconSize : 25}/>
      {title &&
        <Text style={styles.title}>
          {title}
        </Text>
      }
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  block: {
    height: width,
    width: width,
    borderRadius: 20,
    marginBottom: 8,
    backgroundColor: Gray.GRAY3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 12,
    fontWeight: '400',
    color: PrimaryColor.BLACK,
    marginTop: 10,
  },
});


