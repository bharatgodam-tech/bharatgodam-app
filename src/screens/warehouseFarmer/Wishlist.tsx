import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View,
    ViewStyle,
} from 'react-native';
import React, { useCallback, useState } from 'react';
import { TouchableOpacity } from 'react-native-gesture-handler';
import textStyles from '../../components/textStyles';
import Location from '../../assets/Location';
import Back from '../../assets/Back';
import Dropdown from '../../assets/Dropdown';
import ArrowSwap from '../../assets/ArrowSwap';
import Filter from '../../assets/Filter';
import Edit from '../../assets/Edit';
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import { RootStackParamList } from '../../types/navigationTypes';
import { Warehouse } from '../../types/entities';
import { NavigationData } from './SearchWarehouse';
import Layout from '../../layouts/layout';
//   import HeartIcon from '../../assets/add-fav';
import HeartIcon from '../../assets/add-fav';
import Star from '../../assets/Star';
import HeaderComponent from '../../components/Header';

type SearchScreenProps = NativeStackScreenProps<
    RootStackParamList,
    'Wishlist'
>;

const warehouses = [
    {
        warehouse_name: "Central Storage Hub",
        main_photo: ["https://example.com/image1.jpg"],
        locality_area: "Industrial Area",
        city: "New York",
        remainingCapacity: 150,
        Commodity: [
            {
                name: "Rice",
                weight: 20,
            },
        ],
    },
    {
        warehouse_name: "East Side Depot",
        main_photo: ["https://example.com/image2.jpg"],
        locality_area: "East District",
        city: "Los Angeles",
        remainingCapacity: 75,
        Commodity: [
            {
                name: "Wheat",
                weight: 25,
            },
        ],
    },
    {
        warehouse_name: "West Coast Storage",
        main_photo: ["https://example.com/image3.jpg"],
        locality_area: "Westport",
        city: "San Francisco",
        remainingCapacity: 100,
        Commodity: [
            {
                name: "Corn",
                weight: 30,
            },
        ],
    },
    {
        warehouse_name: "Northern Supplies",
        main_photo: ["https://example.com/image4.jpg"],
        locality_area: "North End",
        city: "Chicago",
        remainingCapacity: 200,
        Commodity: [
            {
                name: "Soybean",
                weight: 15,
            },
        ],
    },
];



const Wishlist: React.FC<SearchScreenProps> = ({ navigation }) => {
    return (
        <Layout>
            <HeaderComponent title="Wishlist" />
            <ScrollView showsVerticalScrollIndicator={false} style={styles.container} contentContainerStyle={{
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                {warehouses && warehouses.length > 0 ? (
                    warehouses.map((item, index) => {
                        // console.log('Warehouses :', warehouses);
                        const firstCommodity = item.Commodity[0];
                        return (
                            <View key={index} style={styles.warehouseCard}>
                                <View style={styles.warehouseImageContainer}>
                                    <Image
                                        source={{ uri: item.main_photo[0] }}
                                        style={styles.warehouseImage}
                                    />
                                    <View style={styles.addToFavIcon}>
                                        <TouchableOpacity>
                                            <HeartIcon />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                                <TouchableOpacity
                                    key={index + 1}
                                    onPress={() => {
                                        console.log('Hello world')
                                    }}
                                    style={styles.warehouseDetailsContainer}>
                                    <View style={styles.titleContainer}>
                                        <Text
                                            style={[textStyles.headingH6_5, { color: 'black' }]}>
                                            {item.warehouse_name}
                                        </Text>
                                        <View style={styles.ratingContainer}>
                                            <Star height={16} width={16} />
                                            <Text>{3.5}</Text>
                                        </View>
                                    </View>
                                    <View style={styles.locationContainer}>
                                        <View style={{ padding: 5 }}>
                                            <Location />
                                        </View>
                                        <Text
                                            style={[
                                                textStyles.bodyB3,
                                                { color: 'black', marginLeft: 6 },
                                            ]}>{`${item.locality_area},\n${item.city},`}</Text>
                                    </View>
                                    <View>
                                        <Text style={textStyles.bodyB4}>
                                            {item.remainingCapacity}MT Available capacity
                                        </Text>
                                    </View>
                                    <View style={{ alignItems: 'flex-end' }}>
                                        
                                        <View>
                                            <Text style={textStyles.bodyB4}>
                                                {'+₹ 5/km transport charge'}
                                            </Text>
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            </View>
                        );
                    })
                ) : (
                    <View>
                        <Text style={styles.noWarehouse}>
                            No Warehouse found in your Area
                        </Text>
                    </View>
                )}
            </ScrollView>
        </Layout>
    );
};

export default Wishlist;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F7F7',
        width: '95%',
        marginLeft:'2.5%'

    },
    headerContainer: {
        borderWidth: 1,
        borderRadius: 8,
        borderColor: '#707371',
        justifyContent: 'space-between',
        width: '90%',
        marginHorizontal: '5%',
        margin: 16,
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
    },
    filtersContainer: {
        flexDirection: 'row',
        width: '90%',
        marginHorizontal: '5%',
        marginBottom: 24,
        justifyContent: 'space-between',
    },
    sortBy: {
        borderWidth: 1,
        height: 32,
        alignItems: 'center',
        justifyContent: 'space-evenly',
        borderRadius: 8,
        borderColor: '#707371',
        flexDirection: 'row',
        width: 100,
        // marginRight: 70,
    },
    filters: {
        borderWidth: 1,
        height: 32,
        justifyContent: 'space-evenly',
        alignItems: 'center',
        borderRadius: 8,
        borderColor: '#707371',
        flexDirection: 'row',
        width: 88,
        marginLeft: 20,
    },
    ratings: {
        borderWidth: 1,
        height: 32,
        alignItems: 'center',
        borderRadius: 8,
        borderColor: '#707371',
        flexDirection: 'row',
        width: 100,
        marginLeft: 20,
        justifyContent: 'space-evenly',
    },
    resultListTitle: {
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 12,
        zIndex: -10,
    },
    warehouseCard: {
        width: '99%',
        height: 'auto',
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        marginBottom: 16,
    },
    warehouseImageContainer: {
        width: '99%',
        height: 200,
        backgroundColor: 'brown',
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },
    warehouseImage: {
        width: '100%',
        height: '100%',
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },
    warehouseDetailsContainer: {
        width: '99%',
        height: 160,
        borderBottomLeftRadius: 8,
        borderBottomRightRadius: 8,
        paddingHorizontal: 8,
        paddingVertical: 12,
        flexDirection: 'column',
        justifyContent: 'space-evenly',
    },
    noWarehouse: {
        textAlign: 'center',
    },
    addToFavIcon: { position: 'absolute', right: 15, top: 15 },
    ratingContainer: { marginLeft: 6, flexDirection: 'row' },
    titleContainer: { flexDirection: 'row' },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
    },
    dropDownOptions: {
        width: '80%',
        justifyContent: 'flex-start',
        marginVertical: 6,
    },
    dropDownText: {
        fontFamily: 'NotoSerif-Regular',
        color: 'black',
        fontSize: 14,
        marginLeft: 16,
    },
    dropDownOptionsContainer: {
        backgroundColor: 'white',
        width: '69%',
        zIndex: 1,
        position: 'absolute',
        top: '110%',
        // height: '500%',
        //right: 0,
        marginRight: 10,
        paddingVertical: 1,
        borderColor: '#989E9A',
        borderWidth: 1,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 5, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
    },
    RatingsContainer: {
        backgroundColor: 'white',
        width: '29%',
        zIndex: 1,
        position: 'absolute',
        top: '110%',
        height: '500%',
        right: '5%',
        marginRight: 10,
        paddingVertical: 1,
        borderColor: '#989E9A',
        borderWidth: 1,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 5, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
    },
});