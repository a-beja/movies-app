import { Image, Text, View } from "react-native";
import { CastEntity } from "../../../core/entities/cast.entity";

interface Props {
  actor: CastEntity;
}

export const CastCard = ({ actor }: Props) => {
  return (
    <View className="mx-10 w-[60px]">
      <Image
        source={{ uri: actor.avatar }}
        className="w-[100px] h-[150] rounded-2xl shadow"
        resizeMode="cover"
      />

      <View>
        <Text numberOfLines={2} adjustsFontSizeToFit className="font-bold text-lg">
          {actor.name}
        </Text>
        <Text className="text-gray-600 text-xs">{actor.character}</Text>
      </View>
    </View>
  );
};

export default CastCard;
