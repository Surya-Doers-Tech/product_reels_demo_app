import { Appearance, StatusBar } from "react-native"
import Navigation from "./src/navigation/Navigation"
import { AppColors } from "./src/styles/AppColors"
import { useEffect } from "react"
import { GoogleSignin } from '@react-native-google-signin/google-signin';

const App = () => {

    useEffect(() => {
        Appearance.setColorScheme('light')
        GoogleSignin.configure({
            webClientId: '114393123812068361938'
        })
    }, [])

    return (
        <>
            <StatusBar
                backgroundColor={AppColors.white}
                barStyle={'dark-content'}
            />
            <Navigation />
        </>
    )
}

export default App