import { clipboard } from "@tauri-apps/api";
import { t } from "i18next";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import Icon from "../../components/Icon";
import StaticModal from "../../components/StaticModal";
import Text from "../../components/Text";
import { images } from "../../constants/images";
import { useAddThirdPartyServerModal } from "../../states/addThirdPartyServerModal";
import { usePersistentServers } from "../../states/servers";
import Dialog from "../Legacy/Dialog";
import {
  LegacyAction,
  LegacyActions,
  LegacyButton,
  LegacyField,
  LegacyTextInput,
  legacyInput,
} from "../Legacy/Controls";
import { useTheme } from "../../states/theme";
import { sc } from "../../utils/sizeScaler";
import { Log } from "../../utils/logger";
import { Server } from "../../utils/types";
import {
  isValidDomain,
  validateServerAddressIPv4,
} from "../../utils/validation";

const AddThirdPartyServerModal = () => {
  const { visible, showAddThirdPartyServer } = useAddThirdPartyServerModal();
  const { height, width } = useWindowDimensions();
  const { theme, isLegacy } = useTheme();
  const editVersion = useRef(0);
  const [serverAddress, setServerAddress] = useState("");
  const { addToFavorites } = usePersistentServers();

  useEffect(() => {
    if (!visible) return;
    let active = true;
    const requestVersion = editVersion.current;
    clipboard
      .readText()
      .then((text) => {
        if (active && text && editVersion.current === requestVersion) {
          setServerAddress(text);
        }
      })
      .catch((error) =>
        Log.debug("Unable to read server address from clipboard", error)
      );
    return () => {
      active = false;
    };
  }, [visible]);

  function handleAddressChange(value: string) {
    editVersion.current++;
    setServerAddress(value);
  }

  const addServer = useCallback(() => {
    const serverInfo: Server = {
      ip: "",
      port: 0,
      hostname: "No information",
      playerCount: 0,
      maxPlayers: 0,
      gameMode: "-",
      language: "-",
      hasPassword: false,
      version: "-",
      usingOmp: false,
      partner: false,
      ping: 0,
      players: [],
      password: "",
      rules: {} as Server["rules"],
    };

    if (serverAddress.length) {
      if (serverAddress.includes(":")) {
        const data = serverAddress.split(":");
        serverInfo.ip = data[0];
        serverInfo.port = parseInt(data[1]);
        serverInfo.hostname += ` (${serverInfo.ip}:${serverInfo.port})`;
      } else {
        if (
          validateServerAddressIPv4(serverAddress) ||
          isValidDomain(serverAddress)
        ) {
          serverInfo.ip = serverAddress;
          serverInfo.port = 7777;
          serverInfo.hostname += ` (${serverInfo.ip}:${serverInfo.port})`;
        }
      }

      addToFavorites(serverInfo);
      showAddThirdPartyServer(false);
    }
  }, [serverAddress, addToFavorites, showAddThirdPartyServer]);

  const dynamicStyles = useMemo(
    () => ({
      container: {
        top: height / 2 - 90 - 25,
        left: width / 2 - 160,
        backgroundColor: theme.secondary,
      },
      textInput: {
        color: theme.textPrimary,
        backgroundColor: theme.textInputBackgroundColor,
      },
      addButton: {
        backgroundColor: theme.primary,
      },
    }),
    [height, width, theme]
  );

  if (!visible) {
    return null;
  }

  if (isLegacy)
    return (
      <Dialog
        title={t("legacy_add_server")}
        onClose={() => showAddThirdPartyServer(false)}
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            addServer();
          }}
        >
          <LegacyField label={t("legacy_server_address")}>
            <LegacyTextInput
              dataSet={{ initialFocus: "" }}
              style={legacyInput}
              value={serverAddress}
              placeholder="127.0.0.1:7777"
              onChangeText={handleAddressChange}
            />
          </LegacyField>
          <LegacyActions>
            <LegacyAction
              label={t("cancel")}
              onPress={() => showAddThirdPartyServer(false)}
            />
            <LegacyButton type="submit" primary>
              {t("add")}
            </LegacyButton>
          </LegacyActions>
        </form>
      </Dialog>
    );

  return (
    <StaticModal
      label={t("legacy_add_server")}
      onDismiss={() => showAddThirdPartyServer(false)}
    >
      <View style={[styles.container, dynamicStyles.container]}>
        <Icon image={images.icons.favorite} size={30} />
        <View style={styles.descriptionContainer}>
          <Text color={theme.textPrimary} size={2}>
            {t("add_server_modal_description_1")}
          </Text>
          <Text color={theme.textPrimary} size={2}>
            {t("add_server_modal_description_2")}
          </Text>
        </View>
        <TextInput
          placeholder={"IP:Port"}
          placeholderTextColor={theme.textPlaceholder}
          value={serverAddress}
          onSubmitEditing={addServer}
          onChangeText={handleAddressChange}
          style={[styles.textInput, dynamicStyles.textInput]}
        />
        <TouchableOpacity
          style={[styles.addButton, dynamicStyles.addButton]}
          onPress={addServer}
        >
          <Text semibold color={"#FFFFFF"} size={2}>
            {t("add")}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => showAddThirdPartyServer(false)}
        >
          <Icon
            image={images.icons.close}
            size={sc(20)}
            color={theme.textSecondary}
          />
        </TouchableOpacity>
      </View>
    </StaticModal>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    height: 180,
    width: 320,
    borderRadius: sc(10),
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.9,
    shadowRadius: 10,
    alignItems: "center",
    overflow: "hidden",
    paddingVertical: sc(11),
  },
  descriptionContainer: {
    width: 300,
    marginTop: sc(10),
  },
  textInput: {
    fontFamily: "Proxima Nova Regular",
    fontSize: sc(17),
    paddingHorizontal: sc(10),
    marginTop: sc(10),
    width: 300,
    height: sc(38),
    borderRadius: sc(5),
    // @ts-ignore
    outlineStyle: "none",
  },
  addButton: {
    width: 300,
    height: sc(38),
    marginTop: sc(10),
    borderRadius: sc(5),
    justifyContent: "center",
    alignItems: "center",
  },
  closeButton: {
    position: "absolute",
    top: sc(15),
    right: sc(15),
    height: sc(20),
    width: sc(20),
  },
});

export default AddThirdPartyServerModal;
