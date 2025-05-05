import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { HomeStackParamList } from '../../../navigations/types';

type HomeProps = NativeStackScreenProps<HomeStackParamList, 'Home'>;

function HomeScreen({}: HomeProps) {
  return (
    <Text>{}</Text>
  );
}

export default HomeScreen;
