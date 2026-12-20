import { useEffect, useRef } from 'react';
import {
  getLocalDevice,
  isActiveDeviceLocal,
} from '@/lib/spicetify.js';
import { volumeUpdate } from '@/subscribers/index.js';
import { isValidVolume, toMediaVolume } from '@/utils/media.js';

export const useVolumeSync = (onChange) => {
  const callbackRef = useRef(onChange);
  callbackRef.current = onChange;

  useEffect(() => {
    const syncVolume = (volume) => {
      const resolvedVolume = isValidVolume(volume)
        ? volume
        : getLocalDevice().volume;
      callbackRef.current?.({
        volume: resolvedVolume,
        mediaVolume: toMediaVolume(resolvedVolume),
      });
    };

    const unsubscribe = volumeUpdate((event) => {
      const { volume } = event.data;
      if (!isActiveDeviceLocal()) return;
      syncVolume(volume);
    });

    syncVolume(getLocalDevice().volume);

    return unsubscribe;
  }, []);
};
