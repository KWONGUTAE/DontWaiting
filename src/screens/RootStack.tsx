import React, { useEffect, useState } from 'react';
import { RootStackParamList } from '../navigations/types';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainTab from './Main/MainTab';
import SignTab from './Sign/SignTab';
import FollowTab from './Follow/FollowTab';
import IntroScreen1 from './Intro/IntroScreen1';
import IntroScreen2 from './Intro/IntroScreen2';
import IntroScreen3 from './Intro/IntroScreen3';
import WishListScreen from './Others/User/WishListScreen';
import AlarmScreen from './Others/Alarm/AlarmScreen';
import ProfileScreen from './Others/User/ProfileScreen';
import SearchScreen from './Others/Search/SearchScreen';
import PostScreen from './Others/User/PostScreen';
import SelectScheduleInSearchScreen from './Others/Search/SelectScheduleInSearchScreen';
import StoresScreen from './Others/Store/StoresScreen';
import StoreScreen from './Others/Store/StoreScreen';
import SelectScheduleInReservationScreen from './Others/Reserve/SelectScheduleInReservationScreen';
import SelectMenuScreen from './Others/Reserve/SelectMenuScreen';
import SelectMenuDetailScreen from './Others/Reserve/SelectMenuDetailScreen';
import SelectTableOrTimeScreen from './Others/Reserve/SelectTableOrTimeScreen';
import CartAndPaymentScreen from './Others/Reserve/CartAndPaymentScreen';
import ReservationConfirmScreen from './Others/Reserve/ReservationConfirmScreen';
import WriteReviewScreen from './Others/UsingAfter/WriteReviewScreen';
import SeeRecieptScreen from './Others/UsingAfter/SeeRecieptScreen';
import PaymentConfirmationScreen from './PaymentConfirmationScreen';
import { PrimaryColor } from '../../Styles/Colors/Primary';
import { isIntroPassed } from '../storages/asyncStorage';
import { loadCredential } from '../storages/auth';
import { useSign } from '../Contexts/SignContext';


const Stack = createNativeStackNavigator<RootStackParamList>();

function RootStack() {
  const [intro_state, setIntroState] = useState(true);
  const [sign_state, setSignState] = useState(false);
  const { signButtonState } = useSign();
  console.log('signbutonState', signButtonState);

  useEffect(() => {
    const checkIntro = async () => {
      const intro_result = await isIntroPassed();
      console.log('intro_result', intro_result);
      if (intro_result === false) {
        setIntroState(false);
      }
    };

    const checkSign = async () => {
      const sign_result = await loadCredential('session_token');
      console.log('sign_result', sign_result);
      if (sign_result !== null) {
        setSignState(true);
      }
    };

    checkSign();
    checkIntro();
  }, [signButtonState]);

  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: {
          backgroundColor: PrimaryColor.WHITE,
        },
      }}
    >

    {(intro_state === true) &&
      <>
        <Stack.Screen name="Intro1" component={IntroScreen1} options={{ headerShown: false }} />
        <Stack.Screen name="Intro2" component={IntroScreen2} options={{ headerShown: false }} />
        <Stack.Screen name="Intro3" component={IntroScreen3} options={{ headerShown: false }} />
      </>
    }
    {(sign_state === false)
      ? <Stack.Screen name="SignTab" component={SignTab} options={{ headerShown: false }} />
      :
      <>
        <Stack.Screen name="MainTab" component={MainTab} options={{ headerShown: false }} />
        <Stack.Screen name="FollowTab" component={FollowTab} options={{ headerShown: false }} />

        <Stack.Screen name="WishList" component={WishListScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Alarm" component={AlarmScreen} options={{ headerShown: false }} />

        <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Post" component={PostScreen} options={{ headerShown: false }} />

        <Stack.Screen name="Search" component={SearchScreen} options={{ headerShown: false }} />
        <Stack.Screen name="SelectScheduleInSearch" component={SelectScheduleInSearchScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Stores" component={StoresScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Store" component={StoreScreen} options={{ headerShown: false }} />

        <Stack.Screen name="SelectScheduleInReservation" component={SelectScheduleInReservationScreen} options={{ headerShown: false }} />
        <Stack.Screen name="SelectMenu" component={SelectMenuScreen} options={{ headerShown: false }} />
        <Stack.Screen name="SelectMenuDetail" component={SelectMenuDetailScreen} options={{ headerShown: false }} />
        <Stack.Screen name="SelectTableOrTime" component={SelectTableOrTimeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CartAndPayment" component={CartAndPaymentScreen} options={{ headerShown: false }} />
        <Stack.Screen name="PaymentConfirmation" component={PaymentConfirmationScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ReservationConfirm" component={ReservationConfirmScreen} options={{ headerShown: false }} />

        <Stack.Screen name="WriteReview" component={WriteReviewScreen} options={{ headerShown: false }} />
        <Stack.Screen name="SeeReciept" component={SeeRecieptScreen} options={{ headerShown: false }} />
      </>
    }
    </Stack.Navigator>
  );
}



export default RootStack;
