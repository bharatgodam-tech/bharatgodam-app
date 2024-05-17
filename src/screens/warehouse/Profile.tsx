import { StyleSheet, Text, View,TouchableOpacity} from 'react-native'
import React from 'react'
import NavBar from '../../components/NavBar'
import { useNavigation,NavigationProp } from '@react-navigation/native';

export default function Profile() {
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>
            Profile
        </Text>
      </View>
      <View style={styles.basicInfoContainer}>
        <View style={styles.photoContainer}>
            <View style={styles.cameraIconContainer}>
            </View>
        </View>
        <View style={styles.basicDetailsContainer}>
        <Text style={styles.headerText}>Users Name</Text>
        <Text style={styles.detailsMail}>username@gmail.com</Text>
        <Text style={styles.detailsNumber}>+91 8123456789</Text>
        </View>
        <TouchableOpacity style={styles.editButton}>
            <Text style={styles.detailsMail}>Edit profile</Text>
        </TouchableOpacity>
      </View>
      <NavBar variant="user" current="Profile" navigation={navigation} />
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1
    },
    header:{
        width:"100%",
        height:"8%",
        justifyContent:"flex-end",
        alignItems:"center"
    },
    headerText:{
        color:"black",
        fontFamily:"Poppins-SemiBold",
        fontSize:20
    },
    basicInfoContainer:{
        width:"100%",
        height:"15%",
        justifyContent:"space-between",
        alignItems:"center",
        padding:"3%",
        borderWidth:1,
        borderColor:"black",
        flexDirection:"row",
        
    },
    photoContainer:{
        width:"25%",
        aspectRatio:1,
        backgroundColor:"black",
        borderRadius:100,
        alignItems:"center",
        justifyContent:"flex-end"
    },
    cameraIconContainer:{
        width:"25%",
        aspectRatio:1,
        backgroundColor:"white",
        borderRadius:100,
        zIndex:1,
        position:"absolute",
        bottom:-8,

    },
    basicDetailsContainer:{
        
    },
    detailsNumber:{
        color:"black",
        fontFamily:"NotoSeriff-Regular"
    },
    detailsMail:{
        color:"#545554",
        fontFamily:"NotoSeriff-Regular"
    },
    editButton:{
        flexDirection:"row"
    },
    
})