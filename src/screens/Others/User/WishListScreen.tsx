import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';

type WishListScreenRouteProp = RouteProp<RootStackParamList, 'WishList'>;

function WishListScreen() {
    const {params} = useRoute<WishListScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default WishListScreen;
