import React, { useRef, useState } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigations/types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaViewStyles } from '../../../../Styles/SafeAreaView';
import { SearchButton } from '../../../components/Headers/SearchButton';
import { TopButtons } from '../../../components/Buttons/TopButtons';
import { Gray, PrimaryColor } from '../../../../Styles/Colors/Primary';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { ScrollView } from 'react-native-gesture-handler';
import { IconButton } from '../../../components/Buttons/IconButton';
import { paddingStyle } from '../../../../Styles/padding';
import { Modalize } from 'react-native-modalize';
import { screenHeight } from '../../../values/ScreenHeightWidth';
import { SearchInput } from '../../../components/Inputs/SearchInput';
import { RecentSearchList } from '../../../components/RenderList/RecentSearchList';
import { SearchRankingLists } from '../../../components/RenderList/SearchRankingLists';
import { Calendar } from 'react-native-calendars';
import { TextButton } from '../../../components/Buttons/TextButton';
import { MainButton } from '../../../components/Buttons/MainButton';

type SearchScreenRouteProp = RouteProp<RootStackParamList, 'Search'>;

function SearchScreen({}) {
  const {params} = useRoute<SearchScreenRouteProp>();
  const [recentSearchList, setRecentResearchList] = useState([{}]);
  const [searchRanking, setSearchRanking] = useState(['']);
  const [members, setMembers] = useState(2);

  const SearchModalRef = useRef<Modalize>(null);
  const dateModalRef = useRef<Modalize>(null);
  const membersModalRef = useRef<Modalize>(null);

  const openSearchModal = () => {
    SearchModalRef.current?.open();
  };
  const closeSearchModal = () => {
    SearchModalRef.current?.close();
  };
  const openDateModal = () => {
    dateModalRef.current?.open();
  };
  const closeDateModal = () => {
    dateModalRef.current?.open();
  };
  const openMembersModal = () => {
    membersModalRef.current?.open();
  };

  const cvtParamDate = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  /**
   * 선택한 날짜를 State에 저장합니다.
   */
  const onChange = (selectedDate) => {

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
      <Modalize
        ref={SearchModalRef}
        snapPoint={screenHeight - 30}
        adjustToContentHeight={false}
        scrollViewProps={{
          showsHorizontalScrollIndicator: false,
        }}
        modalStyle={styles.modalStyle}
      >
        <IconButton
          block={false}
          iconSize={30}
          IconName="window-close"
          style={{paddingBottom: 15}}
          onPress={closeSearchModal}/>
        <SearchInput />
        <RecentSearchList />
        <SearchRankingLists />
        <View style={paddingStyle.padding32} />
      </Modalize>
      <Modalize
        ref={dateModalRef}
        snapPoint={screenHeight - 30}
        adjustToContentHeight={false}
        scrollViewProps={{
          showsHorizontalScrollIndicator: false,
        }}
        modalStyle={styles.modalStyle}
      >
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <IconButton
          block={false}
          iconSize={30}
          IconName="window-close"
          style={{paddingBottom: 15}}
          onPress={closeDateModal} />
          <Text style={{fontSize: 16, fontWeight: 'bold'}}>날짜 및 인원 선택</Text>
          <IconButton
          block={false}
          iconSize={30}
          IconName="window-close"
          style={{paddingBottom: 15}}
          color={Gray.GRAY2}
          />
        </View>
        <View style={{backgroundColor: PrimaryColor.WHITE, borderTopRightRadius: 15, borderTopLeftRadius: 15, justifyContent: 'center', borderBottomWidth: 1, borderColor: Gray.GRAY3 }}>
          <Text style={{padding: 16}}>SelectedDate</Text>
        </View>
        <Calendar
            firstDay={1}
            monthFormat={'yyyy년 MM월'}
            current={cvtParamDate(new Date())}
            maxDate={cvtParamDate(new Date())}      // 내일은 선택하지 못하도록 구성
            onDayPress={(day) => onChange(day)}
            theme={{
              backgroundColor: '#ffffff',
              calendarBackground: '#ffffff',
              selectedDayTextColor: '#6491ff',
              selectedDayBackgroundColor: '#eef6ff',
              todayTextColor: '#ffffff',
              todayBackgroundColor: '#6491ff',
              dayTextColor: '#616d82',
              textDisabledColor: '#d9e1e8',
              arrowColor: 'orange',
              textDayFontFamily: 'monospace',
              textMonthFontFamily: 'monospace',
              textDayHeaderFontFamily: 'monospace',
              textDayFontWeight: '300',
              textMonthFontWeight: 'bold',
            }}
          />
        <View style={{padding: 16, flex: 1, flexDirection: 'row', backgroundColor: PrimaryColor.WHITE, borderBottomRightRadius: 15, borderBottomLeftRadius: 15, justifyContent: 'center', borderTopWidth: 1, borderColor: Gray.GRAY3 }}>
          <TextButton title="초기화" style={{marginRight: 16, marginLeft: 16}} />
          <MainButton
            title="선택 완료"
            style={{
              borderRadius: 10,
              height: 45,
            }}
            textStyle={{
              titleSize: 15,
            }}/>
        </View>
        <View style={paddingStyle.padding32} />
      </Modalize>
      <View style={styles.container}>
        <SearchButton fixedPaddingVertical={15} onPress={openSearchModal}/>
        <View style={styles.dp_container}>
          <TouchableOpacity
            style={[styles.person_button, styles.date_time_button]}
            onPress={openDateModal}
          >
            <MaterialIcons name="calendar-today" size={20} style={styles.icon_style}/>
            <Text style={styles.dp_text}>
              날짜 / 시간
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.person_button}
            onPress={openMembersModal}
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
        <RecentSearchList />
        <SearchRankingLists />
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
  modalStyle: {
    padding: 16,
    backgroundColor: Gray.GRAY2,
  },
});

export default SearchScreen;
