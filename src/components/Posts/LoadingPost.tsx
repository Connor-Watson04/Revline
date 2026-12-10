import { View } from "react-native";
import PostContainer from "./PostContainer";
import LoadingImage from "@/components/Reusable/LoadingImage";

export default function LoadingPost() {
    return (
        <View>
            <PostContainer loading>
                <LoadingImage />
            </PostContainer>
        </View>
    )
}
