import { Card } from '@/components/Card';
import { Header } from '@/components/header';
import { MaterialIcons } from '@expo/vector-icons';
import { Text, TouchableOpacity, View } from 'react-native';

export function Home() {
  return (
    <View className="flex-1 items-center mt-20">
      <Header
        iconLeft="menu"
        color="black"
        size={30}
        name="Olá,  Ana!"
        iconRight="notifications"
      />

      <Card
        title="Meus Cursos"
        nameBtn="Ver Todos"
        image={{
          uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStXaB37DP3FqgAI_x1Avs_wl1yQCUqaCRitRn4e-0QTQ&s=10',
        }}
        nameCurso="JavaScript"
      />

      <Card
        title="Continuar Estudando"
        image={{
          uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStXaB37DP3FqgAI_x1Avs_wl1yQCUqaCRitRn4e-0QTQ&s=10',
        }}
        nameCurso="JavaScript"
      />

      <TouchableOpacity className="border-2 bg-gray-300 w-full mt-10 flex-row justify-around rounded-xl h-12 items-center">
        <Text className="font-semibold text-black">
          Atividades Pendentes{' '}
          <Text className=" bg-white rounded-xl border-2 border-red-600"> 2</Text>
        </Text>
        <MaterialIcons name="arrow-right" size={25} color="" />
      </TouchableOpacity>
    </View>
  );
}
