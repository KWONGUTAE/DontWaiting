import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { PrimaryColor } from '../../../Styles/Colors/Primary';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface props {
    back?: boolean;
    right?: boolean;
    title?: string;
    rightButtonText?: string;
    style?: {
        titleSize?: number;
        titleColor?: string;
        rightButtonTextSize?: number;
        rightButtonTextColor?: string;
    };
    onPress?: {
        back?: any;
        right?: any;
    };
}

export const TopButtons = ({back, right, title, rightButtonText, style, onPress }: props) => {
return (
    <View style={styles.block}>
        <TouchableOpacity
            style={[
                styles.backButton,
            ]}
            onPress={onPress?.back}
        >
            <Icon name="arrow-back-ios" size={24} color={back ? PrimaryColor.BLACK : PrimaryColor.WHITE} />
        </TouchableOpacity>
        <Text>
            {title}
        </Text>
            <TouchableOpacity
                style={[
                    styles.rightButton,
                ]}
                onPress={onPress?.right}
            >
                <Text
                    style={[
                        styles.title,
                        right && {color: PrimaryColor.PRIMARY},
                        style?.titleSize ? { fontSize: style.titleSize } : null,
                        style?.titleColor ? { color: style.titleColor } : null,
                    ]}
                >
                    {rightButtonText}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    block: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        height: 50,
        paddingHorizontal: 16,
    },
    backButton: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    rightButton: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: PrimaryColor.WHITE,
    },
});


