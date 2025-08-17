/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '../../navigations/types';
import PostsScreen from './PostsScreen';
import WritePostScreen from './WritePostScreen';
import MyUsingDetailScreen from './MyUsingDetailScreen';
import MyProfileStack from './MyProfileStack/MyProfileStack';
import HomeStack from './Homestack/HomeStack';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { PrimaryColor } from '../../../Styles/Colors/Primary';


const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTab() {

    return (
    <>
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                borderTopWidth: 0.25,
                borderRightWidth: 0.25,
                borderLeftWidth: 0.25,
                borderTopRightRadius: 25,
                borderTopLeftRadius: 25,
                position: 'absolute',
                },
                tabBarActiveTintColor: PrimaryColor.PRIMARY,
            }}>
            <Tab.Screen
                name="HomeStack"
                component={HomeStack}
                options={{
                    tabBarLabel: '홈화면',
                    tabBarIcon: ({ color, size }) => (
                      <MaterialIcons name="home-filled" color={color} size={size} />
                    ),
                  }}
            />
            <Tab.Screen
                name="Posts"
                component={PostsScreen}
                options={{
                tabBarLabel: '검색',
                tabBarIcon: ({ color, size }) => (
                    <FontAwesome name="search" color={color} size={size} />
                ),
                }}/>
            <Tab.Screen
                name="WritePost"
                component={WritePostScreen}
                options={{
                tabBarLabel: '게시물 등록',
                tabBarIcon: ({ color, size }) => (
                    <MaterialCommunityIcons name="plus-box-outline" color={color} size={size} />
                ),
                }}/>
            <Tab.Screen
                name="MyUsingDetail"
                component={MyUsingDetailScreen}
                options={{
                    tabBarLabel: '나의 테이블',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="table-chair" color={color} size={size} />
                    ),
                }}/>
            <Tab.Screen
                name="MyProfileStack"
                component={MyProfileStack}
                options={{
                    tabBarLabel: '프로필',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="account" color={color} size={size} />
                    ),
                }}/>
        </Tab.Navigator>
    </>
    );
}

export default MainTab;
