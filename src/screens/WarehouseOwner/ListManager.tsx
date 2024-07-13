import { StyleSheet, View } from "react-native"
import HeaderComponent from "../../components/Header"
import { NativeStackScreenProps } from "react-native-screens/lib/typescript/native-stack/types";
import { RootStackParamList } from "../../types/navigationTypes";
import { ScrollView, TouchableOpacity } from "react-native-gesture-handler";
import Plus from "../../assets/Plus";
import { Text } from "react-native";
import textStyles from "../../components/textStyles";
import { RadioButton } from "react-native-paper";
import CustomButton from "../../components/CustomButton";
import { useState } from "react";

type ListScreenProps = NativeStackScreenProps<
    RootStackParamList,
    'ListManager'
>;

const managers = [
    { id: 1, name: "Alice Johnson" },
    { id: 2, name: "Ritesh Smith" },
    { id: 3, name: "Charlie Brown" },
    { id: 4, name: "David Williams" },
    { id: 5, name: "Emma Davis" },
    { id: 6, name: "Fiona Clark" },
    { id: 7, name: "George Harris" },
    { id: 8, name: "Hannah Lewis" },
    { id: 9, name: "Ian Walker" },
    { id: 10, name: "Julia Scott" }
];


const ListManager: React.FC<ListScreenProps> = ({ navigation, route }) => {
    const [checked, setChecked] = useState('');
    const { warehouse } = route.params
    return (
        <View style={{ flex: 1, backgroundColor: '#ffffff', gap: 4 }}>
            <View style={{
                marginTop: 25
            }}>
                <HeaderComponent title="List of managers" />
            </View>


            <Text
                style={[textStyles.bodyBoldB3, {
                    marginLeft: 20, color: 'black', marginBottom: 10
                }]}>
                Select a manager from the following list
            </Text>

            <ScrollView style={styles.radioButtonsContainer}>
                {managers.map((manager) => (
                    <View style={styles.radioButton}>
                        <RadioButton
                            value={manager.name}
                            status={checked === manager.name ? 'checked' : 'unchecked'}
                            onPress={() => setChecked(manager.name)}
                        />
                        <Text style={styles.radioButtonText}>{manager.name}</Text>
                    </View>
                ))}
            </ScrollView>

            <TouchableOpacity
                style={{
                    gap: 4,
                    padding: 4,
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
                onPress={() => {
                    navigation.navigate('editManager', {
                        warehouse: warehouse
                    });
                }}>
                <Plus color={'#0C447D'} props={undefined} />
                <Text
                    style={[textStyles.buttonTextUnderline]}>
                    Add manager
                </Text>
            </TouchableOpacity>

            <View style={styles.buttonContainer}>
                <CustomButton
                    role='iButton'
                    text='Select a manager'
                    txtcolor='#FFFFFF'
                    bgcolor='#0C447D'
                    borderColor='#0C447D'
                    onPress={() => {
                        navigation.navigate('Warehouse');
                    }}
                    disabled={checked === ""}
                />
            </View>


        </View>
    )
}

const styles = StyleSheet.create({
    radioButtonsContainer: {
        padding: '1.5%',
        marginLeft: 10
    },
    radioButton: {
        flexDirection: "row",
        alignItems: "center",
    },
    radioButtonText: {
        fontSize: 16,
        fontWeight: "500",
        color: '#1C1C1C',
        marginLeft: 5
    },
    buttonContainer: {
        padding: 10,
        paddingTop: 15,
        marginBottom: 20,
        justifyContent: 'center',
        alignItems: 'center'
    },
});

export default ListManager
