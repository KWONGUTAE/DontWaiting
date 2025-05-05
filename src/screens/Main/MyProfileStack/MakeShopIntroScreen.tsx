import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { MyProfileStackParamList } from '../../../navigations/types';

type MakeShopIntroProps = NativeStackScreenProps<MyProfileStackParamList, 'MakeShopIntro'>;

function MakeShopIntroScreen({}: MakeShopIntroProps) {
  return (
    <Text>{}</Text>
  );
}

export default MakeShopIntroScreen;
