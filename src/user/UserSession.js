import AsyncStorage from "@react-native-async-storage/async-storage"

export const saveUserDataFromSocial = async (name, email, platform, id, img, navigation) => {
    let data = {
        name: name,
        email: email,
        platform: platform,
        profile: img,
        id: id
    }
    await AsyncStorage.setItem('user_loggedin', 'true')
    await AsyncStorage.setItem('user_data', JSON.stringify(data))
    navigation.replace('Home')
}

export const logoutTheUser = async (navigation) => {
    await AsyncStorage.setItem('user_loggedin', 'false')
    await AsyncStorage.setItem('user_data', '')
    navigation.reset({
        index: 0,
        routes: [{ name: 'Splash' }]
    })
}