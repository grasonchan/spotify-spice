import { toMediaVolume } from '@/utils/media.js';

export const GREETING = 'Hi~ Spotify ☺️';
export const NO_MORE_TRACKS = 'No More Tracks';
export const FALLBACK_VOLUME = {
  volume: 0.5,
  mediaVolume: toMediaVolume(0.5),
};

export const HEART_STATUS = {
  DEFAULT: 0,
  COLLECTED: 1,
  DISABLED: 2,
};

export const MEDIA_STATUS = {
  IDLE: 'IDLE',
  LOADING: 'LOADING',
  PLAYING: 'PLAYING',
};
