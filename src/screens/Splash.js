import { ActivityIndicator, SafeAreaView, StyleSheet, View } from "react-native"
import { AppStyles } from "../styles/AppStyles"
import { useEffect } from "react"
import { AppColors } from "../styles/AppColors"
import { ClearAppCacheDir } from "../utils/CacheManager"
import AsyncStorage from "@react-native-async-storage/async-storage"

const Splash = ({ navigation }) => {

    useEffect(() => {
        ClearAppCacheDir().then(async () => {
            if (await AsyncStorage.getItem('user_loggedin') === 'true') {
                navigation.replace('Home')
            } else {
                navigation.replace('Login')
            }
        })
    }, [])

    return (
        <SafeAreaView style={AppStyles.container}>
            <View style={styles.body}>
                <ActivityIndicator
                    color={AppColors.black}
                    size={40}
                />
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    body: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1
    }
})

export default Splash