import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native"
import { AppStyles } from "../styles/AppStyles"
import { TextField } from "../components/TextField"
import { AppColors } from "../styles/AppColors"
import { AppButton } from "../components/AppButton"
import { SizedBox } from "../components/SizedBox"
import { SocialButton } from "../components/SocialButton"
import { useNavigation } from "@react-navigation/native"
import { GoogleSignin, isSuccessResponse } from "@react-native-google-signin/google-signin"
import { showAlertMessage } from "../utils/AlertMessages"
import { LoginManager, Profile } from "react-native-fbsdk-next"
import { saveUserDataFromSocial } from "../user/UserSession"

const FACEBOOK_PERMISSIONS = ['public_profile', 'email'];

const Login = () => {

    const navigation = useNavigation()

    const handleGoogleSignIn = async () => {
        try {
            const res = await GoogleSignin.signIn()
            // console.log('Google ',res.data);
            if (isSuccessResponse(res)) {
                saveUserDataFromSocial(
                    res.data.user.name,
                    res.data.user.email,
                    'Google',
                    res.data.user.id,
                    res.data.user.photo,
                    navigation
                )
            }
        } catch (err) {
            console.log('G-sign Err ', err);
        }
    }

    const handleFacebookSignIn = async () => {
        try {
            const res = await LoginManager.logInWithPermissions(FACEBOOK_PERMISSIONS)
            // console.log('Facebook ', res);
            if (!res.isCancelled) {
                if (res.grantedPermissions.length > 0) {
                    handleGetFacebookUser()
                }
            }
        } catch (err) {
            console.log('Facebook err ', err);
        }
    }

    const handleGetFacebookUser = async () => {
        try {
            let data = await Profile.getCurrentProfile()
            // console.log('FB user ', data);
            if (data) {
                saveUserDataFromSocial(
                    data.name,
                    'none',
                    'Facebook',
                    data.userID,
                    data.imageURL,
                    navigation
                )
            }
        } catch (e) {
            console.log('Facebook err ', e);
        }
    }

    return (
        <SafeAreaView style={AppStyles.container}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps='handled'
            >
                <View style={styles.body}>
                    <Text style={styles.headerText}>Welcome back! Glad to see you!</Text>
                    <TextField
                        hintText={"Enter mobile number"}
                        keyboard='phone-pad'
                        maxLength={10}
                    />
                    <SizedBox height={15} />
                    <AppButton
                        text={'Continue'}
                        onTap={() => navigation.push('OtpVerify')}
                    />
                    <SizedBox height={25} />
                    <View style={AppStyles.rowCenter}>
                        <View style={styles.divider} />
                        <Text style={styles.orText}>Or Continue With</Text>
                        <View style={styles.divider} />
                    </View>
                    <SizedBox height={25} />
                    <View style={AppStyles.rowCenter}>
                        <SocialButton
                            imagePath={require('../assets/images/facebook.png')}
                            onTap={handleFacebookSignIn}
                        />
                        <SizedBox width={10} />
                        <SocialButton
                            imagePath={require('../assets/images/google.png')}
                            onTap={handleGoogleSignIn}
                        />
                        <SizedBox width={10} />
                        <SocialButton
                            imagePath={require('../assets/images/apple.png')}
                            onTap={()=>showAlertMessage('Apple sign in','Supports only iPhones!')}
                        />
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    body: {
        padding: 14
    },
    headerText: {
        color: AppColors.black,
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 25
    },
    divider: {
        height: 3,
        backgroundColor: AppColors.darkGreyBorder,
        flex: 1
    },
    orText: {
        color: AppColors.black,
        fontSize: 14,
        marginHorizontal: 10
    }
})

export default Login