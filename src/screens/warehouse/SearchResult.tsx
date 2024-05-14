import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import textStyles from '../../components/textStyles'
import Location from '../../assets/Location'


const SearchResult = () => {
    const data = [
        { warehouseName: 'Janko warehouse', warehouseLocation: 'Araria, Bihar', availableCapacity: '788.00 MT', totalCapacity: '988.00 MT', price: '₹0.3', bagSize: '/25 kg bag/day', transportCharge: '+₹5/km transport charge' },
        { warehouseName: 'Janko warehouse', warehouseLocation: 'Araria, Bihar', availableCapacity: '788.00 MT', totalCapacity: '988.00 MT', price: '₹0.3', bagSize: '/25 kg bag/day', transportCharge: '+₹5/km transport charge' },
        { warehouseName: 'Janko warehouse', warehouseLocation: 'Araria, Bihar', availableCapacity: '788.00 MT', totalCapacity: '988.00 MT', price: '₹0.3', bagSize: '/25 kg bag/day', transportCharge: '+₹5/km transport charge' },
    ]

    const navigation = useNavigation<NavigationProp<Record<string, object>>>();

    return (
        <View style={styles.container}>
            <View>
                <View style={{ borderWidth: 1, width: '90%', marginHorizontal: '5%' }}>
                    <Text>Maharashtra, Mumbai</Text>
                    <Text>27 Apr, Tues</Text>
                </View>
            </View>
            <View style={{ flexDirection: 'row', width: '90%', marginHorizontal: '5%', }}>
                <TouchableOpacity style={{ borderWidth: 1, flexDirection: 'row', width: 96 }}>
                    <Text>Sort by</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Filter', {})} style={{ borderWidth: 1, flexDirection: 'row', width: 88, marginLeft: 20 }}>
                    <Text>Filters</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{ borderWidth: 1, flexDirection: 'row', width: 100, marginLeft: 20 }}>
                    <Text>Ratings</Text>
                </TouchableOpacity>
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                <Text style={[textStyles.headingH6, { color: 'black' }]}>Showing warehouses in Maharashtra</Text>
            </View>
            <View style={{ padding: 16, height: '90%' }}>
                <ScrollView>
                    {data.map((item, index) => (
                        <View key={index} style={{ width: 328, height: 332, borderRadius: 8, backgroundColor: '#FFFFFF', marginBottom: 16 }}>
                            <View style={{ width: 328, height: 172, backgroundColor: 'brown', borderTopLeftRadius: 8, borderTopRightRadius: 8 }}></View>
                            <TouchableOpacity onPress={() => navigation.navigate('WarehouseDetails', { WarehouseName: item.warehouseName, warehouseLocation: item.warehouseLocation, availableCapacity: item.availableCapacity, totalCapacity: item.totalCapacity })} style={{ width: 328, height: 160, borderBottomLeftRadius: 8, borderBottomRightRadius: 8, paddingHorizontal: 8, paddingVertical: 12, flexDirection: 'column', justifyContent: 'space-evenly' }}>
                                <View ><Text style={[textStyles.headingH6_5, { color: 'black' }]}>{item.warehouseName}</Text></View>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }} ><View style={{ padding: 5 }}><Location /></View><Text style={[textStyles.bodyB3, { width: 58, color: 'black' }]}>{item.warehouseLocation}</Text></View>
                                <View ><Text style={textStyles.bodyB4}>{item.availableCapacity} Available capacity</Text></View>
                                <View style={{ alignItems: 'flex-end' }}>
                                    <View style={{ flexDirection: 'row', marginBottom: 4 }} ><Text style={[textStyles.headingH7, { color: 'black' }]}>{item.price}</Text><Text style={[textStyles.bodyB4, { color: 'black' }]}>{item.bagSize}</Text></View>
                                    <View ><Text style={textStyles.bodyB4}>{item.transportCharge}</Text></View>
                                </View>
                            </TouchableOpacity>
                        </View>
                    ))

                    }
                </ScrollView>
            </View>
        </View>
    )
}

export default SearchResult

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F7F7'
    },
})