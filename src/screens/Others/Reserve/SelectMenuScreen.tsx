import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';

type SelectMenuScreenRouteProp = RouteProp<RootStackParamList, 'SelectMenu'>;

function SelectMenuScreen() {
    const {params} = useRoute<SelectMenuScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default SelectMenuScreen;
