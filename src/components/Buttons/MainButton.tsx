import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { PrimaryColor } from '../../../Styles/Colors/Primary';
import { Dimensions } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { FontWeight } from '../../../Styles/text';

const screenWidth = Dimensions.get('window').width;

interface props {
    title?: string;
    style?: {
        backgroundColor?: string;
        marginBottom?: number;
        marginTop?: number;
        parentPadding?: number;
        borderWidth?: number;
        borderColor?: string;
    };
    textStyle?: {
      titleSize?: number;
      titleColor?: string;
      fontWeight?: FontWeight;
    },
    icon?: {
      size: number;
      name: string;
      color: string;
    }
    onPress?: any;
}

export const MainButton = ({ title, style, textStyle, icon, onPress }: props) => {
    return (
      <TouchableOpacity
        style={[
            styles.block,
            {width: screenWidth - 2 * (style?.parentPadding ?? 16)},
            style?.borderColor ? { borderColor: style.borderColor } : null,
            style?.borderWidth ? { borderWidth: style.borderWidth } : null,
            style?.backgroundColor ? { backgroundColor: style.backgroundColor } : null,
            style?.marginTop ? { marginTop: style.marginTop } : null,
            style?.marginBottom ? { marginBottom: style.marginBottom } : null,
        ]}
        onPress={onPress}
      >
        {icon &&
          <MaterialIcons name={icon.name} size={icon.size} color={icon.color}/>
        }
        <Text
          style={[
            styles.title,
            textStyle?.fontWeight ? { fontWeight: textStyle.fontWeight } : null,
            textStyle?.titleSize ? { fontSize: textStyle.titleSize } : null,
            textStyle?.titleColor ? { color: textStyle.titleColor } : null,
          ]}
        >
          {title}
        </Text>
      </TouchableOpacity>
    );
  };

const styles = StyleSheet.create({
    block: {
        height: 55,
        width: screenWidth - (16 * 2),
        borderRadius: 20,
        backgroundColor: PrimaryColor.PRIMARY,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: PrimaryColor.WHITE,
    },
});


