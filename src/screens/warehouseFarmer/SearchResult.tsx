import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { TouchableOpacity } from 'react-native-gesture-handler'
import textStyles from '../../components/textStyles'
import Location from '../../assets/Location'
import Back from '../../assets/Back'
import Dropdown from '../../assets/Dropdown'
import ArrowSwap from '../../assets/ArrowSwap'
import Filter from '../../assets/Filter'
import Edit from '../../assets/Edit'
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types'
import { RootStackParamList } from '../../types/navigationTypes'
import { Warehouse } from '../../types/entities'
import { NavigationData } from './SearchWarehouse'

type SearchScreenProps = NativeStackScreenProps<
    RootStackParamList,
    'SearchResult'
>;

const rangeOptions = [
    'Start date',
    'End date',
    'commodity type',
    'Total weight : Low to high',
    'Total weight : High to low',

];
function calculateCostPerBagPerDay(warehouse: Warehouse, bookingdata: NavigationData): number | null {
    const selectedCommodity = warehouse.Commodity.find(commodity => commodity.name === bookingdata.SelectedCommodity);
    if (!selectedCommodity) {
        console.error('Commodity not found in the warehouse');
        return null;
    }
    const bagWeight = parseFloat(bookingdata.SelectedBagsize.split(' ')[0]);
    const pricePerDay = selectedCommodity.price_perday.find(price => parseFloat(price.weight) === bagWeight);
    if (!pricePerDay) {
        console.error('Price per day not found for the selected bag size');
        return null;
    }

    return pricePerDay.price;
}




const filterWarehousesByBagSize = (warehouses: Warehouse[], commodityName: string, desiredBagSize: string): Warehouse[] => {
    return warehouses.filter(warehouse =>
        warehouse.Commodity.some(commodity =>
            commodity.name === commodityName &&
            commodity.price_perday.some(price => price.weight === desiredBagSize.split(' ')[0])
        )
    );
};

const SearchResult: React.FC<SearchScreenProps> = ({ route, navigation }) => {
    const { warehouses, addr, Bookingdata } = route?.params
    const [togglesort, settogglesort] = useState(false)
    const [Rating, setRating] = useState(false)
    //console.log(route?.params);

    const handleSort = (option: string) => {
        console.log(option);

        settogglesort(!togglesort)
    }

    const handleRating = (option: string) => {
        console.log(option);

        settogglesort(false)
        setRating(!Rating)
    }


    const renderDropdownOptions = (option: string) => {
        console.log(option);

        return (
            <TouchableOpacity
                style={styles.dropDownOptions}
                onPress={() => handleSort(option)}>
                <Text style={styles.dropDownText}>{option}</Text>
            </TouchableOpacity>
        );
    };
    
    const renderRatings = (option: string) => {
        console.log(option);

        return (
            <TouchableOpacity
                style={styles.dropDownOptions}
                onPress={() => handleRating(option)}>
                <Text style={styles.dropDownText}>{option}</Text>
            </TouchableOpacity>
        );
    };

    function formatDate(date: Date): string {
        const day = date.getDate();
        const month = date.toLocaleString('en-US', { month: 'short' });
        const weekDay = date.toLocaleString('en-US', { weekday: 'short' });

        return `${day} ${month}, ${weekDay}`;
    }

    const today = new Date;
    const filteredWarehouses = filterWarehousesByBagSize(warehouses, Bookingdata?.SelectedCommodity, Bookingdata?.SelectedBagsize)
    console.log(filteredWarehouses);

    return (
        <View style={styles.container}>
            <View style={{ borderWidth: 1, borderRadius: 8, borderColor: '#707371', justifyContent: 'space-between', width: '90%', marginHorizontal: '5%', margin: 16, height: 56, flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity style={{ marginLeft: 20, marginRight: 8 }} onPress={() => navigation.goBack()}>
                        <Back />
                    </TouchableOpacity>
                    <View>
                        <Text style={[textStyles.headingH8, { color: 'black' }]}>{addr}</Text>
                        <Text style={textStyles.bodyB4}>{formatDate(today)}</Text>
                    </View>
                </View>
                <TouchableOpacity style={{ marginRight: 8, }} onPress={() => navigation.goBack()}>
                    <Edit />
                    <Text style={textStyles.bodyB4}>Edit</Text>
                </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row', width: '90%', marginHorizontal: '5%', marginBottom: 24 }}>
                <TouchableOpacity onPress={() => {
                    settogglesort(!togglesort)
                }} style={{ borderWidth: 1, height: 32, alignItems: 'center', justifyContent: 'space-evenly', borderRadius: 8, borderColor: '#707371', flexDirection: 'row', width: 96, }}>
                    <Text style={[textStyles.uiText, { lineHeight: 20 }]}>Sort by</Text>
                    <View>
                        <ArrowSwap />
                    </View>
                </TouchableOpacity>
                {togglesort && (
                        <View style={[styles.dropDownOptionsContainer]}>
                            {rangeOptions.map(option => renderDropdownOptions(option))}
                        </View>
                    )}
                <TouchableOpacity onPress={() => navigation.navigate('Filter')} style={{ borderWidth: 1, height: 32, justifyContent: 'space-evenly', alignItems: 'center', borderRadius: 8, borderColor: '#707371', flexDirection: 'row', width: 88, marginLeft: 20 }}>
                    <Text style={[textStyles.uiText, { lineHeight: 20 }]}>Filters</Text>
                    <View>
                        <Filter />
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {
                    settogglesort(false)
                    setRating(!Rating)
                }} style={{ borderWidth: 1, height: 32, alignItems: 'center', borderRadius: 8, borderColor: '#707371', flexDirection: 'row', width: 100, marginLeft: 20, justifyContent: 'space-evenly' }}>
                    <Text style={[textStyles.uiText, { lineHeight: 20 }]}>Ratings</Text>
                    <View>
                        <Dropdown />
                    </View>
                </TouchableOpacity>
                {Rating && (
                        <View style={[styles.RatingsContainer]}>
                            {rangeOptions.map((option,index) => renderRatings(`${index + 1} star`))}
                        </View>
                    )}
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                <Text style={[textStyles.headingH6, { color: 'black' }]}>Showing warehouses in {addr?.split(',')[0]}</Text>
            </View>
            <View style={{ padding: 16, height: '76.5%' }}>
                <ScrollView>
                    {warehouses && filteredWarehouses.length > 0 && filteredWarehouses.map((item, index) => {
                        //console.log("Warehouses :", warehouses);



                        return (
                            <View key={index} style={{ width: 328, height: 'auto', borderRadius: 8, backgroundColor: '#FFFFFF', marginBottom: 16 }}>
                                <View style={{ width: 328, height: 172, backgroundColor: 'brown', borderTopLeftRadius: 8, borderTopRightRadius: 8 }}>
                                    <Image source={{ uri: item.main_photo[0] }} style={{ width: '100%', height: '100%', borderTopLeftRadius: 8, borderTopRightRadius: 8 }}></Image>
                                </View>
                                <TouchableOpacity key={index + 1} onPress={() => navigation.navigate('WarehouseDetails', {
                                    warehouse: item,
                                    Bookingdata: Bookingdata,
                                    simmilarWarehouses: filteredWarehouses
                                })} style={{ width: 328, height: 160, borderBottomLeftRadius: 8, borderBottomRightRadius: 8, paddingHorizontal: 8, paddingVertical: 12, flexDirection: 'column', justifyContent: 'space-evenly' }}>
                                    <View><Text style={[textStyles.headingH6_5, { color: 'black' }]}>{item.warehouse_name}</Text></View>
                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}><View style={{ padding: 5, marginRight: 5 }}><Location /></View><Text style={[textStyles.bodyB3, { width: '100%', color: 'black', marginVertical: 10 }]}>{item.city},{'\n'}{item.State || item.locality_area}</Text></View>
                                    <View><Text style={textStyles.bodyB4}>{item.remainingCapacity}MT Available capacity</Text></View>
                                    <View style={{ alignItems: 'flex-end' }}>
                                        <View style={{ flexDirection: 'row', marginBottom: 4 }}><Text style={[textStyles.headingH7, { color: 'black' }]}>₹{Bookingdata && calculateCostPerBagPerDay(item, Bookingdata)}</Text><Text style={[textStyles.bodyB4, { color: 'black' }]}>/{Bookingdata?.SelectedBagsize}/day</Text></View>
                                        <View><Text style={textStyles.bodyB4}>₹{Bookingdata && calculateCostPerBagPerDay(item, Bookingdata)}</Text></View>
                                    </View>
                                </TouchableOpacity>
                            </View>
                        );
                    })}
                </ScrollView>
            </View>
        </View>
    )
}

export default SearchResult;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F7F7',
    },
    dropDownOptions: { width: '80%', justifyContent: 'flex-start',marginVertical:5 },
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
        height: '500%',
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
    RatingsContainer : {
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
