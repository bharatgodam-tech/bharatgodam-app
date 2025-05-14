import { check, request, openSettings, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { Alert, Platform } from 'react-native';

export const requestPermissionsImp = async () => {
  const cameraPermission = Platform.select({
    ios: PERMISSIONS.IOS.CAMERA,
    android: PERMISSIONS.ANDROID.CAMERA,
  });

  const libraryPermission = Platform.select({
    ios: PERMISSIONS.IOS.PHOTO_LIBRARY,
    android: PERMISSIONS.ANDROID.READ_MEDIA_IMAGES, // for Android 13+
  });

  const cameraStatus = await check(!cameraPermission)
  const libraryStatus = await check(!libraryPermission)

  const handleBlocked = () => {
    Alert.alert(
      'Permissions Required',
      'Please enable camera and photo library permissions in settings.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Open Settings',
          onPress: () => openSettings(),
        },
      ]
    );
  };

  if (cameraStatus === RESULTS.BLOCKED || libraryStatus === RESULTS.BLOCKED) {
    handleBlocked();
    return false;
  }

  if (cameraStatus !== RESULTS.GRANTED) {
    const camReq = await request(!cameraPermission);
    if (camReq === RESULTS.BLOCKED) {
      handleBlocked();
      return false;
    }
  }

  if (libraryStatus !== RESULTS.GRANTED) {
    const libReq = await request(!libraryPermission);
    if (libReq === RESULTS.BLOCKED) {
      handleBlocked();
      return false;
    }
  }

  return true;
};
