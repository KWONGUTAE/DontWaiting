import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { SignTabParamList } from '../../navigations/types';

type Props = NativeStackScreenProps<SignTabParamList, 'ForgotPW'>;

function ForgotPWScreen({}: Props) {
  return (
    <Text>{}</Text>
  );
}

export default ForgotPWScreen;
