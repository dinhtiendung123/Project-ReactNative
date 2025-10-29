// import { AntDesign, Entypo, Feather, FontAwesome, Ionicons, MaterialIcons } from "@expo/vector-icons";
// import axios from "axios";
// import { useEffect, useState } from "react";
// import {
//   Image,
//   Pressable,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   View
// } from "react-native";
// import { BottomModal, ModalContent, ModalTitle, SlideAnimation } from "react-native-modals";

// import { useRouter } from "expo-router";
// import moment from "moment";

// const index = () => {
//     const router = useRouter();
//   const [todos, setTodos] = useState([]);
//   const today = moment().format("MMM Do");
//   const [isModalVisible, setModalVisible] = useState(false);
//   const [category, setCategory] = useState("All");
//   const [todo, setTodo] = useState("");
//   const [pendingTodos, setPendingTodos] = useState([]);
//   const [completedTodos, setCompletedTodos] = useState([]);
//   const [marked, setMarked] = useState(false);
//   const suggestions = [
//     {
//       id: "0",
//       todo: "Drink Water, keep healthy",
//     },
//     {
//       id: "1",
//       todo: "Go Excercising",
//     },
//     {
//       id: "2",
//       todo: "Go to bed early",
//     },
//     {
//       id: "3",
//       todo: "Take pill reminder",
//     },
//     {
//       id: "4",
//       todo: "Go Shopping",
//     },
//     {
//       id: "5",
//       todo: "finish assignments",
//     },
//   ];
//   const addTodo = async () => {
//     try {
//         const todoData = {
//             title: todo,
//             category: category,
//         };

//         const response = await axios.post("http://192.168.1.6:3000/todos/68cae8f83e3ee4b8f8ea2801", todoData);
//         console.log(response.data);

//         await getUserTodos();
//         setModalVisible(false);
//         setTodo("");
//     } catch (error) {
//         console.log("error", error);
//     }
// };
//   useEffect(() => {
//     getUserTodos();
//   }, [marked, isModalVisible, category]);
//   const getUserTodos = async () => {
//     try {
//       const response = await axios.get(
//         `http://192.168.1.6:3000/users/68cae8f83e3ee4b8f8ea2801/todos`
//       );

//       console.log(response.data.todos);
//       setTodos(response.data.todos);

//       const fetchedTodos = response.data.todos || [];
//       const pending = fetchedTodos.filter(
//         (todo) => todo.status !== "completed"
//       );

//       const completed = fetchedTodos.filter(
//         (todo) => todo.status === "completed"
//       );

//       setPendingTodos(pending);
//       setCompletedTodos(completed);
//     } catch (error) {
//       console.log("error", error);
//     }
//   };
//   const markTodoAsCompleted = async (todoId) => {
//     try {
//         const response = await axios.patch(`http://192.168.1.6:3000/todos/${todoId}/complete`);
//         console.log(response.data);
//         await getUserTodos();
//     } catch (error) {
//         console.log("error", error);
//     }
// };
//   console.log("completed", completedTodos);
//   console.log("pending", pendingTodos);
//   return (
//     <>
//       <View
//         style={{
//           marginHorizontal: 10,
//           marginVertical: 10,
//           flexDirection: "row",
//           alignItems: "center",
//           gap: 12,
//         }}
//       >
//         <Pressable
//           style={{
//             backgroundColor: "#7CB9E8",
//             paddingHorizontal: 10,
//             paddingVertical: 6,
//             borderRadius: 25,
//             alignItems: "center",
//             justifyContent: "center",
//           }}
//         >
//           <Text style={{ color: "white", textAlign: "center" }}>All</Text>
//         </Pressable>
//         <Pressable
//           style={{
//             backgroundColor: "#7CB9E8",
//             paddingHorizontal: 10,
//             paddingVertical: 6,
//             borderRadius: 25,
//             alignItems: "center",
//             justifyContent: "center",
//           }}
//         >
//           <Text style={{ color: "white", textAlign: "center" }}>Work</Text>
//         </Pressable>
//         <Pressable
//           style={{
//             backgroundColor: "#7CB9E8",
//             paddingHorizontal: 10,
//             paddingVertical: 6,
//             borderRadius: 25,
//             alignItems: "center",
//             justifyContent: "center",
//             marginRight: "auto",
//           }}
//         >
//           <Text style={{ color: "white", textAlign: "center" }}>Personal</Text>
//         </Pressable>
//         <Pressable onPress={() => setModalVisible(!isModalVisible)}>
//           <AntDesign name="pluscircle" size={30} color="#007FFF" />
//         </Pressable>
//       </View>

//       <ScrollView style={{ flex: 1, backgroundColor: "white" }}>
//         <View style={{ padding: 10 }}>
//           {todos?.length > 0 ? (
//             <View>
//               {pendingTodos?.length > 0 && <Text>Tasks to Do! {today}</Text>}

//               {pendingTodos?.map((item, index) => (
//                 <Pressable
//                 onPress={() => {
//                     router?.push({
//                       pathname: "/home/info",
//                       params: {
//                         id: item._id,
//                         title: item?.title,
//                         category: item?.category,
//                         createdAt: item?.createdAt,
//                         dueDate: item?.dueDate,
//                       },
//                     });
//                   }}
//                   style={{
//                     backgroundColor: "#E0E0E0",
//                     padding: 10,
//                     borderRadius: 7,
//                     marginVertical: 10,
//                   }}
//                   key={index}
//                 >
//                   <View
//                     style={{
//                       flexDirection: "row",
//                       alignItems: "center",
//                       gap: 10,
//                     }}
//                   >
//                     <Entypo
//                       onPress={() => markTodoAsCompleted(item?._id)}
//                       name="circle"
//                       size={18}
//                       color="black"
//                     />
//                     <Text style={{ flex: 1 }}>{item?.title}</Text>
//                     <Feather name="flag" size={20} color="black" />
//                   </View>
//                 </Pressable>
//               ))}

//               {completedTodos?.length > 0 && (
//                 <View>
//                   <View
//                     style={{
//                       justifyContent: "center",
//                       alignItems: "center",
//                       margin: 10,
//                     }}
//                   >
//                     <Image
//                       style={{ width: 100, height: 100 }}
//                       source={{
//                         uri: "https://cdn-icons-png.flaticon.com/128/6784/6784655.png",
//                       }}
//                     />
//                   </View>

//                   <View
//                     style={{
//                       flexDirection: "row",
//                       alignItems: "center",
//                       gap: 5,
//                       marginVertical: 10,
//                     }}
//                   >
//                     <Text>Completed Tasks</Text>
//                     <MaterialIcons
//                       name="arrow-drop-down"
//                       size={24}
//                       color="black"
//                     />
//                   </View>

//                   {completedTodos?.map((item, index) => (
//                     <Pressable
//                       style={{
//                         backgroundColor: "#E0E0E0",
//                         padding: 10,
//                         borderRadius: 7,
//                         marginVertical: 10,
//                       }}
//                       key={index}
//                     >
//                       <View
//                         style={{
//                           flexDirection: "row",
//                           alignItems: "center",
//                           gap: 10,
//                         }}
//                       >
//                         <FontAwesome name="circle" size={18} color="gray" />
//                         <Text
//                           style={{
//                             flex: 1,
//                             textDecorationLine: "line-through",
//                             color: "gray",
//                           }}
//                         >
//                           {item?.title}
//                         </Text>
//                         <Feather name="flag" size={20} color="gray" />
//                       </View>
//                     </Pressable>
//                   ))}
//                 </View>
//               )}
//             </View>
//           ) : (
//             <View
//               style={{
//                 flex: 1,
//                 justifyContent: "center",
//                 alignItems: "center",
//                 marginTop: 130,
//                 marginLeft: "auto",
//                 marginRight: "auto",
//               }}
//             >
//               <Image
//                 style={{ width: 200, height: 200, resizeMode: "contain" }}
//                 source={{
//                   uri: "https://cdn-icons-png.flaticon.com/128/2387/2387679.png",
//                 }}
//               />
//               <Text
//                 style={{
//                   fontSize: 16,
//                   marginTop: 15,
//                   fontWeight: "600",
//                   textAlign: "center",
//                 }}
//               >
//                 No Tasks for today! add a task
//               </Text>
//               <Pressable
//                 onPress={() => setModalVisible(!isModalVisible)}
//                 style={{ marginTop: 15 }}
//               >
//                 <AntDesign name="pluscircle" size={30} color="#007FFF" />
//               </Pressable>
//             </View>
//           )}
//         </View>
//       </ScrollView>

//       <BottomModal
//         onBackdropPress={() => setModalVisible(!isModalVisible)}
//         onHardwareBackPress={() => setModalVisible(!isModalVisible)}
//         swipeDirection={["up", "down"]}
//         swipeThreshold={200}
//         modalTitle={<ModalTitle title="Add a todo" />}
//         modalAnimation={
//           new SlideAnimation({
//             slideFrom: "bottom",
//           })
//         }
//         visible={isModalVisible}
//         onTouchOutside={() => setModalVisible(!isModalVisible)}
//       >
//         <ModalContent style={{ width: "100%", height: 280 }}>
//           <View
//             style={{
//               marginVertical: 10,
//               flexDirection: "row",
//               alignItems: "center",
//               gap: 10,
//             }}
//           >
//             <TextInput
//               value={todo}
//               onChangeText={(text) => setTodo(text)}
//               placeholder="Input a new task here"
//               style={{
//                 padding: 10,
//                 borderColor: "#E0E0E0",
//                 borderWidth: 1,
//                 borderRadius: 5,
//                 flex: 1,
//               }}
//             />
//             <Ionicons onPress={addTodo} name="send" size={24} color="#007FFF" />
//           </View>

//           <Text>Choose Category</Text>

//           <View
//             style={{
//               flexDirection: "row",
//               alignItems: "center",
//               gap: 10,
//               marginVertical: 10,
//             }}
//           >
//             <Pressable
//               onPress={() => setCategory("Work")}
//               style={{
//                 borderColor: "#E0E0E0",
//                 paddingHorizontal: 10,
//                 paddingVertical: 4,
//                 borderWidth: 1,
//                 borderRadius: 25,
//               }}
//             >
//               <Text>Work</Text>
//             </Pressable>
//             <Pressable
//               onPress={() => setCategory("Personal")}
//               style={{
//                 borderColor: "#E0E0E0",
//                 paddingHorizontal: 10,
//                 paddingVertical: 4,
//                 borderWidth: 1,
//                 borderRadius: 25,
//               }}
//             >
//               <Text>Personal</Text>
//             </Pressable>
//             <Pressable
//               onPress={() => setCategory("WishList")}
//               style={{
//                 borderColor: "#E0E0E0",
//                 paddingHorizontal: 10,
//                 paddingVertical: 4,
//                 borderWidth: 1,
//                 borderRadius: 25,
//               }}
//             >
//               <Text>WishList</Text>
//             </Pressable>
//           </View>

//           <Text>Some sugggestions</Text>
//           <View
//             style={{
//               flexDirection: "row",
//               alignItems: "center",
//               gap: 10,
//               flexWrap: "wrap",
//               marginVertical: 10,
//             }}
//           >
//             {suggestions?.map((item, index) => (
//               <Pressable
//                 onPress={() => setTodo(item?.todo)}
//                 style={{
//                   backgroundColor: "#F0F8FF",
//                   paddingHorizontal: 10,
//                   paddingVertical: 4,
//                   borderRadius: 25,
//                 }}
//                 key={index}
//               >
//                 <Text style={{ textAlign: "center" }}>{item?.todo}</Text>
//               </Pressable>
//             ))}
//           </View>
//         </ModalContent>
//       </BottomModal>
//     </>
//   );
// };

// export default index;

// const styles = StyleSheet.create({});

import { AntDesign, Entypo, Feather, FontAwesome, Ionicons, MaterialIcons } from "@expo/vector-icons";
import axios from "axios";
import { useRouter } from "expo-router";
import moment from "moment";
import { useEffect, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import Modal from "react-native-modal";

const Index = () => {
  const router = useRouter();
  const [todos, setTodos] = useState([]);
  const today = moment().format("MMM Do");
  const [isModalVisible, setModalVisible] = useState(false);
  const [category, setCategory] = useState("All");
  const [todo, setTodo] = useState("");
  const [pendingTodos, setPendingTodos] = useState([]);
  const [completedTodos, setCompletedTodos] = useState([]);
  const [marked, setMarked] = useState(false);

  const suggestions = [
    { id: "0", todo: "Drink Water, keep healthy" },
    { id: "1", todo: "Go Exercising" },
    { id: "2", todo: "Go to bed early" },
    { id: "3", todo: "Take pill reminder" },
    { id: "4", todo: "Go Shopping" },
    { id: "5", todo: "Finish assignments" },
  ];

  const addTodo = async () => {
    try {
      const todoData = { title: todo, category: category };
      const response = await axios.post("http://192.168.1.6:3000/todos/68cae8f83e3ee4b8f8ea2801", todoData);
      console.log(response.data);
      await getUserTodos();
      setModalVisible(false);
      setTodo("");
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    getUserTodos();
  }, [marked, isModalVisible, category]);

  const getUserTodos = async () => {
    try {
      const response = await axios.get(
        `http://192.168.1.6:3000/users/68cae8f83e3ee4b8f8ea2801/todos`
      );

      const fetchedTodos = response.data.todos || [];
      const pending = fetchedTodos.filter((todo) => todo.status !== "completed");
      const completed = fetchedTodos.filter((todo) => todo.status === "completed");

      setTodos(fetchedTodos);
      setPendingTodos(pending);
      setCompletedTodos(completed);
    } catch (error) {
      console.log("error", error);
    }
  };

  const markTodoAsCompleted = async (todoId) => {
    try {
      const response = await axios.patch(`http://192.168.1.6:3000/todos/${todoId}/complete`);
      console.log(response.data);
      await getUserTodos();
    } catch (error) {
      console.log("error", error);
    }
  };

  return (
    <>
      {/* --- Thanh chọn category và nút thêm --- */}
      <View style={{ marginHorizontal: 10, marginVertical: 10, flexDirection: "row", alignItems: "center", gap: 12 }}>
        <Pressable style={styles.categoryButton}><Text style={styles.categoryText}>All</Text></Pressable>
        <Pressable style={styles.categoryButton}><Text style={styles.categoryText}>Work</Text></Pressable>
        <Pressable style={[styles.categoryButton, { marginRight: "auto" }]}><Text style={styles.categoryText}>Personal</Text></Pressable>
        <Pressable onPress={() => setModalVisible(true)}>
          <AntDesign name="pluscircle" size={30} color="#007FFF" />
        </Pressable>
      </View>

      {/* --- Danh sách công việc --- */}
      <ScrollView style={{ flex: 1, backgroundColor: "white" }}>
        <View style={{ padding: 10 }}>
          {todos?.length > 0 ? (
            <View>
              {pendingTodos?.length > 0 && <Text>Tasks to Do! {today}</Text>}

              {pendingTodos?.map((item, index) => (
                <Pressable
                  key={index}
                  onPress={() => {
                    router.push({
                      pathname: "/home/info",
                      params: {
                        id: item._id,
                        title: item.title,
                        category: item.category,
                        createdAt: item.createdAt,
                        dueDate: item.dueDate,
                      },
                    });
                  }}
                  style={styles.todoCard}
                >
                  <View style={styles.todoRow}>
                    <Entypo onPress={() => markTodoAsCompleted(item._id)} name="circle" size={18} color="black" />
                    <Text style={{ flex: 1 }}>{item.title}</Text>
                    <Feather name="flag" size={20} color="black" />
                  </View>
                </Pressable>
              ))}

              {completedTodos?.length > 0 && (
                <View>
                  <View style={{ justifyContent: "center", alignItems: "center", margin: 10 }}>
                    <Image style={{ width: 100, height: 100 }} source={{ uri: "https://cdn-icons-png.flaticon.com/128/6784/6784655.png" }} />
                  </View>

                  <View style={{ flexDirection: "row", alignItems: "center", gap: 5, marginVertical: 10 }}>
                    <Text>Completed Tasks</Text>
                    <MaterialIcons name="arrow-drop-down" size={24} color="black" />
                  </View>

                  {completedTodos?.map((item, index) => (
                    <Pressable key={index} style={styles.todoCard}>
                      <View style={styles.todoRow}>
                        <FontAwesome name="circle" size={18} color="gray" />
                        <Text style={{ flex: 1, textDecorationLine: "line-through", color: "gray" }}>
                          {item.title}
                        </Text>
                        <Feather name="flag" size={20} color="gray" />
                      </View>
                    </Pressable>
                  ))}
                </View>
              )}
            </View>
          ) : (
            <View style={styles.emptyContainer}>
              <Image
                style={{ width: 200, height: 200, resizeMode: "contain" }}
                source={{ uri: "https://cdn-icons-png.flaticon.com/128/2387/2387679.png" }}
              />
              <Text style={styles.emptyText}>No Tasks for today! add a task</Text>
              <Pressable onPress={() => setModalVisible(true)} style={{ marginTop: 15 }}>
                <AntDesign name="pluscircle" size={30} color="#007FFF" />
              </Pressable>
            </View>
          )}
        </View>
      </ScrollView>

      {/* --- Modal thêm công việc --- */}
      <Modal
        isVisible={isModalVisible}
        onBackdropPress={() => setModalVisible(false)}
        onBackButtonPress={() => setModalVisible(false)}
        style={{ justifyContent: "flex-end", margin: 0 }}
      >
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Add a todo</Text>

          <View style={styles.inputRow}>
            <TextInput
              value={todo}
              onChangeText={(text) => setTodo(text)}
              placeholder="Input a new task here"
              style={styles.input}
            />
            <Ionicons onPress={addTodo} name="send" size={24} color="#007FFF" />
          </View>

          <Text>Choose Category</Text>
          <View style={styles.categoryRow}>
            {["Work", "Personal", "WishList"].map((cat) => (
              <Pressable
                key={cat}
                onPress={() => setCategory(cat)}
                style={styles.categoryOption}
              >
                <Text>{cat}</Text>
              </Pressable>
            ))}
          </View>

          <Text>Some suggestions</Text>
          <View style={styles.suggestionRow}>
            {suggestions.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => setTodo(item.todo)}
                style={styles.suggestionChip}
              >
                <Text style={{ textAlign: "center" }}>{item.todo}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>
    </>
  );
};

export default Index;

const styles = StyleSheet.create({
  categoryButton: {
    backgroundColor: "#7CB9E8",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryText: { color: "white", textAlign: "center" },
  todoCard: {
    backgroundColor: "#E0E0E0",
    padding: 10,
    borderRadius: 7,
    marginVertical: 10,
  },
  todoRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center", marginTop: 130 },
  emptyText: { fontSize: 16, marginTop: 15, fontWeight: "600", textAlign: "center" },
  modalContainer: {
    backgroundColor: "white",
    padding: 20,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  inputRow: { flexDirection: "row", alignItems: "center", gap: 10, marginVertical: 10 },
  input: { padding: 10, borderColor: "#E0E0E0", borderWidth: 1, borderRadius: 5, flex: 1 },
  categoryRow: { flexDirection: "row", alignItems: "center", gap: 10, marginVertical: 10 },
  categoryOption: { borderColor: "#E0E0E0", paddingHorizontal: 10, paddingVertical: 4, borderWidth: 1, borderRadius: 25 },
  suggestionRow: { flexDirection: "row", alignItems: "center", gap: 10, flexWrap: "wrap", marginVertical: 10 },
  suggestionChip: { backgroundColor: "#F0F8FF", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 25 },
});
