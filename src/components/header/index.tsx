import { Text, TouchableOpacity, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

type HeaderProps = {
  name: string;
  iconRight: keyof typeof MaterialIcons.glyphMap;
  iconLeft: keyof typeof MaterialIcons.glyphMap;
  color: string;
  size: number;
};

export function Header({ name, iconRight, iconLeft, size, color }: HeaderProps) {

  return (
    
      <View className="flex-row justify-between items-center w-full p-4">
        <TouchableOpacity>
          <MaterialIcons name={iconLeft} size={size} color={color} />
        </TouchableOpacity>
        <Text>{name}</Text>
        <TouchableOpacity>
         <MaterialIcons name={iconRight} size={size} color={color} />
        </TouchableOpacity>
      </View>
    
  );
}