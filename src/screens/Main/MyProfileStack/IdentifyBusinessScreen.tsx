import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { MyProfileStackParamList } from '../../../navigations/types';

type IdentifyBusinessProps = NativeStackScreenProps<MyProfileStackParamList, 'IdentifyBusiness'>;

function IdentifyBusinessScreen({}: IdentifyBusinessProps) {
  return (
    <Text>{}</Text>
  );
}

export default IdentifyBusinessScreen;
