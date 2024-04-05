import React from 'react';
import { View, StyleSheet, Dimensions, Image, Text, TextStyle, Touchable, TouchableOpacity } from 'react-native';
import Arrow from '../assets/Arrow';
import { NavigationProp, useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

interface CustomComponentProps {
    top: number;
    imageUrl: any;
    text: string;
    navigate: string;
}

const LoginBtn: React.FC<CustomComponentProps> = ({ top, imageUrl, text, navigate }) => {
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();

    return (
        <TouchableOpacity style={[styles.container, { top, }]} onPress={() => { navigation.navigate({ name: navigate, params: {} }) }}>
            <View style={[styles.box]}>
                <Image source={imageUrl} style={styles.image} />
                <Text style={styles.text}>{text}</Text>
            </View>
            <Arrow />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        width: width * 0.9,
        height: height * 0.12,
        position: 'absolute',
        left: '5%',
        paddingVertical: '4%',
        paddingHorizontal: '4%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#909090',
        opacity: 1,
    },
    box: {
        // position: 'absolute',
        // width: width * 0.5,
        // left: '5%',
        // paddingVertical: '3%', 
        // paddingHorizontal: '3%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // borderRadius: 8,
        // borderWidth: 1,
        // borderColor: '#909090',
        // opacity: 1,
    },
    image: {
        width: 68,
        height: 60,
        // borderRadius: 25,
    },
    text: {
        marginLeft: '5%',
        fontFamily: 'Poppins',
        fontSize: 16,
        fontWeight: 'bold',
        lineHeight: 19.2,
        textAlign: 'center',
        color: '#626262',
    } as TextStyle,
});

export default LoginBtn;
