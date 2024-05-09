import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native-gesture-handler'


const SearchResult = () => {
    const data = [
        { warehouseName: 'Janko warehouse', warehouseLocation: 'Araria, Bihar', availableCapacity: '788.00 MT', price: '₹0.3', bagSize: '/25 kg bag/day', transportCharge: '+₹5/km transport charge' },
        { warehouseName: 'Janko warehouse', warehouseLocation: 'Araria, Bihar', availableCapacity: '788.00 MT', price: '₹0.3', bagSize: '/25 kg bag/day', transportCharge: '+₹5/km transport charge' },
        { warehouseName: 'Janko warehouse', warehouseLocation: 'Araria, Bihar', availableCapacity: '788.00 MT', price: '₹0.3', bagSize: '/25 kg bag/day', transportCharge: '+₹5/km transport charge' },
    ]

    return (
        <View>
            <View>
                <View style={{ borderWidth: 1, width: '90%', marginHorizontal: '5%' }}>
                    <Text>Maharashtra, Mumbai</Text>
                    <Text>27 Apr, Tues</Text>
                </View>
            </View>
            <View style={{ flexDirection: 'row', width: '90%', marginHorizontal: '5%' }}>
                <View style={{ borderWidth: 1, flexDirection: 'row', width: '30%' }}>
                    <Text></Text>
                </View>
                <View style={{ borderWidth: 1, flexDirection: 'row', width: '27%', marginLeft: '6.11%' }}>
                    <Text></Text>
                </View>
                <View style={{ borderWidth: 1, flexDirection: 'row', width: '31%', marginLeft: '6.11%' }}>
                    <Text></Text>
                </View>
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ textAlign: 'center', width: 222, justifyContent: 'center', alignItems: 'center' }}>Showing warehouses in Maharashtra</Text>
            </View>
            <View style={{ margin: 16 }}>
                <ScrollView>
                    {data.map((item, index) => (
                        <View key={index} style={{ width: 328, height: 332, borderRadius: 8, backgroundColor: '#FFFFFF', marginBottom: 16 }}>
                            <View style={{ width: 328, height: 172, backgroundColor: 'brown', borderTopLeftRadius: 8, borderTopRightRadius: 8 }}></View>
                            <TouchableOpacity >
                                <View style={{ position: 'absolute', top: 10 }}><Text>{item.warehouseName}</Text></View>
                                <View style={{ position: 'absolute', top: 30 }}><Text>{item.warehouseLocation}</Text></View>
                                <View style={{ position: 'absolute', top: 50 }}><Text>{item.availableCapacity}</Text></View>
                                <View style={{ position: 'absolute', top: 70, right: 0, flexDirection: 'row' }}><Text>{item.price}</Text><Text>{item.bagSize}</Text></View>
                                <View style={{ position: 'absolute', top: 90, right: 0 }}><Text>{item.transportCharge}</Text></View>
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

const styles = StyleSheet.create({})