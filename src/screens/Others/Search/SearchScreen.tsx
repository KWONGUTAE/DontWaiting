import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaViewStyles } from '../../../../Styles/SafeAreaView';
import { SearchButton } from '../../../components/Headers/SearchButton';
import { TopButtons } from '../../../components/Buttons/TopButtons';
import { Gray, PrimaryColor } from '../../../../Styles/Colors/Primary';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { ScrollView } from 'react-native-gesture-handler';
import { IconButton } from '../../../components/Buttons/IconButton';
import { paddingStyle } from '../../../../Styles/padding';
import { TextButton } from '../../../components/Buttons/TextButton';

type SearchScreenRouteProp = RouteProp<RootStackParamList, 'Search'>;

function SearchScreen() {
  const {params} = useRoute<SearchScreenRouteProp>();
  const [recentSearchList, setRecentResearchList] = useState([{}]);
  const [searchRanking, setSearchRanking] = useState(['']);
  const [members, setMembers] = useState(2);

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
  const dummySearchRanking = [
    '햄버거', '떡볶이', '경북대 맛집', '대구 수성구', '서울 피자', '피자', '수성구', '경북대', '대구', '서울',
  ];


  const onModalSearch = () => {

  };

  const onModalDateTimeNumOfPeople = () => {

  };


  return (
    <SafeAreaView style={SafeAreaViewStyles.container}>
      <TopButtons
        back={true}
        right={true}
        title="검색"
        rightButtonText=">>"
        style={{
          rightButtonTextColor: PrimaryColor.WHITE,
        }}
      />
      <View style={styles.container}>
        <SearchButton fixedPaddingVertical={15} onPress={() => onModalSearch()}/>
        <View style={styles.dp_container}>
          <TouchableOpacity
            style={[styles.person_button, styles.date_time_button]}
            onPress={onModalDateTimeNumOfPeople}
          >
            <MaterialIcons name="calendar-today" size={20} style={styles.icon_style}/>
            <Text style={styles.dp_text}>
              날짜 / 시간
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.person_button}
            onPress={onModalDateTimeNumOfPeople}
          >
            <MaterialIcons name="person" size={25} style={styles.icon_style}/>
            <Text style={styles.dp_text}>
              {members}명
            </Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
        >
          <IconButton IconName="format-list-bulleted" title="카테고리"/>
          <View style={paddingStyle.padding6} />
          <IconButton IconName="map-marker" title="내 주변"/>
          <View style={paddingStyle.padding6} />
          <IconButton IconName="map" title="지역"/>
          <View style={paddingStyle.padding6} />
          <IconButton IconName="silverware-fork-knife" title="음식종류"/>
          <View style={paddingStyle.padding6} />
          <IconButton IconName="clock-outline" title="타임어택"/>
          <View style={paddingStyle.padding6} />
          <IconButton IconName="cash" title="가격"/>
          <View style={paddingStyle.padding6} />
          <IconButton IconName="table-picnic" title="테이블타입"/>
          <View style={paddingStyle.padding6} />
          <IconButton IconName="candle" title="분위기"/>
          <View style={paddingStyle.padding6} />
          <IconButton IconName="car" title="편의시설"/>
          <View style={paddingStyle.padding6} />
          <IconButton IconName="gift" title="혜택"/>
        </ScrollView>
      </View>
      <ScrollView style={styles.VerticalScrollContainer}>
          <View style={styles.listContainer}>
            <View style={styles.recentSearchListHeader}>
              <Text style={styles.recentSearchListTitle}>최근 검색 기록</Text>
              <TextButton title="전체삭제" textStyle={{titleColor: Gray.GRAY5}} />
            </View>
            {dummyData.map((item) => (
              <View style={styles.recentSearchContainer}>
                <MaterialCommunityIcons name="clock-outline" size={20} style={styles.clock_style}/>
                <View style={styles.recentSearchRightContainer}>
                  <View>
                    <Text style={styles.recentSearchKeyword}>{item.keyword}</Text>
                    <Text style={styles.recentSearchMembers}>{item.date}, {item.members}명</Text>
                  </View>
                  <IconButton block={false} IconName="window-close" color={Gray.GRAY4} />
                </View>
              </View>
            ))}
          </View>
          <View style={styles.listContainer}>
            <Text style={styles.rankingTitle}>돈웨이팅 검색 순위</Text>
            {dummySearchRanking.map((item, index) => (
              <View style={styles.rankingContainer}>
                <Text
                  style={styles.rankingNumber}>
                  {index + 1}
                </Text>
                <Text
                  style={styles.rankingKeyword}>
                  {item}
                </Text>
              </View>
            ))}
          </View>
          <View style={paddingStyle.padding32} />
        </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
  },
  dp_container: {
    flexDirection: 'row',
  },
  date_time_button: {
    flex: 3,
    marginRight: 12,
  },
  person_button: {
    flex: 1,
    flexDirection: 'row',
    marginVertical: 12,
    backgroundColor: Gray.GRAY2,
    borderRadius: 8,
    padding: 16,
    alignItems: 'flex-start',
  },
  dp_text: {
    fontSize: 16,
    color: Gray.GRAY5,
    fontWeight: '600',
  },
  icon_style: {
    marginRight: 8,
  },
  clock_style: {
    marginRight: 16,
    color: Gray.GRAY4,
  },
  VerticalScrollContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  listContainer: {
    marginTop: 32,
  },
  recentSearchListHeader: {
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  recentSearchListTitle: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  recentSearchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recentSearchRightContainer: {
    borderColor: Gray.GRAY3,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent:
    'space-between',
    flex: 1,
    alignItems:'center',
    borderBottomWidth: 1,
  },
  recentSearchKeyword: {
    fontSize: 16,
    fontWeight: '600',
  },
  recentSearchMembers: {
    color: Gray.GRAY5,
  },
  rankingTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 8,
  },
  rankingContainer: {
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rankingNumber: {
    fontSize: 17,
    fontWeight: '600',
    width: 30,
  },
  rankingKeyword: {
    fontSize: 16,
    transform: [{translateY: -1}],
  },
});

export default SearchScreen;
