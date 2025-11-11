import { Image, Modal, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { AppStyles } from "../styles/AppStyles"
import { useFocusEffect, useNavigation } from "@react-navigation/native"
import { AppBar } from "../components/AppBar"
import FAIocn from 'react-native-vector-icons/FontAwesome'
import { AppColors } from "../styles/AppColors"
import { ListTile } from "../components/ListTile"
import Micon from 'react-native-vector-icons/MaterialIcons'
import { useCallback, useEffect, useState } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { SizedBox } from "../components/SizedBox"
import { GoogleSignin } from "@react-native-google-signin/google-signin"
import { LoginManager } from "react-native-fbsdk-next"
import { logoutTheUser } from "../user/UserSession"
import { showConfirmAlert } from "../utils/AlertMessages"

const DrawerModal = ({ show, close }) => {
    const navigation = useNavigation()

    const onListItemPress = (item) => {
        alert(item + ' Tapped!')
    }

    var [user, setUser] = useState({})

    const getUser = async () => {
        let data = await AsyncStorage.getItem('user_data')
        console.log(data);
        setUser(JSON.parse(data))
    }

    useFocusEffect(useCallback(() => {
        getUser()
    }, []))

    const onLogoutTap = async () => {
        try {
            if (user?.platform === 'Google') {
                await GoogleSignin.signOut()
            } else {
                LoginManager.logOut()
            }
            close()
            logoutTheUser(navigation)
        } catch (e) {
            console.log('Logout err ', e);
        }
    }

    return (
        <Modal visible={show} animationType='slide' onRequestClose={close}>
            <SafeAreaView style={AppStyles.container}>
                <AppBar
                    text={'Menu'}
                    renderLeading={
                        <TouchableOpacity onPress={close}>
                            <FAIocn name="chevron-left" color={AppColors.black} size={25} />
                        </TouchableOpacity>
                    }
                />
                <View style={styles.body}>

                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center'
                    }}>
                        <Image
                            source={{ uri: user?.profile ?? '' }}
                            style={{
                                height: 80,
                                width: 80,
                                borderRadius: 160
                            }}
                        />
                        <Text style={{
                            color: '#000',
                            flex: 1,
                            marginHorizontal: 10,
                            fontSize: 18
                        }}>{user?.name ?? ''}</Text>
                    </View>
                    <SizedBox height={20} />
                    <ListTile
                        renderLeading={
                            <Micon name="manage-accounts" color="#000" size={30} />
                        }
                        title="Profile"
                        onTap={() => onListItemPress('Profile')}
                    />
                    <ListTile
                        renderLeading={
                            <Micon name="favorite" color="#000" size={30} />
                        }
                        title="Wishlist (1)"
                        onTap={() => onListItemPress('Wishlist')}
                    />
                    <ListTile
                        renderLeading={
                            <Micon name="shopping-basket" color="#000" size={30} />
                        }
                        title="Cart (3)"
                        onTap={() => onListItemPress('Cart')}
                    />
                    <ListTile
                        renderLeading={
                            <Micon name="exit-to-app" color="#000" size={30} />
                        }
                        title="Logout"
                        onTap={() => {
                            showConfirmAlert(
                                'Logout',
                                'Do you want to logout from this app?',
                                'YES',
                                () => onLogoutTap()
                            )
                        }}
                    />
                </View>
                <Text style={styles.versionText}>Version 1.0.1</Text>
            </SafeAreaView>
        </Modal>
    )
}

const styles = StyleSheet.create({
    body: {
        padding: 14,
        flex: 1,
    },
    versionText: {
        color: AppColors.black,
        marginVertical: 20,
        fontSize: 17,
        alignSelf: 'center'
    }
})

export default DrawerModal