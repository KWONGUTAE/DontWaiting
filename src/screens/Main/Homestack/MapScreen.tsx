import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { HomeStackParamList } from '../../../navigations/types';

type MapProps = NativeStackScreenProps<HomeStackParamList, 'Map'>;

function MapScreen({}: MapProps) {
  return (
    <Text>mapfdsaffadfs</Text>
  );
}

export default MapScreen;
