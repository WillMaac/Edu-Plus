import { TextInput, TouchableOpacity, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';

type Props = {
  placeholder: string;
  icons: keyof typeof MaterialIcons.glyphMap;
  color: string;
  size: number;
  isPassword?: boolean
};
export function Input({ placeholder, icons, color, size, isPassword }: Props) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <View className="flex-row justify-between items-center  border-2 border-gray-400 w-full rounded-lg mt-6 gap-2 px-4">
      <MaterialIcons name={icons} color={color} size={size} 
      
      />
      <TextInput
        placeholder={placeholder}
        className="flex-1 ml-3 text-[#000]"
        secureTextEntry={isPassword && !showPassword}
      />
      {isPassword && (
      <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
        {showPassword ? (
          <MaterialIcons name="visibility" size={size} color={color} />
        ) : (
          <MaterialIcons name="visibility-off" size={size} color={color} />
        )}
      </TouchableOpacity>
      )}
    </View>
  );
}
