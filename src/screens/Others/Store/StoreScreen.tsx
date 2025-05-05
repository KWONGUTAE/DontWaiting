import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';

type StoreScreenRouteProp = RouteProp<RootStackParamList, 'Store'>;

function StoreScreen() {
    const {params} = useRoute<StoreScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default StoreScreen;
