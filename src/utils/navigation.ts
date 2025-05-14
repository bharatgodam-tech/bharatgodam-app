import { createNavigationContainerRef } from '@react-navigation/native';
import { RootStackParamList } from '../types/navigationTypes';

export const navigationRef = createNavigationContainerRef<RootStackParamList>();



export function reset(name: keyof RootStackParamList) {
  if (navigationRef.isReady()) {
    navigationRef.reset({
      index: 0,
      routes: [{ name }],
    });
  }
}