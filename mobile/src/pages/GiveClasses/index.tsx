import React from  'react';
import { View,ImageBackground ,Text} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {RectButton} from 'react-native-gesture-handler';

import ImageBgGiveClasses  from '../../assets/images/give-classes-background.png';
import styles from './style';

function GiveClasses(){

    const {goBack} = useNavigation();

    function handleNavigateBack(){
        goBack();
    }

    const {
        container,
        content,
        title,
        description,
        okButton,
        okbuttonText
    } = styles
 
    return (
        <View style={container}>
            <ImageBackground  
            resizeMode='contain' 
            source={ImageBgGiveClasses} 
            style={content}> 
                <Text style={title}>Que ser um Proff?</Text>
                <Text style={description}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Suscipit facilis harum, dolor perferendis dolorum dicta praesentium corrupti nobis id veniam illo debitis veritatis iste officia! Consectetur, magni. Laborum, illo nulla!</Text>
            </ImageBackground>

            <RectButton style={okButton} onPress={handleNavigateBack} >
                <Text style={okbuttonText} >
                    Tudo Bem
                </Text>
            </RectButton>

        </View>
    )
}

export default GiveClasses;