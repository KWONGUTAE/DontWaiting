import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { MyProfileStackParamList } from '../../../navigations/types';

type InputInformationOfShopProps = NativeStackScreenProps<MyProfileStackParamList, 'InputInformationOfShop'>;

function InputInformationOfShopScreen({}: InputInformationOfShopProps) {
  return (
    <Text>{}</Text>
  );
}

export default InputInformationOfShopScreen;
