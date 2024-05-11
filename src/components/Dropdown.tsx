import { StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native'
import React, { useState } from 'react'

const Dropdown = ({ items, mappingFunction }) => {
    const [isClicked, setIsClicked] = useState<boolean | undefined>(false);
    const [selectedItem, setSelectedItem] = useState<any>(null);

    return (
        <View style={{ height: 'auto' }}>
            <TouchableOpacity style={{ width: '100%', borderRadius: 8, height: 55, justifyContent: 'center' }} onPress={() => { setIsClicked(!isClicked) }}>
                <Text style={{ fontWeight: '600' }}>
                    {selectedItem === null ? 'Select' : mappingFunction(selectedItem)}
                </Text>
            </TouchableOpacity>
            {isClicked ? <ScrollView showsVerticalScrollIndicator={false} style={styles.ScrollView}>
                {items.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        style={{ width: '100%', borderRadius: 8, height: 50, justifyContent: 'center' }}
                        onPress={() => {
                            setSelectedItem(item);
                            setIsClicked(false);
                        }}>
                        <Text style={{ fontWeight: 'bold', paddingLeft: 20 }}>{mappingFunction(item)}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView> : null}
        </View>
    )
}

export default Dropdown

const styles = StyleSheet.create({
    ScrollView: {
        backgroundColor: 'white',
        width: '100%',
        zIndex: 2,
        position: 'absolute',
        top: '110%',
        // left: '5%',
        height: 'auto',
        borderWidth: 0.5,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 5, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
})
