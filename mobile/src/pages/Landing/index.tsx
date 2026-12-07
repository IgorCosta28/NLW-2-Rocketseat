import React, { useEffect, useState } from 'react';
import {View , Image, Text,TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {RectButton} from 'react-native-gesture-handler';

import landingImg from "../../assets/images/landing.png";
import studyIcon from "../../assets/images/icons/study.png";
import giveClassesIcon from "../../assets/images/icons/give-classes.png";
import heartIcon from "../../assets/images/icons/heart.png";

import styles from './style';
import api from '../../services/app';

function Landing (){

    const {navigate} = useNavigation();

    const [ totalConnection,setTotalConnetion ] =  useState(0);

    useEffect(()=>{
       api.get('connections').then((res)=>{
        const {total} = res.data;
        setTotalConnetion(total);
       })
    },[])

    function handleNavigateToGiveClasssesPages(){
        navigate('GiveClasses');
    }

    function handleNavigateToStudyPages(){
        navigate('Study');
    }

    const {
        container,
        banner,
        title,
        button,
        buttonPrimary,
        buttonSecondary,
        buttonText,
        totalConnections,
        buttonContainer
    } = styles;

    return (
        <View style={container} >
            <Image source={landingImg} style={banner} />

            <Text style={title} >
                Seja Bem-Vindo,{"\n"}
                <Text style={styles.titleBold} >
                    O que deseja fazer?
                </Text>
            </Text>

            <View style={buttonContainer}>
                <RectButton 
                style={[button , buttonPrimary]}
                onPress={handleNavigateToStudyPages}
                >
                    <Image source={studyIcon}/>
                    <Text style={buttonText} >Estudar</Text>
                </RectButton>

                <RectButton 
                    style={[button, buttonSecondary]}
                    onPress={handleNavigateToGiveClasssesPages}
                >
                    <Image source={giveClassesIcon}/>
                    <Text style={buttonText} >Dar Aulas</Text>
                </RectButton>
            </View>
            
            <Text style={totalConnections} >
                Total de {totalConnection} Conexões já realizadas {" "}
                <Image source={heartIcon} />
            </Text>

        </View>
    );
}

export default Landing;