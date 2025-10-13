import React, {ReactNode, useEffect, useRef, useState, useMemo, useCallback} from 'react';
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
  RefreshControl,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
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

type ProfileProps = NativeStackScreenProps<RootStackParamList, 'Profile'>;

type Documents = [string, string, ReactNode];

export const Profile: React.FC<ProfileProps> = ({navigation}) => {
  const [user, setUser] = useState<Partial<User>>({});
  const [status, setStatus] = useState(true);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [cachedUser, setCachedUser] = useState<Partial<User> | null>(null);
  const role = useSelector((state: RootState) => state.user.role);
  const variant = useSelector((state: RootState) => state.user.role);
  const [camera, setCamera] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const {t} = useTranslation();

  const CACHE_KEY = 'user_profile_cache';
  const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  const saveToCache = async (userData: Partial<User>) => {
    try {
      const cacheData = {
        data: userData,
        timestamp: Date.now(),
      };
      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
    } catch (error) {
      console.error('Error saving to cache:', error);
    }
  };

  const getFromCache = async (): Promise<Partial<User> | null> => {
    try {
      const cached = await AsyncStorage.getItem(CACHE_KEY);
      if (cached) {
        const cacheData = JSON.parse(cached);
        const now = Date.now();
        if (now - cacheData.timestamp < CACHE_DURATION) {
          return cacheData.data;
        } else {
          // Cache expired, remove it
          await AsyncStorage.removeItem(CACHE_KEY);
        }
      }
      return null;
    } catch (error) {
      console.error('Error reading from cache:', error);
      return null;
    }
  };

  const fetchUser = useCallback(async (forceRefresh = false) => {
    if (!forceRefresh) {
      // Try to load from cache first
      const cachedData = await getFromCache();
      if (cachedData) {
        setUser(cachedData);
        setStatus(cachedData.isKycDone || false);
        setCachedUser(cachedData);
        setLoading(false);
        return;
      }
    }

    setLoading(true);
    try {
      const response = await authApi.getUserProfile();
      if (response) {
        setUser(response);
        setStatus(response.isKycDone);
        setCachedUser(response);
        // Save to cache
        await saveToCache(response);
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
      // If API fails and we have cached data, use it
      if (cachedUser && !forceRefresh) {
        setUser(cachedUser);
        setStatus(cachedUser.isKycDone || false);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [cachedUser]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchUser(true);
  }, [fetchUser]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  useEffect(() => {
    if (user.profilePicture && user.profilePicture !== cachedUser?.profilePicture) {
      // Only refetch if profile picture actually changed
      fetchUser(true);
    }
  }, [user.profilePicture, cachedUser?.profilePicture, fetchUser]);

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

  const SkeletonLoader = () => (
    <View style={styles.skeletonContainer}>
      <View style={styles.skeletonHeader}>
        <View style={styles.skeletonAvatar} />
        <View style={styles.skeletonTextBlock}>
          <View style={styles.skeletonText} />
          <View style={styles.skeletonTextSmall} />
          <View style={styles.skeletonTextSmall} />
        </View>
      </View>
      <View style={styles.skeletonCard}>
        <View style={styles.skeletonTitle} />
        <View style={styles.skeletonText} />
        <View style={styles.skeletonText} />
        <View style={styles.skeletonText} />
        <View style={styles.skeletonText} />
      </View>
      <View style={styles.skeletonCard}>
        <View style={styles.skeletonTitle} />
        <View style={styles.skeletonDocument} />
        <View style={styles.skeletonDocument} />
        <View style={styles.skeletonDocument} />
      </View>
    </View>
  );

  const handleCamera = () => setCamera(!camera);

  const documents: Documents[] = useMemo(() => {
    const baseDocs: Documents[] = [
      [`${t('aadhar')}`, '2 MB', <Aadhar />],
      [`${t('pan')}`, '2 MB', <PAN />],
    ];

    if (variant === 'user') {
      baseDocs.push([`${t('goodService')}`, '4 MB', <GST />]);
    } else {
      baseDocs.push([`${t('agreement')}`, '4 MB', <GST />]);
    }

    return baseDocs;
  }, [variant, t]);

  const renderDocuments = (item: Documents) => (
    <Pressable onPress={closeModal} style={styles.documentOptionContainer}>
      <View style={styles.documentOptionPhotoContainer}>{item[2]}</View>
      <View style={styles.documentOptionDetailsContainer}>
        <Text style={styles.addressHeaderText}>{item[0]}</Text>
        <Text style={styles.documentSize}>{item[1]}</Text>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      {loading && !cachedUser ? (
        <SkeletonLoader />
      ) : (
        <>
          <HeaderComponent title="Profile" />
          <ScrollView
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
          >
        <View style={styles.basicInfoContainer}>
          <View style={styles.photoContainer}>
            {user.profilePicture ? (
              <TouchableOpacity onPress={handleImagePress}>
                <Image
                  source={{uri: user.profilePicture}}
                  style={styles.photo}
                  resizeMode="cover"
                  progressiveRenderingEnabled={true}
                />
              </TouchableOpacity>
            ) : (
              <Profiles filled={true} color={'#545554'} />
            )}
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

          <TouchableOpacity
            style={styles.editButton}
            onPress={() =>
              navigation.navigate(variant === 'user' ? 'KycFarmer' : 'KycOwner')
            }>
            <Edit />
            <CustomText
              translationKey={t('Edit_profile')}
              style={styles.editText}
            />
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
          <Text style={styles.addressText}>
            {t('Near ')}
            {user.Address?.landmark}
          </Text>
          <Text style={styles.addressText}>
            {user.Address?.city} - {user.Address?.pincode}
          </Text>
          <Text style={styles.addressText}>{user.Address?.state}</Text>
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
          <Animated.View
            style={[styles.modalContent, {transform: [{scale: scaleAnim}]}]}>
            <Pressable onPress={closeModal}>
              <Image
                source={{uri: user.profilePicture}}
                style={styles.enlargedPhoto}
                resizeMode="cover"
                progressiveRenderingEnabled={true}
              />
            </Pressable>
          </Animated.View>
        </Modal>
          </ScrollView>

          {role !== 'Pledge' && <NavBar current="Profile" />}
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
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
  skeletonContainer: {
    flex: 1,
    padding: 20,
  },
  skeletonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  skeletonAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E0E0E0',
    marginRight: 15,
  },
  skeletonTextBlock: {
    flex: 1,
  },
  skeletonText: {
    height: 16,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginBottom: 8,
  },
  skeletonTextSmall: {
    height: 12,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginBottom: 6,
    width: '60%',
  },
  skeletonCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  skeletonTitle: {
    height: 18,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginBottom: 12,
    width: '40%',
  },
  skeletonDocument: {
    height: 50,
    backgroundColor: '#E0E0E0',
    borderRadius: 8,
    marginBottom: 8,
  },
});
