import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { MainTabParamList } from '../../navigations/types';

type PostsProps = NativeStackScreenProps<MainTabParamList, 'Posts'>;

function PostsScreen({}: PostsProps) {
  return (
    <Text>{}</Text>
  );
}

export default PostsScreen;
