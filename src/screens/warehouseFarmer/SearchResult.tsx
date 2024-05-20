import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import textStyles from '../../components/textStyles'
import Location from '../../assets/Location'
import Back from '../../assets/Back'
import Dropdown from '../../assets/Dropdown'
import ArrowSwap from '../../assets/ArrowSwap'
import Filter from '../../assets/Filter'
import Edit from '../../assets/Edit'


const SearchResult = () => {
    const data = [
        { warehouseName: 'Janko warehouse', warehouseLocation: 'Araria, Bihar', availableCapacity: '788.00 MT', totalCapacity: '988.00 MT', price: '₹0.3', bagSize: '/25 kg bag/day', img: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=oc9omMvCP1CyruQrOc4kl93OnnmNaVMKFReCw6a9OzC256GJEFi3b9d3lOwRtJRKFgzzVUTl8rJeXIuuLS-fBd0R7qqf7zBSUDg8tRp-LX6hs3EJE7LXBXmp4engZXxkaG32ovOXp6nIbr5CjiubKGUT~~nA1If6elwxT14Zob-AnKVVR--A7WuY06~0IRfTQkClYc1oPcwoZvocR9YXvBnEQ-1T~vg2JQ3s1vh4zGWH3wAs6SAodVUZXKPuaH-DXw5igS3jyO1yS9a8ibrjuGEjBHsJpn-WeiFmZTt-O3hMflvobGF4qAzg7XKAZcK9X4R1S-f6UgEYjlOiG8eU-g__', transportCharge: '+₹5/km transport charge' },
        { warehouseName: 'Janko warehouse', warehouseLocation: 'Araria, Bihar', availableCapacity: '788.00 MT', totalCapacity: '988.00 MT', price: '₹0.3', bagSize: '/25 kg bag/day', img: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=oc9omMvCP1CyruQrOc4kl93OnnmNaVMKFReCw6a9OzC256GJEFi3b9d3lOwRtJRKFgzzVUTl8rJeXIuuLS-fBd0R7qqf7zBSUDg8tRp-LX6hs3EJE7LXBXmp4engZXxkaG32ovOXp6nIbr5CjiubKGUT~~nA1If6elwxT14Zob-AnKVVR--A7WuY06~0IRfTQkClYc1oPcwoZvocR9YXvBnEQ-1T~vg2JQ3s1vh4zGWH3wAs6SAodVUZXKPuaH-DXw5igS3jyO1yS9a8ibrjuGEjBHsJpn-WeiFmZTt-O3hMflvobGF4qAzg7XKAZcK9X4R1S-f6UgEYjlOiG8eU-g__', transportCharge: '+₹5/km transport charge' },
        { warehouseName: 'Janko warehouse', warehouseLocation: 'Araria, Bihar', availableCapacity: '788.00 MT', totalCapacity: '988.00 MT', price: '₹0.3', bagSize: '/25 kg bag/day', img: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=oc9omMvCP1CyruQrOc4kl93OnnmNaVMKFReCw6a9OzC256GJEFi3b9d3lOwRtJRKFgzzVUTl8rJeXIuuLS-fBd0R7qqf7zBSUDg8tRp-LX6hs3EJE7LXBXmp4engZXxkaG32ovOXp6nIbr5CjiubKGUT~~nA1If6elwxT14Zob-AnKVVR--A7WuY06~0IRfTQkClYc1oPcwoZvocR9YXvBnEQ-1T~vg2JQ3s1vh4zGWH3wAs6SAodVUZXKPuaH-DXw5igS3jyO1yS9a8ibrjuGEjBHsJpn-WeiFmZTt-O3hMflvobGF4qAzg7XKAZcK9X4R1S-f6UgEYjlOiG8eU-g__', transportCharge: '+₹5/km transport charge' },
    ]

    const navigation = useNavigation<NavigationProp<Record<string, object>>>();

    return (
        <View style={styles.container}>
            <View style={{ borderWidth: 1, borderRadius: 8, borderColor: '#707371', justifyContent: 'space-between', width: '90%', marginHorizontal: '5%', margin: 16, height: 56, flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity style={{ marginLeft: 20, marginRight: 8 }} onPress={() => navigation.goBack()}>
                        <Back />
                    </TouchableOpacity>
                    <View>
                        <Text style={[textStyles.headingH8, { color: 'black' }]}>Maharashtra, Mumbai</Text>
                        <Text style={textStyles.bodyB4}>27 Apr, Tues</Text>
                    </View>
                </View>
                <TouchableOpacity style={{ marginRight: 8, }} onPress={() => navigation.goBack()}>
                    <Edit />
                    <Text style={textStyles.bodyB4}>Edit</Text>
                </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row', width: '90%', marginHorizontal: '5%', marginBottom: 24 }}>
                <TouchableOpacity style={{ borderWidth: 1, height: 32, alignItems: 'center', justifyContent: 'space-evenly', borderRadius: 8, borderColor: '#707371', flexDirection: 'row', width: 96, }}>
                    <Text style={[textStyles.uiText, { lineHeight: 20 }]}>Sort by</Text>
                    <View>
                        <ArrowSwap />
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Filter', {})} style={{ borderWidth: 1, height: 32, justifyContent: 'space-evenly', alignItems: 'center', borderRadius: 8, borderColor: '#707371', flexDirection: 'row', width: 88, marginLeft: 20 }}>
                    <Text style={[textStyles.uiText, { lineHeight: 20 }]}>Filters</Text>
                    <View>
                        <Filter />
                    </View>
                </TouchableOpacity>
                <TouchableOpacity style={{ borderWidth: 1, height: 32, alignItems: 'center', borderRadius: 8, borderColor: '#707371', flexDirection: 'row', width: 100, marginLeft: 20, justifyContent: 'space-evenly' }}>
                    <Text style={[textStyles.uiText, { lineHeight: 20 }]}>Ratings</Text>
                    <View>
                        <Dropdown />
                    </View>
                </TouchableOpacity>
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                <Text style={[textStyles.headingH6, { color: 'black' }]}>Showing warehouses in Maharashtra</Text>
            </View>
            <View style={{ padding: 16, height: '76.5%' }}>
                <ScrollView>
                    {data.map((item, index) => (
                        <View key={index} style={{ width: 328, height: 'auto', borderRadius: 8, backgroundColor: '#FFFFFF', marginBottom: 16 }}>
                            <View style={{ width: 328, height: 172, backgroundColor: 'brown', borderTopLeftRadius: 8, borderTopRightRadius: 8 }}>
                                <Image source={{ uri: item.img }} style={{ width: '100%', height: '100%' }}></Image>
                            </View>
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