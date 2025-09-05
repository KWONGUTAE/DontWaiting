import { StyleSheet, TextInput, View } from 'react-native';
import { Gray, PrimaryColor } from '../../../Styles/Colors/Primary';
import Octicons from 'react-native-vector-icons/Octicons';
import { useState } from 'react';
import { IconButton } from '../Buttons/IconButton';


export function SearchInput ({}) {
  const [value, setValue] = useState('');

  return (
      <View style={[styles.searchInputContainer]}>
        <Octicons name="search" size={24} color={PrimaryColor.PRIMARY} style={styles.searchIcon}/>
        <TextInput
          value={value}
          onChangeText={(text) => setValue(text)}
          style={styles.searchInput}
        />
        <IconButton
          IconName="close-circle"
          iconSize={24}
          block={false}
          color={Gray.GRAY5}
          onPress={() => setValue('')}
          style={styles.xButton}
        />
      </View>
  );
}

const styles = StyleSheet.create({
  searchInputContainer: {
    height: 60,
    borderWidth: 2,
    borderRadius: 999,
    borderColor: PrimaryColor.PRIMARY,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchInput: {
    height: 50,
    flex: 1,
    marginHorizontal: 16,
  },
  xButton: {
    paddingRight: 20,
  },
  searchIcon: {
    paddingLeft: 20,
  },
});
