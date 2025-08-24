import { Image, StyleSheet, Text, View } from 'react-native';
import { Gray, PrimaryColor } from '../../../Styles/Colors/Primary';
import { MenuItem } from '../../type/shop/inputInformationOfShopType';
import { PaymentDetail } from '../../type/MyUsing';
import { TextButton } from '../Buttons/TextButton';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';


type RenderItemType = {
  index: string,
  menu?: MenuItem | undefined,
  shopInfo?: PaymentDetail | undefined,
}


export function MenuOrPaymentDetailRenderItem({index, menu, shopInfo}: RenderItemType) {
  const gotoOrderDetail = () => {
    
  };

  const gotoInquiry = () => {

  };


  return (
    <View key={index} style={styles.container}>
      {shopInfo && <Image style={styles.image} source={{ uri: shopInfo.shopImage }}/>}
      {menu && <Image style={styles.image} source={{ uri: menu.image }}/>}
      <View style={styles.textContainer}>
        {shopInfo &&
          <>
            <Text style={styles.payReserveDayText}>
              {shopInfo.payDate.toString()} 결제 | {shopInfo.reservationDate.toString()} 예약
            </Text>
            <Text style={styles.boldText}>{shopInfo.shopName}</Text>
            <Text style={styles.boldText}>{shopInfo.price.toLocaleString()}원</Text>
            <View style={{flexDirection: 'row', justifyContent: 'space-between',}}>
              <View style={{flexDirection: 'row', alignItems: 'flex-start'}}>
                <TextButton
                  title="주문상세"
                  onPress={gotoOrderDetail}
                  textStyle={{
                    titleSize: 14,
                    titleColor: PrimaryColor.PRIMARY,
                  }} />
                <MaterialIcons name="chevron-right" size={20} color={PrimaryColor.PRIMARY} />
              </View>
              <View style={{flexDirection: 'row', alignItems: 'flex-start'}}>
                <TextButton
                  title={`${shopInfo.shopName} 문의`}
                  onPress={gotoInquiry}
                  textStyle={{
                    titleSize: 14,
                    titleColor: Gray.GRAY4,
                  }} />
                <MaterialIcons name="chevron-right" size={20} color={Gray.GRAY4} />
              </View>


            </View>
          </>
        }
        {menu &&
          <>
            <Text style={styles.boldText}>{menu.name}</Text>
            <Text
              numberOfLines={1}
              ellipsizeMode="middle"
              style={styles.menuDescripText}
              >{menu.description}
            </Text>
            <Text style={styles.boldText}>{menu.price.toLocaleString()}원</Text>
          </>
        }
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  image: {
    width: 84,
    height: 84,
    borderRadius: 15,
    marginRight: 16,
  },
  textContainer: {
    justifyContent: 'space-between',
    flex: 1,
  },
  boldText: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  menuDescripText: {
    color: Gray.GRAY5,
  },
  payReserveDayText: {
    color: Gray.GRAY4,
    fontSize: 12,
  },
});


