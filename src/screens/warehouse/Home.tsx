import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useRef, useState } from 'react'
import HomeHeader from '../../components/HomeHeader'
import CustomButton from '../../components/CustomButton'

const { width, height } = Dimensions.get('window')
const Home = () => {
    const [isClicked, setIsClicked] = useState<boolean | undefined>(false);
    const [SelectedCommodity, setSelectedCommodity] = useState<string>('');

    const Commodities = [
        { commodity: 'Bajra', code: 'BJ1', iso: 'BJF1' },
        { commodity: 'Wheat', code: 'WH1', iso: 'WHF1' },
        { commodity: 'Ajwain', code: 'AJ1', iso: 'AJF1' },
        { commodity: 'Rice', code: 'RC1', iso: 'RCF1' },
        { commodity: 'Jowar', code: 'JW1', iso: 'JWF1' },
        { commodity: 'Bajra', code: 'BJ1', iso: 'BJF1' },
        { commodity: 'Wheat', code: 'WH1', iso: 'WHF1' },
        { commodity: 'Ajwain', code: 'AJ1', iso: 'AJF1' },
        { commodity: 'Rice', code: 'RC1', iso: 'RCF1' },
        { commodity: 'Jowar', code: 'JW1', iso: 'JWF1' },
    ]

    return (
        <View style={styles.container}>
            <HomeHeader />

            <ScrollView scrollEnabled={!isClicked}>
                <View style={styles.content}>
                    <View style={styles.SearchContainer}>
                        <Text style={{ fontWeight: '400', fontSize: 14, lineHeight: 21, fontFamily: 'Noto Serif' }}>Look for the available warehouses in 30 km radius</Text>
                        <View style={{ borderWidth: 0.5, width: '100%', borderRadius: 8, height: '7%', justifyContent: 'center' }}><Text>Location</Text></View>
                        <View style={{ width: '100%', height: '7%', justifyContent: 'space-between', flexDirection: 'row' }}>
                            <View style={{ width: '48%', borderWidth: 0.5, height: '100%', borderRadius: 8, justifyContent: 'center' }}><Text>Start date</Text></View>
                            <View style={{ width: '48%', borderWidth: 0.5, height: '100%', borderRadius: 8, justifyContent: 'center' }}><Text>End date</Text></View>
                        </View>

                        <TouchableOpacity style={{ borderWidth: 0.5, width: '100%', borderRadius: 8, height: '7%', justifyContent: 'center' }} onPress={() => setIsClicked(!isClicked)}>
                            <Text style={{ fontWeight: '600' }}>
                                {SelectedCommodity == '' ? 'Select Country' : SelectedCommodity}
                            </Text>
                        </TouchableOpacity>
                        {isClicked ? <ScrollView showsVerticalScrollIndicator={false} style={styles.commodityScrollView}>
                            {Commodities.map((item, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={{ width: '100%', borderRadius: 8, height: 31, marginVertical: 9, justifyContent: 'center' }}
                                    onPress={() => {
                                        setSelectedCommodity(item.commodity);
                                        setIsClicked(!isClicked)
                                    }}>
                                    <Text style={{ fontWeight: 'bold', paddingLeft: 20 }}>{item.commodity}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView> : <></>}
                        <View style={{ width: '100%', height: '7%', justifyContent: 'space-between', flexDirection: 'row' }}>
                            <View style={{ width: '60%', borderWidth: 0.5, height: '100%', borderRadius: 8, justifyContent: 'center' }}><Text>Weight</Text></View>
                            <View style={{ width: '35%', borderWidth: 0.5, height: '100%', borderRadius: 8, justifyContent: 'center' }}><Text>Unit</Text></View>
                        </View>
                        <View style={{ width: '100%', height: '7%', justifyContent: 'space-between', flexDirection: 'row' }}>
                            <View style={{ width: '60%', borderWidth: 0.5, height: '100%', borderRadius: 8, justifyContent: 'center' }}><Text>No. of bags</Text></View>
                            <View style={{ width: '35%', borderWidth: 0.5, height: '100%', borderRadius: 8, justifyContent: 'center' }}><Text>Bag size</Text></View>
                        </View>
                        <CustomButton role='iButton' text='Search' txtcolor='#FFFFFF' bgcolor='#0C447D' borderColor='#0C447D' />

                        <View style={styles.ExploreContainer}>

                        </View>
                    </View>
                </View>
            </ScrollView>

        </View>
    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
    },
    content: {
        margin: '4.5%',
        flex: 1,
        width: '91.5%',
        height: height,
        // backgroundColor: 'blue',
        justifyContent: 'space-between'
    },
    SearchContainer: {
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        height: '110%',
        // backgroundColor: 'purple'
    },
    ExploreContainer: {
        width: '100%',
        height: '42%',
        backgroundColor: 'purple'
    },
    commodityScrollView: {
        backgroundColor: 'white',
        width: '100%',
        zIndex: 1,
        position: 'absolute',
        top: '32%',
        // left: '5%',
        height: 443,
        borderWidth: 0.5,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 5, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    }
})