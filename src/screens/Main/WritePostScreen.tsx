import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { MainTabParamList } from '../../navigations/types';

type WritePostProps = NativeStackScreenProps<MainTabParamList, 'WritePost'>;

function WritePostScreen({}: WritePostProps) {
  return (
    <Text>{}</Text>
  );
}

export default WritePostScreen;
