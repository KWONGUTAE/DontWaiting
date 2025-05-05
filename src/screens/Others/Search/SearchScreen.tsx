import React from 'react';
import { Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';

type SearchScreenRouteProp = RouteProp<RootStackParamList, 'Search'>;

function SearchScreen() {
    const {params} = useRoute<SearchScreenRouteProp>();
  return (
    <Text>{params}</Text>
  );
}

export default SearchScreen;
