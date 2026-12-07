import { StatusBar } from 'expo-status-bar';
import React from 'react';
import AppLoading from 'expo-app-loading';
//import {useFonts} from 'expo-font'
import {Archivo_400Regular,Archivo_700Bold,useFonts} from '@expo-google-fonts/archivo';
import {Poppins_400Regular,Poppins_600SemiBold} from '@expo-google-fonts/poppins';

import AppStack from './src/routes/AppStack';

export default function App() {

  //retorn true quando carregadas, caso nao,false
  // let [fontsLoaded] = useFonts({
  //   'Archivo_400Regular':require('./src/assets/fonts/Archivo-Regular.ttf'),
  //   'Archivo_700Bold':require('./src/assets/fonts/Archivo-Bold.ttf') ,
  //   'Poppins_400Regular':require('./src/assets/fonts/Poppins-Regular.ttf'),
  //   'Poppins_600SemiBold':require('./src/assets/fonts/Poppins-SemiBold.ttf')
  // })


  let [fontsLoaded] = useFonts({
    Archivo_400Regular,
    Archivo_700Bold ,
    Poppins_400Regular,
    Poppins_600SemiBold
  })

  if(!fontsLoaded){
    return <AppLoading/>;
  }else {
    return (
      <>
         <AppStack/>
         <StatusBar style="light" />
      </>
     );
  }
}


