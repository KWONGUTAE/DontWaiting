import React from 'react';
import { Text, View } from 'react-native';
import { IconButton } from '../Buttons/IconButton';
import { Gray } from '../../../Styles/Colors/Primary';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { RecentSearchStyles } from '../../../Styles/RecentSearch';

interface recentSearchItemParams {
  item: {
    id: number,
    keyword: string,
    date: string,
    members: number,
  },
}

export function RecentSearchItem({item}: recentSearchItemParams) {
  return (
    <View key={item.id} style={RecentSearchStyles.recentSearchContainer}>
      <MaterialCommunityIcons name="clock-outline" size={20} style={RecentSearchStyles.clock_style}/>
      <View style={RecentSearchStyles.recentSearchRightContainer}>
        <View>
          <Text style={RecentSearchStyles.recentSearchKeyword}>{item.keyword}</Text>
          <Text style={RecentSearchStyles.recentSearchMembers}>{item.date}, {item.members}명</Text>
        </View>
        <IconButton block={false} IconName="window-close" color={Gray.GRAY4} />
      </View>
    </View>

  );
}
