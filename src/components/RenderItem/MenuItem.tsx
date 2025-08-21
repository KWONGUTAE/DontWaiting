import { Image, StyleSheet, Text, View } from 'react-native';
import { Gray } from '../../../Styles/Colors/Primary';
import { MenuItem } from '../../type/shop/inputInformationOfShopType';


type MenuRenderItemType = {
  index: string,
  menu: MenuItem,
}


export function MenuRenderItem({index, menu}: MenuRenderItemType) {
  return (
    <View key={index} style={styles.container}>
      <Image style={styles.image} source={{ uri: menu.image }}/>
      <View style={styles.textContainer}>
        <Text style={styles.boldText}>{menu.name}</Text>
        <Text
          numberOfLines={1}
          ellipsizeMode="middle"
          style={styles.menuDescripText}
          >{menu.description}</Text>
        <Text style={styles.boldText}>{menu.price.toLocaleString()}원</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginTop: 32,
  },
  image: {
    width: 80,
    height: 80,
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
});


