import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';

type SelectMenuDetailScreenRouteProp = RouteProp<RootStackParamList, 'SelectMenuDetail'>;

function SelectMenuDetailScreen() {
    const {params} = useRoute<SelectMenuDetailScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default SelectMenuDetailScreen;
