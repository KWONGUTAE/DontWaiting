import React from 'react';
import { Text, View } from 'react-native';
import { TextButton } from '../Buttons/TextButton';
import { Gray } from '../../../Styles/Colors/Primary';
import { RecentSearchStyles } from '../../../Styles/RecentSearch';
import { RecentSearchItem } from '../RenderItem/RecentSearchItem';


export function RecentSearchList({}) {
  const dummyData = [
    {
      id: 1,
      keyword: '햄버거',
      date: '8.29 금',
      members: 2,
    },
    {
      id: 2,
      keyword: '떡볶이',
      date: '8.28 목',
      members: 2,
    },
    {
      id: 3,
      keyword: '경북대 맛집',
      date: '9.8 금',
      members: 2,
    },
    {
      id: 4,
      keyword: '대구 수성구',
      date: '8.29 금',
      members: 2,
    },
    {
      id: 5,
      keyword: '서울 피자',
      date: '8.29 금',
      members: 2,
    },
  ];

  return (
    <View style={RecentSearchStyles.listContainer}>
      <View style={RecentSearchStyles.recentSearchListHeader}>
        <Text style={RecentSearchStyles.recentSearchListTitle}>최근 검색 기록</Text>
        <TextButton title="전체삭제" textStyle={{titleColor: Gray.GRAY5}} />
      </View>
      {dummyData.map((item, index) => (
        <RecentSearchItem item={item} key={index}/>
      ))}
    </View>
  );
}


