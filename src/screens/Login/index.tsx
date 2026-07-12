import { Image, Text, TouchableOpacity, View } from 'react-native';
import { Input } from '@/components/Input';
import { Button } from '@/components/Btn';

import { FontAwesome } from '@expo/vector-icons';

export function Login() {
  return (
    <View className="px-5 justify-center items-center">
      <Image source={require('@/assets/logo.png')} className="w-40 h-40" />
      <Text className="text-2xl font-bold">Edu Plus</Text>
      <Text className="text-lg mt-2 font-bold text-blue-900">Cursos</Text>
      <Text className="text-gray-900 text-lg font-medium text-center mt-6">
        Aprenda hoje,{'\n'} transforme seu amanhã.
      </Text>

      <Input
        icons="email"
        size={24}
        color="gray"
        placeholder="E-mail ou usuário"
      />

      <Input
        placeholder="Senha"
        icons="lock"
        size={24}
        color="gray"
        isPassword={true}
      />
      <TouchableOpacity className="self-end mt-4">
        <Text className="text-blue-600 text-lg">Esqueceu a senha?</Text>
      </TouchableOpacity>

      <View className=" mt-8 gap-4 self-stretch">
        <Button text="Entrar" variant="green" />

        <Button text="Criar conta" variant="ios" />
      </View>

      <Text className="mt-8 font-bold text-lg text-gray-800">Entrar com:</Text>

      <View className="flex-row mt-5 justify-center items-center gap-10">
        <TouchableOpacity className="border-2 rounded-[25px] p-2">
          <FontAwesome name="google" size={30} color="#EA4335" />
        </TouchableOpacity>

        <TouchableOpacity className="border-2 rounded-[25px] p-2">
          <FontAwesome name="apple" size={30} color="#000000" />
        </TouchableOpacity>

        <TouchableOpacity className="border-2 rounded-[22px] p-2">
          <FontAwesome name="facebook-official" size={30} color="#0866FF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
