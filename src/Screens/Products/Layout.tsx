import { ThemedView } from "@/components/themed-view";
import { Image } from "expo-image";
import React from "react";
import { FlatList, Text, View } from "react-native";
import { LayoutProps, Product } from "./types";

// import { Container } from './styles';

export const Layout = ({ products }: LayoutProps): React.ReactElement => {
  const renderProduct = (product: Product) => {
    return (
      <View
        key={product.id}
        style={{
          paddingTop: 10,
          justifyContent: "space-between",
          flexDirection: "row",
          width: 200,
        }}
      >
        <Image
          source={product.image}
          contentFit="cover"
          transition={300}
          cachePolicy="memory-disk"
          style={{
            width: 100,
            height: 100,
            backgroundColor: "red",
            marginRight: 10,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: "gray",
          }}
        />
        <View>
          <Text>{product.name}</Text>
          <Text>{product.price}</Text>
        </View>
      </View>
    );
  };

  return (
    <ThemedView style={{ flex: 1, alignItems: "center", paddingTop: 70 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold", color: "black" }}>
        Products Page
      </Text>

      <FlatList
        style={{ width: "100%", alignContent: "center", padding: 20 }}
        data={products}
        renderItem={({ item }) => renderProduct(item)}
        keyExtractor={(item) => item.id}
        ListFooterComponent={<View style={{ height: 150 }} />}
        showsVerticalScrollIndicator={false}
      />
    </ThemedView>
  );
};
