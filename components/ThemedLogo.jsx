import { Image, useColorScheme } from 'react-native'

// images
import DarkLogo from "../assets/Images/logo_dark.png"
import LightLogo from "../assets/Images/logo_light.png"

const ThemedLogo = ({...props}) => {
  const colorScheme = useColorScheme()
  
  const logo = colorScheme === 'dark' ? DarkLogo : LightLogo

  return (
    <Image source={logo} {...props} />
  )
}

export default ThemedLogo