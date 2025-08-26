import { FontAwesome5, Ionicons, MaterialIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Animated,
  Dimensions,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";

const { width, height } = Dimensions.get("window");

export default function App() {
  const [menuVisible, setMenuVisible] = useState(false);
  const slideAnim = useState(new Animated.Value(-width / 2))[0]; // start hidden on left

  const toggleMenu = () => {
    setMenuVisible(!menuVisible);
    Animated.timing(slideAnim, {
      toValue: menuVisible ? -width / 2 : 0, // slide in from left
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const handleCall = () => {
    const phoneNumber = "tel:‪‪+919999999999‬‬";
    Linking.openURL(phoneNumber);
  };

  return (
    <View style={styles.outerContainer}>
      {/* Background */}
      <View style={styles.gradientBackground} />

      {/* Main Content */}
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          {/* Menu on Left */}
          <TouchableOpacity onPress={toggleMenu}>
            <Ionicons name="menu" size={28} color="black" />
          </TouchableOpacity>

          <Text style={styles.title}>BodhaSoft-IAS</Text>

          {/* Back on Right */}
          <TouchableOpacity onPress={() => Alert.alert("Go Back")}>
            <Ionicons name="arrow-back" size={24} color="black" />
          </TouchableOpacity>
        </View>

        {/* GS Buttons */}
        <View style={styles.gsContainer}>
          <TouchableOpacity
            style={[styles.gsButton, { backgroundColor: "#0A79DF" }]}
          >
            <Text style={styles.gsText}>📘 GS1 - History & Culture</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.gsButton, { backgroundColor: "#26ae60" }]}
          >
            <Text style={styles.gsText}>📙 GS2 - Polity & Governance</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.gsButton, { backgroundColor: "#F79F1F" }]}
          >
            <Text style={styles.gsText}>📗 GS3 - Economy & Environment</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.gsButton, { backgroundColor: "#8e44ad" }]}
          >
            <Text style={styles.gsText}>📕 GS4 - Ethics & Integrity</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem}>
            <Ionicons name="home" size={24} color="#007AFF" />
            <Text style={[styles.navLabel, { color: "#007AFF" }]}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <FontAwesome5 name="book" size={22} color="black" />
            <Text style={styles.navLabel}>Courses</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <MaterialIcons name="event-note" size={24} color="black" />
            <Text style={styles.navLabel}>Planner</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Ionicons name="person" size={24} color="black" />
            <Text style={styles.navLabel}>Profile</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Left-Side Sliding Menu */}
      {menuVisible && (
        <Animated.View style={[styles.menuOverlay, { left: slideAnim }]}>
          <View style={styles.menu}>
            <TouchableOpacity
              onPress={() => Alert.alert("Profile")}
              style={styles.menuItem}
            >
              <Text style={styles.menuText}>My Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => Alert.alert("FAQs")}
              style={styles.menuItem}
            >
              <Text style={styles.menuText}>FAQs</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => Alert.alert("Terms & Conditions")}
              style={styles.menuItem}
            >
              <Text style={styles.menuText}>Terms & Conditions</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleCall} style={styles.menuItem}>
              <Text
                style={[
                  styles.menuText,
                  {
                    color: "#007AFF",
                    textDecorationLine: "underline",
                  },
                ]}
              >
                Call Us
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={toggleMenu} style={styles.closeButton}>
              <Text style={styles.closeText}>Close Menu</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    position: "relative",
  },
  gradientBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#F5F7FA",
    zIndex: -1,
  },
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    fontFamily: "IM FELL Great Primer SC",
    color: "#51c2f7",
  },
  gsContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  gsButton: {
    width: "90%",
    height: 60,
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    shadowColor: "#fff",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  gsText: {
    fontSize: 17,
    color: "#fff",
    fontWeight: "700",
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#ffffffbb",
  },
  navItem: {
    alignItems: "center",
  },
  navLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  menuOverlay: {
    position: "absolute",
    top: 0,
    width: width / 2,
    height: height / 1.09,
    backgroundColor: "#fff",
    zIndex: 999,
    borderRightWidth: 1, // now opens from left
    borderColor: "#ddd",
    elevation: 5,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
  },
  menu: {
    paddingTop: 30,
    paddingHorizontal: 15,
    flex: 1,
  },
  menuItem: {
    paddingVertical: 14,
  },
  menuText: {
    fontSize: 15, // reduced from 18
    fontWeight: "500",
  },
  closeButton: {
    marginTop: 30,
  },
  closeText: {
    fontSize: 14,
    color: "red",
    textAlign: "center",
  },
});