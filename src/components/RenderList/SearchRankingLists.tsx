import React from 'react';
import { Text, View } from 'react-native';
import { SearchRankingItem } from '../RenderItem/SearchRankingItem';
import { SearchRankingStyle } from '../../../Styles/SearchRanking';
import { RecentSearchStyles } from '../../../Styles/RecentSearch';

export function SearchRankingLists({}) {
  const dummySearchRanking = [
    '햄버거', '떡볶이', '경북대 맛집', '대구 수성구', '서울 피자', '피자', '수성구', '경북대', '대구', '서울',
  ];

  return (
    <View style={RecentSearchStyles.listContainer}>
      <Text style={SearchRankingStyle.rankingTitle}>돈웨이팅 검색 순위</Text>
      {dummySearchRanking.map((item, index) => (
        <SearchRankingItem item={item} index={index} />
      ))}
    </View>
  );
}


