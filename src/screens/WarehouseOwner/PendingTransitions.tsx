import { StyleSheet, Text, View, ScrollView } from 'react-native';
import React from 'react';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';
import ButtonWithAutoWidth from '../../components/ButtonWithAutoWidth';
import { NavigationProp, useNavigation } from '@react-navigation/native';

const PendingTransitions = () => {
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();

    const pendingTransition = [
        {
            "Deposit id": "6789",
            "Deposit date": "21 July 2024",
            "Warehouse name": "Janco warehouse",
            "Commodity": "Wheat",
            "Total weight": "5.5 MT",
            "Total amount": "₹ 36550"
        },
        {
            "Deposit id": "6790",
            "Deposit date": "22 July 2024",
            "Warehouse name": "Another warehouse",
            "Commodity": "Corn",
            "Total weight": "3.2 MT",
            "Total amount": "₹ 28500"
        },
    ];

    return (
        <View style={styles.container}>
            <HeaderComponent title={'Pending transitions'} />
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.instructionText}>
                    The deposit is complete, proceed with the grading process.
                </Text>
                {pendingTransition.map((item, index) => (
                    <View key={index} style={styles.transitionCard}>
                        <View style={styles.cardContent}>
                            {Object.entries(item).map(([key, value]) => (
                                <View key={key} style={styles.row}>
                                    <View style={styles.labelContainer}>
                                        <Text style={styles.labelText}>{key}</Text>
                                    </View>
                                    <View style={styles.valueContainer}>
                                        <Text style={styles.valueText}>{value}</Text>
                                    </View>
                                </View>
                            ))}
                        </View>
                        <View style={styles.buttonContainer}>
                            <ButtonWithAutoWidth
                                role="iButton"
                                text="Grading"
                                borderColor="#0C447D"
                                bgcolor="#0C447D"
                                txtcolor="#FFFFFF"
                                onPress={() => {
                                    navigation.navigate('Grading', {});
                                }}
                            />
                        </View>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F7F7',
    },
    content: {
        paddingHorizontal: 14.5,
        paddingBottom: 16, // Extra padding at the bottom for better scrolling experience
    },
    instructionText: {
        ...textStyles.bodyB3,
        color: '#1C1C1C',
        textAlign: 'left',
        marginBottom: 16, // Add margin to create space below the text
    },
    transitionCard: {
        padding: 24,
        gap: 24,
        marginBottom: 16,
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        alignItems: 'center',
    },
    cardContent: {
        gap: 12,
    },
    row: {
        flexDirection: 'row',
        gap: 24,
    },
    labelContainer: {
        width: 128,
        height: 24,
        paddingVertical: 4,
    },
    labelText: {
        ...textStyles.bodyTable,
        color: '#1C1C1C',
        textAlign: 'left',
    },
    valueContainer: {
        width: 128,
        height: 24,
        paddingVertical: 4,
    },
    valueText: {
        ...textStyles.headingH8,
        color: '#1C1C1C',
    },
    buttonContainer: {
        width: 152,
    },
});

export default PendingTransitions;
