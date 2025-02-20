import { StyleSheet, Text, View, TouchableOpacity, Modal,Image, Pressable, SafeAreaView } from 'react-native';
import React, { ReactNode, useEffect, useRef, useState } from 'react';
import NavBar from '../../components/NavBar';
import {
  Verified,
  NotVerified,
} from '../../components/ProfileComponents';
import CameraModal from '../../components/ProfileComponents';
import Camera from '../../assets/Camera';
import Edit from '../../assets/Edit';
import Aadhar from '../../assets/Aadhar';
import PAN from '../../assets/PAN';
import GST from '../../assets/GST';
import Profiles from '../../assets/Profile';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import { RootStackParamList } from '../../types/navigationTypes';
import { authApi } from '../../service/api';
import { User } from '../../types/entities';
import { Animated } from 'react-native';
import { useTranslation } from 'react-i18next';
import CustomText from '../../components/Customtext';

type ProfileProps = NativeStackScreenProps<RootStackParamList, 'Profile'>;

type Documents = [string, string, ReactNode];
export const Profile: React.FC<ProfileProps> = ({ navigation }) => {

  const [user, setUser] = useState<Partial<User>>({});
  const [status,setStatus] = useState(true)
  const role = useSelector((state : RootState) => state.user.role);
  const variant = useSelector((state: RootState) => state.user.role);
  const [camera, setCamera] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const scaleAnim = useRef(new Animated.Value(0)).current;

  const handleImagePress = () => {
    setModalVisible(true);
    Animated.spring(scaleAnim, {
      toValue: 1, // Fully scaled when modal opens
      useNativeDriver: true,
    }).start();
  };

  // Function to close the modal with shrink animation
  const closeModal = () => {
    Animated.timing(scaleAnim, {
      toValue: 0, // Shrink down when closing
      duration: 300, // Duration of the shrinking animation
      useNativeDriver: true,
    }).start(() => {
      setModalVisible(false); // Close modal after animation finishes
    });
  };

  const fetchUser = async () => {
    const response = await authApi.getUserProfile();
    console.log(response)
    setUser(response);
    setStatus(response.isKycDone);
  }
  //console.log("Token : ", token);

  const handleUploadComplete = () => {
    handleCamera(); 
    fetchUser();
  };



  useEffect(() => {
    fetchUser();
    console.log("User : ", user);
  }, [])

  const handleCamera = () => {
    setCamera(!camera);
  };
  const documents: Documents[] = [
    ['Aadhar Card', '2 MB', <Aadhar />],
    ['PAN Card', '2 MB', <PAN />],
  ];
  variant==='user'?documents.push(
    ['Goods and Service task (GST)', '4 MB', <GST/>],
  ):documents.push(
    ['7/12 Agreement', '4 MB', <GST/>],
  )
  
  const renderDocuments = (item: Documents, user: Partial<User>) => {
    return (
      <View style={styles.documentOptionContainer}>
        <View style={styles.documentOptionPhotoContainer}>{item[2]}</View>
        <View style={styles.documentOptionDetailsContainer}>
          <Text style={styles.addressHeaderText}>{item[0]}</Text>
          <Text style={styles.documentSize}>{item[1]}</Text>
        </View>
      </View>
    );
  };

  const {t} = useTranslation();
  
  console.log('user')
  console.log(user)

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>{t("Profile")}</Text>
      </View>
      <View style={styles.basicInfoContainer}>
        <View style={styles.photoContainer}>
          {user.profilePicture
            ? <TouchableOpacity onPress={handleImagePress}><Image source={{ uri: user.profilePicture }} style={styles.photo}/></TouchableOpacity> : <Profiles filled={true} fill={true} color={'#545554'} />}
          <TouchableOpacity
            style={styles.cameraIconContainer}
            onPress={handleCamera}>
            <Camera />
          </TouchableOpacity>
        </View>
        <View>
          <Text style={styles.headerText}>{user.firstName}</Text>
          <Text style={styles.detailsMail}>{user.email}</Text>
          <Text style={styles.detailsNumber}>+91 {user.phone}</Text>
        </View>
        <TouchableOpacity style={styles.editButton} onPress={()=>{
          if(variant==='user'){
          navigation.navigate('KycFarmer')
          }else{
            navigation.navigate('KycOwner')
          }
        }}>
          <Edit />
          <CustomText translationKey='Edit profile' style={styles.editText}/>
        </TouchableOpacity>
      </View>
      <View style={styles.addressContainer}>
        <View style={styles.addressHeaderContiner}>
          <Text style={styles.addressHeaderText}>{t("Address")}</Text>
          <View style={styles.statusContainer}>
            {status ? <Verified /> : <NotVerified />}
          </View>
        </View>
        <Text style={styles.addressText}>{user.Address?.buildingName}</Text>
        <Text style={styles.addressText}>{user.Address?.street}</Text>
        <Text style={styles.addressText}>Near{user.Address?.landmark}</Text>
        <Text style={styles.addressText}>{user.Address?.city} - {user.Address?.pincode}</Text>
        <Text style={styles.addressText}>{user.Address?.state}</Text>
      </View>
      <View style={styles.documentsContainer}>
        <View style={styles.addressHeaderContiner}>
          <Text style={styles.addressHeaderText}>Documents</Text>
          <View style={styles.statusContainer}>
            {status ? <Verified /> : <NotVerified />}
          </View>
        </View>
        {documents.map(item => renderDocuments(item, user))}
      </View>
      {role!=='Pledge'&&<NavBar current="Profile" />}
      <Modal visible={camera} transparent={true}>
        <CameraModal exitCallBack={handleUploadComplete} />
      </Modal>
      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={closeModal}>
        <View style={styles.modalContainer}>
          {/* <TouchableOpacity style={styles.modalCloseArea} onPress={closeModal}>
            <Image source={{ uri: user.profilePicture }} style={styles.enlargedPhoto} />
          </TouchableOpacity> */}
          <Pressable style={styles.modalOverlay} onPress={closeModal}>
            {/* Empty pressable background to capture touches outside the modal */}
          </Pressable>

          {/* Centered image inside the modal */}
          <Animated.View style={[styles.modalContent, { transform: [{ scale: scaleAnim }] }]}>
            <Image source={{ uri: user.profilePicture }} style={styles.enlargedPhoto} />
          </Animated.View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};



const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    width: '100%',
    // height: '8%',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  headerText: {
    color: 'black',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
  },
  basicInfoContainer: {
    width: '100%',
    height: '15%',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '3%',
    flexDirection: 'row',
  },
  photoContainer: {
    width: '25%',
    aspectRatio: 1,
    backgroundColor: 'rgba(0,0,0,.2)',
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photo: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: 'rgba(0,0,0,.2)',
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraIconContainer: {
    width: '25%',
    aspectRatio: 1,
    backgroundColor: 'white',
    borderRadius: 100,
    zIndex: 1,
    position: 'absolute',
    bottom: -10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailsNumber: {
    color: 'black',
    fontFamily: 'NotoSeriff-Regular',
  },
  detailsMail: {
    color: '#545554',
    fontFamily: 'NotoSeriff-Regular',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editText: {
    color: '#545554',
    fontFamily: 'NotoSeriff-Regular',
    marginLeft: '2%',
  },
  addressContainer: {
    backgroundColor: 'white',
    width: '90%',
    height: '27%',
    alignSelf: 'center',
    marginTop: '3%',
    borderRadius: 8,
    padding: '5%',
  },
  addressHeaderContiner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statusContainer: {
    flexDirection: 'row',
  },
  addressHeaderText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#1C1C1C',
    marginBottom: '2.5%',
  },
  addressText: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    marginBottom: '2.2%',
  },
  documentsContainer: {
    backgroundColor: 'white',
    width: '90%',
    height: '35%',
    alignSelf: 'center',
    marginVertical: '4%',
    borderRadius: 8,
    padding: '5%',
  },
  documentOptionContainer: {
    width: '100%',
    height: '28%',
    marginBottom: '2%',
    flexDirection: 'row',
  },
  documentOptionPhotoContainer: {
    width: '25%',
    height: '100%',
    borderRadius: 10,
  },
  documentOptionDetailsContainer: {
    marginLeft: '5%',
    justifyContent: 'center',
  },
  documentSize: {
    fontFamily: 'Noto-Serif-Regular',
    color: '#707371',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    //backgroundColor: 'rgba(0, 0, 0, 0.8)', // Semi-transparent background
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)', // Semi-transparent background
  },
  modalContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  enlargedPhoto: {
    width: 300, // Larger size for modal image
    height: 300,
    borderRadius: 150,
    borderWidth:5,
    borderColor: '#fff'
  },
  modalCloseArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
