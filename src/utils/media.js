export const isValidVolume = (volume) =>
  Number.isFinite(volume) && volume >= 0 && volume <= 1;

export const toMediaVolume = (volume) => volume ** 3;
