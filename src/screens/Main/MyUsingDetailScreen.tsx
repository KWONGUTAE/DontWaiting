import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { MainTabParamList } from '../../navigations/types';

type MyUsingDetailProps = NativeStackScreenProps<MainTabParamList, 'MyUsingDetail'>;

function MyUsingDetailScreen({}: MyUsingDetailProps) {
  return (
    <Text>{}</Text>
  );
}

export default MyUsingDetailScreen;
