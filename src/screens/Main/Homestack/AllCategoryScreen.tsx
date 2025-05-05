import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { HomeStackParamList } from '../../../navigations/types';

type AllCategoryProps = NativeStackScreenProps<HomeStackParamList, 'AllCategory'>;

function AllCategoryScreen({}: AllCategoryProps) {
  return (
    <Text>{}</Text>
  );
}

export default AllCategoryScreen;
