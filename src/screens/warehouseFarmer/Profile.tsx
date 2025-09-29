import React, {ReactNode, useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  ActivityIndicator,
  Animated,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
  Linking,
} from 'react-native';
import {NativeStackScreenProps} from 'react-native-screens/lib/typescript/native-stack/types';
import {useSelector} from 'react-redux';
import Aadhar from '../../assets/Aadhar';
import Camera from '../../assets/Camera';
import Edit from '../../assets/Edit';
import GST from '../../assets/GST';
import PAN from '../../assets/PAN';
import Profiles from '../../assets/Profile';
import CustomText from '../../components/Customtext';
import NavBar from '../../components/NavBar';
import CameraModal, {
  NotVerified,
  Verified,
} from '../../components/ProfileComponents';
import {RootState} from '../../redux/store';
import {authApi} from '../../service/api';
import {User} from '../../types/entities';
import {RootStackParamList} from '../../types/navigationTypes';
import HeaderComponent from '../../components/Header';
import { translateCity, translateState } from '../../utils/locationTranslations';

type ProfileProps = NativeStackScreenProps<RootStackParamList, 'Profile'>;

type Documents = [string, string, ReactNode, string | null];

export const Profile: React.FC<ProfileProps> = ({navigation}) => {
  const [user, setUser] = useState<Partial<User>>({});
  const [status, setStatus] = useState(true);
  const [loading, setLoading] = useState(true);
  const [documents, setDocuments] = useState<Documents[]>([]);
  const role = useSelector((state: RootState) => state.user.role);
  const variant = useSelector((state: RootState) => state.user.role);
  const [camera, setCamera] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const {t, i18n} = useTranslation();

  const fetchUser = async () => {
    setLoading(true);
    try {
      const response = await authApi.getUserProfile();
      if (response) {
        setUser(response);
        setStatus(response.isKycDone);



        const formatSizeFromUrl = async (url) => {
          try {
            const response = await fetch(url, { method: 'HEAD' });
            const contentLength = response.headers.get('content-length');

            if (!contentLength) return 'Size not available';

            const mb = parseInt(contentLength, 10) / 1024 / 1024;
            return `${mb.toFixed(2)} MB`;
          } catch (error) {
            console.error('Error fetching file size:', error);
            return 'Error fetching size';
          }
        };

        const formatSize = (url) => {
          console.log(url);
          return formatSizeFromUrl(url).then(size => size);
        };



        const newDocuments: Documents[] = [];

        const aadharSize = response.kyc?.aadharcard ? await formatSize(response.kyc?.aadharcard) : 'Not Uploaded';
        const panSize = response.kyc?.pancard ? await formatSize(response.kyc?.pancard) : 'Not Uploaded';
        const gstSize = response.kyc?.gst ? await formatSize(response.kyc?.gst) : 'Not Uploaded';

        newDocuments.push([
          t('aadhar'),
          aadharSize,
          <Aadhar />,
          response.kyc?.aadharcard || null,
        ]);

        newDocuments.push([
          t('pan'),
          panSize,
          <PAN />,
          response.kyc?.pancard || null,
        ]);

        if (variant === 'user') {
          newDocuments.push([
            t('goodService'),
            gstSize,
            <GST />,
            response.kyc?.gst || null,
          ]);
        } else {
          newDocuments.push([
            t('agreement'),
            gstSize,
            <GST />,
            response.kyc?.gst || null,
          ]);
        }

        setDocuments(newDocuments);
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    if (user.profilePicture) {
      fetchUser();
    }
  }, [user.profilePicture]);

  const handleUploadComplete = () => {
    setCamera(false);
    fetchUser();
  };

  const handleImagePress = () => {
    setModalVisible(true);
    Animated.spring(scaleAnim, {toValue: 1, useNativeDriver: true}).start();
  };

  const closeModal = () => {
    Animated.timing(scaleAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setModalVisible(false));
  };

  const formatPhoneNumber = (phone: string | undefined) => {
    if (!phone) return '';
    
    // Remove any leading + or 91 duplicates
    let cleanedPhone = phone.replace(/^\+?91/, '');
    
    // If it still starts with 91, remove it again (for cases like 91918140960748)
    if (cleanedPhone.startsWith('91')) {
      cleanedPhone = cleanedPhone.substring(2);
    }
    
    // Format as 91 XXXXXXXX
    return `91 ${cleanedPhone}`;
  };

  const handleCamera = () => setCamera(!camera);

  const openDocument = async (fileUrl) => {
    console.log(fileUrl)

    try {
      await Linking.openURL(fileUrl);
    } catch (error) {
      console.error('Error opening file:', error);
    }
  };

  const renderDocuments = (item: Documents) => (
    <Pressable
      onPress={() => openDocument(item[3])}
      style={styles.documentOptionContainer}
      disabled={!item[3]}
    >
      <View style={[styles.documentOptionPhotoContainer, { backgroundColor: '#F7F7F7', justifyContent: 'center', alignItems: 'center' }]}>
        {item[2]}
      </View>
      <View style={styles.documentOptionDetailsContainer}>
        <Text style={styles.addressHeaderText}>{item[0]}</Text>
        <Text style={styles.documentSize}>{item[1]}</Text>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      {loading && (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      )}
      <HeaderComponent title="Profile" backgroundColor="#F2F2F2" />
      <ScrollView>
        <View style={styles.basicInfoContainer}>
          <View style={styles.photoContainer}>
            {user.profilePicture ? (
              <TouchableOpacity onPress={handleImagePress}>
                <Image source={{ uri: user.profilePicture }} style={styles.photo} />
              </TouchableOpacity>
            ) : (
              <Profiles filled={true} fill={true} color={'#545554'} />
            )}
            <TouchableOpacity style={styles.cameraIconContainer} onPress={handleCamera}>
              <Camera />
            </TouchableOpacity>
          </View>

          <View>
            <Text style={styles.headerText}>{user.firstName}</Text>
            <Text style={styles.detailsMail}>{user.email}</Text>
            <Text style={styles.detailsNumber}>+{formatPhoneNumber(user.phone)}</Text>
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() =>
              navigation.navigate(variant === 'user' ? 'KycFarmer' : 'KycOwner')
            }>
            <Edit />
            <CustomText translationKey={t('Edit_profile')} style={styles.editText} />
          </TouchableOpacity>
        </View>

        <View style={styles.addressContainer}>
          <View style={styles.addressHeaderContiner}>
            <Text style={styles.addressHeaderText}>{t('Address')}</Text>
            <View style={styles.statusContainer}>
              {status ? <Verified /> : <NotVerified />}
            </View>
          </View>
          <Text style={styles.addressText}>{user.Address?.buildingName}</Text>
          <Text style={styles.addressText}>{user.Address?.street}</Text>
          <Text style={styles.addressText}>{t('Near')} {user.Address?.landmark}</Text>
          <Text style={styles.addressText}>
            {translateCity(user.Address?.city || '', i18n.language)} - {user.Address?.pincode}
          </Text>
          <Text style={styles.addressText}>{translateState(user.Address?.state || '', i18n.language)}</Text>
        </View>

        <View style={styles.documentsContainer}>
          <View style={styles.addressHeaderContiner}>
            <Text style={styles.addressHeaderText}>{t('Documents')}</Text>
            <View style={styles.statusContainer}>
              {status ? <Verified /> : <NotVerified />}
            </View>
          </View>
          {documents.map(renderDocuments)}
        </View>

        <Modal visible={camera} transparent={true}>
          <CameraModal exitCallBack={handleUploadComplete} />
        </Modal>

        <Modal
          visible={isModalVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={closeModal}>
          <Pressable style={styles.modalOverlay} onPress={closeModal} />
          <Animated.View style={[styles.modalContent, { transform: [{ scale: scaleAnim }] }]}>
            <Pressable onPress={closeModal}>
              <Image source={{ uri: user.profilePicture }} style={styles.enlargedPhoto} />
            </Pressable>
          </Animated.View>
        </Modal>
      </ScrollView>

      {role !== 'Pledge' && <NavBar current="Profile" />}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loaderContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    zIndex: 1000,
  },
  header: {
    height: '8%',
    width: '100%',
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
    width: 80,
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
    width: '92%',
    height: 180,
    alignSelf: 'center',
    marginTop: '3%',
    borderRadius: 8,
    padding: 16,
    gap: 4,
    marginVertical: 16,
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
  },
  addressText: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
  },
  documentsContainer: {
    backgroundColor: 'white',
    width: '90%',
    height: 315,
    alignSelf: 'center',
    marginVertical: '4%',
    borderRadius: 8,
    padding: 16,
    gap: 8,
  },
  documentOptionContainer: {
    width: '100%',
    height: '28%',
    flexDirection: 'row',
  },
  documentOptionPhotoContainer: {
    width: 72,
    aspectRatio: 1,
    borderRadius: 10,
    backgroundColor: '#F7F7F7',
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
    borderWidth: 5,
    borderColor: '#fff',
  },
  modalCloseArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});