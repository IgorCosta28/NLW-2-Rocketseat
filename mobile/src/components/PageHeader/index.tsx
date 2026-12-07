import { useNavigation } from '@react-navigation/core';
import React,{ ReactNode }from 'react';
import { View,Image,Text } from 'react-native';
import {BorderlessButton} from 'react-native-gesture-handler';//botao sem fundo

import backIcon from '../../assets/images/icons/back.png';
import logoImg from '../../assets/images/logo.png';

import styles from './style';

const {container, topBar,title,header} = styles;

interface PageHeaderPros{
    textTitle:string,
    headerRight?: ReactNode
}


const PageHeader:React.FC<PageHeaderPros> = ({textTitle,children,headerRight}) => {

    const { navigate} = useNavigation();

    function handleGoBack(){
        navigate('Landing')
    }

    return (
        <View style={container}>
            <View style={topBar}>
                <BorderlessButton onPress={handleGoBack}>
                    <Image source={backIcon} resizeMode='contain'/>
                </BorderlessButton>

                <Image source={logoImg} resizeMode='contain'/>
            </View>

            

            <View style={header}>  
                <Text style={title}>{textTitle}</Text>
                {headerRight}
            </View>

            

            {children}
        </View>
    )
}

export default PageHeader;