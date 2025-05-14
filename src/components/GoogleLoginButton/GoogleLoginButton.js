import React, { useState } from 'react'
import CustomButton from '../CustomButton'
import Google from '../../assets/Google';
import { GoogleSigninButton, GoogleSignin, isErrorWithCode, isSuccessResponse } from '@react-native-google-signin/google-signin';
import { Alert } from 'react-native'

export default function GoogleLoginButton() {

   const [loading, setLoading] = useState(false)

   const signIn = async () => {
      try {
         await GoogleSignin.hasPlayServices();
         const response = await GoogleSignin.signIn();
         console.log('[response]', response);
         if (isSuccessResponse(response)) {
            const token = response?.data?.idToken
            handleLogin(token)
         } else {
            // sign in was cancelled by user
         }
      } catch (error) {
         if (isErrorWithCode(error)) {
            console.log('[error]', error);
            switch (error.code) {
               case statusCodes.IN_PROGRESS:
                  // operation (eg. sign in) already in progress
                  break;
               case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
                  // Android only, play services not available or outdated
                  break;
               default:
               // some other error happened
            }
         } else {
            // an error that's not related to google sign in occurred
         }
      }
   }

   const handleLogin = async (idToken) => {
      const body = {
         token: idToken,
      }
      console.log('body', body);
      // setLoading(true)
      // const { res, err } = await loginWithGoogle(body)
      // setLoading(false)
      // if (err) {
      //    console.log('[googleLogin-err]', err);
      //    if (err.response.data.message) {
      //       Alert.alert(err.response.data.message);
      //    }
      // } else {
      //    console.log('[googleLogin-response]', res);
      // }
      
   }

   return (
      <CustomButton
         role='iButton'
         text='   Google'
         borderColor='#0A3664'
         txtcolor='#1C1C1C'
         component={() => <Google />}
         onPress={signIn}
      />
   )
}
