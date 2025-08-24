import React, { useState } from 'react';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { Alert, Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MyProfileStackParamList } from '../../../navigations/types';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Gray, PrimaryColor } from '../../../../Styles/Colors/Primary';
import { useNavigation } from '@react-navigation/native';
import { loadCredential } from '../../../storages/auth';
import { doRequest } from '../../../hooks/network/serverApi';

const numColumns = 3;
const screenWidth = Dimensions.get('window').width;

const images = new Array(12).fill(null); // 게시물 자리

type MyProfileNavigationProps = NativeStackNavigationProp<MyProfileStackParamList, 'MyProfile'>;
type MyProfileProps = NativeStackScreenProps<MyProfileStackParamList, 'MyProfile'>;

interface ProfileResponse {
  id: number,
  profile_image_url: string | null,
  email_address: string,
  nickname: string,
  post_count: number,
  follower_count: number,
  following_count: number,
}

interface Profile {
  profilePhotoURL: string | null,
  username: string,
  nickname: string,
  postCount: number,
  followerCount: number,
  followingCount: number
}

function MyProfileScreen({}: MyProfileProps) {
  const navigation = useNavigation<MyProfileNavigationProps>();
  const navigateToMakeShopIntroScreen = () => {
    navigation.navigate('MakeShopIntro');
  };
  const [PostShop, setPostShop] = useState(true);
  const [profileFetched, setProfileFetched] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);

  const fetchProfile = async () => {
    const onFetchProfileSuccess = (response: ProfileResponse) => {
      setProfile({
        profilePhotoURL: response.profile_image_url,
        username: response.email_address,
        nickname: response.nickname,
        postCount: response.post_count,
        followerCount: response.follower_count,
        followingCount: response.following_count,
      });
      setProfileFetched(true);
    };

    const onFetchProfileFail = (result: object) => {
      Alert.alert("사용자 정보 확인 실패");
      // setProfileFetched(false);
    };

    const sessionToken = await loadCredential('session-token');
    if (sessionToken !== null) {
      doRequest('GET', '/api/customer/me/', sessionToken, null, onFetchProfileSuccess, onFetchProfileFail);
    }
  };

  // 서버에서 유저 정보 다 가져와야 함. -> 완료
  // 본인이 올린 게시물도 가져와야 하고,
  // 본인의 가게 정보도 가져와야 함.
  // shop renderItem 컴포넌트도 만들어야 함.

  // TODO: 처음 창 불러올 때만 Profile 가져오기
  if (!profileFetched) {
    fetchProfile();
    setProfileFetched(true);
  }

  return (
    <>
    {/* 게시물 그리드 */}
    <FlatList
      // data={PostShop ? images : shops}
      data={new Array(12).fill(null)}
      renderItem={() => (
        <View style={styles.imagePlaceholder} />
      )}
      keyExtractor={(item, index) => index.toString()}
      numColumns={numColumns}
      style={{backgroundColor: PrimaryColor.WHITE}}
      ListHeaderComponent={
      <View style={styles.container}>
        {/* 상단 헤더 */}
        <View style={styles.header}>
          <Text style={styles.username}>{profile?.username}</Text>
          <View style={styles.headerRight}>
            <TouchableOpacity
              style={styles.storeButton}
              onPress={navigateToMakeShopIntroScreen}
              >
              <Text style={styles.storeText}>가게 등록</Text>
            </TouchableOpacity>
            <FontAwesome5 name="cog" size={22} color={PrimaryColor.BLACK} style={{ marginLeft: 10 }} />
          </View>
        </View>

        {/* 프로필 정보 영역 */}
        <View style={styles.profileSection}>
          {
            profile?.profilePhotoURL !== null
            ?
              <Image
                // source={require('../../../../assets/photos/user.png')} // 로컬 이미지
                source={{ uri: profile?.profilePhotoURL }}
                style={styles.profileImage}
              />
            :
              <View
                style={styles.profileImage}
              />
          }
          <View>
            <Text style={styles.nickname}>{profile?.nickname}</Text>
            <View style={styles.stats}>
              <TouchableOpacity style={[styles.statItem]}>
                <Text style={styles.statNumber}>{profile?.postCount}</Text>
                <Text style={styles.statLabel}>게시물</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.statItem}>
                <Text style={styles.statNumber}>{profile?.followerCount}</Text>
                <Text style={styles.statLabel}>팔로워</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.statItem}>
                <Text style={styles.statNumber}>{profile?.followingCount}</Text>
                <Text style={styles.statLabel}>팔로잉</Text>
              </TouchableOpacity>
            </View>
          </View>

        </View>

        <View style={styles.editButtonBlock}>
          <TouchableOpacity style={[styles.storeButton, styles.profileEditButton]}>
            <Text style={styles.storeText}>프로필 편집</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.storeButton, styles.shopEditButton]}>
            <Text style={styles.storeText}>shop 편집</Text>
          </TouchableOpacity>
        </View>

        {/* 아이콘 탭 */}
        <View style={styles.tabs}>
          <TouchableOpacity onPress={() => setPostShop(true)}>
            <FontAwesome5 name="th" size={24} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setPostShop(false)}>
            <AntDesign name="shop" size={24} />
          </TouchableOpacity>
        </View>


      </View>
      }
    />

    </>

  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PrimaryColor.WHITE, paddingHorizontal: 16},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
    alignItems: 'center',
  },
  username: { fontSize: 20, fontWeight: 'bold' },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  storeButton: {
    backgroundColor: '#eee',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
    alignItems: 'center',
  },
  profileEditButton: {
    flex: 1,
    marginRight: 2.5,
  },
  shopEditButton: {
    flex: 1,
    marginLeft: 2.5,
  },
  editButtonBlock: {
    flexDirection: 'row',
  },
  storeText: { fontSize: 14, fontWeight: 'bold' },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  profileImage: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#ccc' },
  stats: { flexDirection: 'row', marginLeft: 20 },
  statItem: { alignItems: 'center', marginRight: 60 },
  statNumber: { fontSize: 18, fontWeight: 'bold' },
  statLabel: { fontSize: 12, color: '#333' },
  nickname: { fontSize: 16, fontWeight: '500', marginBottom: 5, marginLeft: 20 },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderColor: '#ddd',
    paddingVertical: 10,
    marginTop: 10,
  },
  imagePlaceholder: {
    width: screenWidth / numColumns,
    height: screenWidth / numColumns,
    backgroundColor: Gray.GRAY2,
  },
});

export default MyProfileScreen;
