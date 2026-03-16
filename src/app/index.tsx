import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View className="bg-slate-900 flex-1 items-center justify-center">
      <Text className="text-red-500 font-bold">Edit src/app/index.tsx to edit this screen.</Text>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    
  },
});
