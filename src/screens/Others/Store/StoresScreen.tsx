import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';

type StoresScreenRouteProp = RouteProp<RootStackParamList, 'Stores'>;

function StoresScreen() {
    const {params} = useRoute<StoresScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default StoresScreen;
