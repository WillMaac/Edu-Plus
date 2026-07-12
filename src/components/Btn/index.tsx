import { TouchableOpacity, Text } from "react-native";

type Props = {
  text: string;
  color?: string;
  variant?: 'green' | 'ios'; 
}

export function Button({ text, variant = 'green' }: Props) {
  const backgroundColors = {
    green: "bg-green-500 border-2",
    ios: "bg-[#0866FF] border-2", 
  };

  const textColors = {
    green: "text-white",
    ios: "text-white font-medium",
  };

  return (
    <TouchableOpacity 
      className={`${backgroundColors[variant]} rounded-xl w-full self-stretch justify-center items-center py-4`}
    >
      <Text className={`${textColors[variant]} text-lg font-bold`}>
        {text}
      </Text>
    </TouchableOpacity>
  );
}