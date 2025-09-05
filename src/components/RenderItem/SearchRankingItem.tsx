import React from 'react';
import { Text, View } from 'react-native';
import { SearchRankingStyle } from '../../../Styles/SearchRanking';

interface SearchRankingItemParams {
  item: string;
  index: number;
}

export function SearchRankingItem({item, index}: SearchRankingItemParams) {
  return (
    <View key={index} style={SearchRankingStyle.rankingContainer}>
      <Text
        style={SearchRankingStyle.rankingNumber}>
        {index + 1}
      </Text>
      <Text
        style={SearchRankingStyle.rankingKeyword}>
        {item}
      </Text>
    </View>
  );
}
