import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { SignTabParamList } from '../../navigations/types';

type Props = NativeStackScreenProps<SignTabParamList, 'ForgotID'>;

function ForgotIDScreen({}: Props) {
  return (
    <Text>{}</Text>
  );
}

export default ForgotIDScreen;
