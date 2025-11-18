// import { Stack } from "expo-router";
// import { ModalPortal } from "react-native-modals";

// export default function Layout(){
//     return (
//         <>
//         <Stack screenOptions={{headerShown:false}}>
//             <Stack.Screen name="index"/>
//         </Stack>
//         <ModalPortal/>
//         </>
//     )
// }
import { Stack } from "expo-router";

export default function Layout() {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
      </Stack>
    </>
  );
}
