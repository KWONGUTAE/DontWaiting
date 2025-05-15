import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { PrimaryColor } from '../../../Styles/Colors/Primary';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;
const width = (screenWidth - 16 * 2 - 20 * 5) / 4;

interface props {
  title: string;
  IconName: string;
  onPress?: any;
}

export const IconButton = ({
  title,
  IconName,
  onPress,
}: props) => {

  return (
    <TouchableOpacity
      style={[styles.block, (!title) && {backgroundColor: PrimaryColor.WHITE}]}
      onPress={(!title) ? null : onPress}
    >
      <MaterialIcons name={IconName} size={25}/>
      <Text style={styles.title}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
    block: {
        height: width,
        width: width,
        borderRadius: 20,
        backgroundColor: PrimaryColor.GRAY,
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


