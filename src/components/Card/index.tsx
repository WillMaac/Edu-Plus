import {
  Image,
  ImageSourcePropType,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type CardProps = {
  title: string;
  image: ImageSourcePropType;
  nameCurso: string;
  nameBtn?: string;
};

export function Card({ title, image, nameCurso, nameBtn }: CardProps) {
  return (
    <View className="w-full px-6 my-2">
      <TouchableOpacity>
        <Text className="text-blue-500 text-sm font-semibold mt-3 self-end">
          {nameBtn}
        </Text>
      </TouchableOpacity>
      <View className="w-full flex-row justify-between items-center bg-white p-4 rounded-xl shadow-sm mt-8 h-[160px]">
        {/* Bloco de Textos (Alinhados à esquerda) */}
        <View className="flex-1 pr-4">
          <Text className="text-blue-600 text-xs uppercase font-bold tracking-wider">
            {title}
          </Text>
          <Text className="text-black text-lg font-bold mt-4">
            {nameCurso}
          </Text>
        </View>

        {/* Bloco da Imagem (Alinhado à direita) */}
        <TouchableOpacity>
        <Image
          source={image}
          className="w-44 h-24 rounded-lg bg-gray-100"
          resizeMode="cover"
        />
        </TouchableOpacity>
      </View>
    </View>
  );
}
