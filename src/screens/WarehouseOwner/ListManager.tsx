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
import { useEffect, useState } from "react";
import { warehouseApi } from "../../service/api";
import { Manager } from "../../types/entities";

type ListScreenProps = NativeStackScreenProps<
    RootStackParamList,
    'ListManager'
>;

const staticManagers: Manager[] = [
    { _id: "1", firstName: "Alice", lastName: "Johnson" },
    { _id: "2", firstName: "Ritesh", lastName: "Smith" },
    { _id: "3", firstName: "Charlie", lastName: "Brown" },
    { _id: "4", firstName: "David", lastName: "Williams" },
    { _id: "5", firstName: "Emma", lastName: "Davis" },
  ];


  

const ListManager: React.FC<ListScreenProps> = ({ navigation, route }) => {
    const [checked, setChecked] = useState('');
    const [managers,setManagers] = useState<Manager[]>(staticManagers)
    const { warehouse } = route.params

    const getManagers = async () => {
        try {
          const response = await warehouseApi.getWarehouseManagerbyOwner();
          console.log("API Managers:", response);
    
          if (response && Array.isArray(response)) {
            setManagers([...staticManagers, ...response]);
          }
        } catch (error) {
          console.error("Error fetching managers:", error);
        }
      };
      
      const assignManager = async () => {
        try {
          console.log(checked);
          
          const response = await warehouseApi.assignWarehouseManager(warehouse?._id||'',checked);
          if (response) {
            console.log("Manager data : ",response.data);
          }
          navigation.navigate('Warehouse');
        } catch (error: any) {
          console.error(error);
        }
      };


    useEffect(() => {
        getManagers();
      }, []);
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
                            status={checked === manager._id ? 'checked' : 'unchecked'}
                            onPress={() => setChecked(manager._id)}
                        />
                        <Text style={styles.radioButtonText}>{manager.firstName}</Text>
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
                    navigation.navigate('Add Manager');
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
                    onPress={assignManager}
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
