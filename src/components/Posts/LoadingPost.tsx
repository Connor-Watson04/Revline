import { View, Image } from "react-native";
import PostContainer from "./PostContainer";

export default function LoadingPost() {
    return (
        <View>
            <PostContainer loading>
                <Image
                    source={require("@/assets/images/revline-placeholder.png")}
                    style={{ width: "100%", height: "100%" }}
                />
            </PostContainer>
        </View>
    )
} 