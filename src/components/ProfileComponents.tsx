import { StyleSheet, Text, View,TouchableOpacity } from 'react-native'
import React,{ReactNode} from 'react'
import CheckMark from '../assets/CheckMark';
import Cross from '../assets/Cross';
import TakePhoto from '../assets/TakePhoto';
import Gallery from '../assets/Gallery';
import Delete from '../assets/Delete';

type Camera = [
    string,
    string,
    ReactNode
]
export const Verified = () => {
    return(
        <>
            <View style={styles.statusIconVerfiedContainer}>
                <CheckMark color={"white"}/>
            </View>
            <Text style={styles.statusIconVerfiedText}>verified</Text>
            </>
    )
  }
export const NotVerified = () => {
    return (
        <>
            <View style={styles.statusIconNotVerfiedContainer}>
            <Cross color={"white"}/>
            </View>
            <Text style={styles.statusIconNotVerfiedText}>Not verified</Text>
            </>
    )
  }
  const cameraOptions:Camera[] = [
    ["Gallery","Choose a existing photo",<Gallery/>],
    ["Camera","Take a picture",<TakePhoto/>],
    ["Delete","Delete the existing photo",<Delete/>]
  ]
interface CameraModalProps{
    exitCallBack:() => void
}
export const CameraModal = (props:CameraModalProps) => {
    return(
        <View style={styles.cameraContainer}> 
            <View style={styles.cameraOptionContainer}>
                <TouchableOpacity style={styles.cameraHeader} onPress={props.exitCallBack}> 
                    <Cross />
                </TouchableOpacity>
                <Text style={styles.cameraHeaderText}>Select profile photo</Text>
                {cameraOptions.map(item => (
                    <TouchableOpacity style={styles.cameraOption}>
                        {item[2]}
                        <View>
                            <Text style={styles.cameraOptionText}>{item[0]}</Text>
                            <Text style={styles.cameraOptionDesc}>{item[1]}</Text>
                        </View>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    )
  }

const styles = StyleSheet.create({
    statusIconVerfiedContainer:{
        width:24,
        aspectRatio:1,
        borderRadius:100,
        backgroundColor:"#00A241",
        marginRight:"5%",
        justifyContent:"center",
        alignItems:"center"
    },
    statusIconVerfiedText:{
        color:"#00A241",
        fontFamily:"Poppins-SemiBold"
    },
    statusIconNotVerfiedContainer:{
        width:24,
        aspectRatio:1,
        borderRadius:100,
        backgroundColor:"#CC0000",
        marginRight:"5%",
        justifyContent:"center",
        alignItems:"center"
    },
    statusIconNotVerfiedText:{
        color:"#CC0000",
        fontFamily:"Poppins-SemiBold"
    },
    cameraContainer:{
        flex:1,
        backgroundColor:"rgba(0,0,0,0.4)",
        justifyContent:"center",
        alignItems:"center"
    },
    cameraOptionContainer:{
        width:"90%",
        height:"43%",
        borderRadius:10,
        backgroundColor:"white",
        alignItems:"center",
        justifyContent:"center"
    },
    cameraHeader:{
        width:"100%",
        alignItems:"flex-end",
        justifyContent:"flex-end",
        paddingRight:"8%"
       
    },
    cameraHeaderText:{
        
        color:"black",
        fontFamily:"Poppins-SemiBold",
        fontSize:20,
    
    },
    cameraOption:{
        flexDirection:"row",
        height:"23%",
        width:"65%",
        alignItems:"center",
    
    },
    cameraOptionText:{
        fontFamily:"Poppins-SemiBold",
        color:"black",
        marginLeft:"4%"
    },
    cameraOptionDesc:{
        color:"#545554",
        fontFamily:"NotoSerif-Regular",
        marginLeft:"4%"
    }
})


