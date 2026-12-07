import { Text, View } from 'react-native';
import { nowPlayingAction } from '../../core/actions/movies/now-playing.action';

const App = () => {

  nowPlayingAction();

  
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
    </View>
  )
}

export default App