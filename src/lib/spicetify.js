export const {
  classnames,
  URI,
  Config: cliConfig,
  Platform,
  Player,
  Menu: ProfileMenu,
  ContextMenu,
  showNotification,
  SVGIcons,
} = Spicetify;

const { ConnectDevicesAPI } = Platform;

export const { origin: originPlayer } = Player;

export const queueGetter = () => Spicetify.Queue;

export const isActiveDeviceLocal = () =>
  ConnectDevicesAPI.getActiveDevice().isLocal;

export const getLocalDevice = () =>
  ConnectDevicesAPI.getDevices().find((device) => device.isLocal);
