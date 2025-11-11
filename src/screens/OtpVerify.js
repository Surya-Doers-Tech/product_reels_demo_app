import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native"
import { AppStyles } from "../styles/AppStyles"
import { TextField } from "../components/TextField"
import { AppColors } from "../styles/AppColors"
import { AppButton } from "../components/AppButton"
import { SizedBox } from "../components/SizedBox"
import { SocialButton } from "../components/SocialButton"
import { useNavigation } from "@react-navigation/native"

const OtpVerify = () => {

    const navigation = useNavigation()

    return (
        <SafeAreaView style={AppStyles.container}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps='handled'
            >
                <View style={styles.body}>
                    <Text style={styles.headerText}>OTP code has been sent to mobile number 9566459352</Text>
                    <TextField
                        hintText={"Enter OTP Code"}
                        keyboard='phone-pad'
                        maxLength={6}
                        centered
                    />
                    <SizedBox height={15} />
                    <AppButton
                        text={'Verify'}
                        onTap={() => navigation.push('Home')}
                    />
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
        fontSize: 17,
        marginBottom: 25,
    },
    divider: {
        height: 3,
        backgroundColor: AppColors.darkGreyBorder,
        flex: 1
    },
    orText: {
        color: AppColors.black,
        fontSize: 14,
        marginHorizontal: 10,
    }
})

export default OtpVerify