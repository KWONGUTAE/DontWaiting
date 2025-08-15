import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '../../navigations/types';
import PostsScreen from './PostsScreen';
import WritePostScreen from './WritePostScreen';
import MyUsingDetailScreen from './MyUsingDetailScreen';
import MyProfileStack from './MyProfileStack/MyProfileStack';
import HomeStack from './Homestack/HomeStack';


const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTab() {

    return (
    <>
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
        }}>
            <Tab.Screen name="HomeStack" component={HomeStack} />
            <Tab.Screen name="Posts" component={PostsScreen} />
            <Tab.Screen name="WritePost" component={WritePostScreen} />
            <Tab.Screen name="MyUsingDetail" component={MyUsingDetailScreen} />
            <Tab.Screen name="MyProfileStack" component={MyProfileStack} />
        </Tab.Navigator>
    </>
    );
}

export default MainTab;
