import { FlatList, Text, View } from "react-native";
import { CastEntity } from "../../../core/entities/cast.entity";
import { ActorCard } from "./ActorCard";

interface Props {
  cast: CastEntity[];
}

export const CastCard = ({ cast }: Props) => {
  return (
    <View className=" mb-10">
      <Text className="font-bold text-2xl px-5 mb-3">Actores</Text>

      <FlatList
        data={cast}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 15 }}
        ItemSeparatorComponent={() => <View style={{ width: 24 }} />}
        renderItem={({ item }) => <ActorCard actor={item} />}
      />
    </View>
  );
};

export default CastCard;
