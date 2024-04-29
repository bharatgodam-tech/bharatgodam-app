import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { RadioButton } from 'react-native-paper';
import HeaderComponent from '../../components/Header';
import PhoneInput from '../../components/PhoneInput';
import { NavigationProp, useNavigation } from '@react-navigation/native';

const Register = () => {
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();
    const [checked, setChecked] = React.useState('');
    const [btnColor,setBtncolor] = useState<string>('gray');
  return (
    <View style={{flex:1,backgroundColor:'white'}}>
        <HeaderComponent title='Finish Creating Account'/>
        <View style={{margin:"3%",borderWidth:1,borderRadius:7}}>
            <TextInput
            style={{padding:"2%"}}
            placeholder='First Name'
            />
           <View style={{borderWidth:1,width:"100%"}}></View>
            <TextInput
            style={{padding:"2%"}} 
            placeholder='Last Name'
            />
        </View>
        <PhoneInput/>
        <View style={{padding:"2%"}}>
            <Text style={{fontWeight:"bold",fontSize:15}}>Select a profession</Text>
        </View>
        <View style={{flexDirection:"row",alignItems:"center"}}>
            <RadioButton
            value='Farmer/FPO/Trader'
            status={ checked === 'Farmer/FPO/Trader' ? 'checked' : 'unchecked' }
        onPress={() => setChecked('Farmer/FPO/Trader')}
            />
            <Text style={{fontSize:18,fontWeight:"600"}}>Farmer/FPO/Trader</Text>
        </View>
        <View style={{flexDirection:"row",alignItems:"center"}}>
            <RadioButton
            value='Warehouse Owner/WSP'
            status={ checked === 'Warehouse Owner/WSP' ? 'checked' : 'unchecked' }
        onPress={() => setChecked('Warehouse Owner/WSP')}
            />
            <Text style={{fontSize:18,fontWeight:"600"}}>Warehouse Owner/WSP</Text>
        </View>
        <View style={{flexDirection:"row",alignItems:"center"}}>
            <RadioButton
            value='Pledge'
            status={ checked === 'Pledge' ? 'checked' : 'unchecked' }
        onPress={() => setChecked('Pledge')}
            />
            <Text style={{fontSize:18,fontWeight:"600"}}>Pledge</Text>
        </View>
        <View style={{padding:10}}>
        <TouchableOpacity onPress={()=>{
            navigation.navigate('SelectRole',{})
            
        }} style={{backgroundColor:"#0C447D",paddingVertical:10,borderRadius:10,marginTop:"5%"}}>
          <Text style={{color:"white",textAlign:"center",fontSize:22,fontWeight:"bold"}}>Register</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default Register