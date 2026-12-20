import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ContextMenu,
  originPlayer,
  Platform,
  SVGIcons,
  URI,
} from '@/lib/spicetify.js';
import { TooltipWrapper } from '@/lib/host-components.js';
import { MEDIA_STATUS } from '@/config/constants.js';
import { useAudioPreview } from './use-audio-preview.js';
import SVGButton from '@/components/shared/svg-button.js';
import { ProgressCircle } from '@/components/shared/progress/index.js';
import VolumeWarningDialog from './volume-warning-dialog.js';
import { AUDIO_PREVIEW_WARNING_ACKNOWLEDGED_KEY } from './constants.js';
import './audio-preview.css';

const activeClassName = 'tp-audio-preview-active';
const inClassName = 'tp-audio-preview-in';

const AudioPreview = ({
  container,
  playStatus,
  onPreviewStart,
  onPreviewEnd,
}) => {
  const [isRendered, setIsRendered] = useState(false);
  const [isWarningVisible, setIsWarningVisible] = useState(false);
  const pendingTrackUriRef = useRef('');
  const warningAcknowledgedRef = useRef(false);

  const { status, track, progress, exit, startPreview } =
    useAudioPreview({
      playStatus,
      onStart: () => {
        setIsRendered(true);
        onPreviewStart?.();
      },
      onEnd: onPreviewEnd,
    });

  const confirmPreviewWarning = () => {
    const trackUri = pendingTrackUriRef.current;
    setIsWarningVisible(false);
    pendingTrackUriRef.current = '';
    warningAcknowledgedRef.current = true;
    try {
      localStorage.setItem(
        AUDIO_PREVIEW_WARNING_ACKNOWLEDGED_KEY,
        'true'
      );
    } catch (error) {
      console.warn(
        '[Track Peek]: Failed to save volume warning acknowledgement.',
        error
      );
    }
    startPreview(trackUri);
  };

  const cancelPreviewWarning = () => {
    setIsWarningVisible(false);
    pendingTrackUriRef.current = '';
  };

  useEffect(() => {
    try {
      warningAcknowledgedRef.current =
        localStorage.getItem(AUDIO_PREVIEW_WARNING_ACKNOWLEDGED_KEY) ===
        'true';
    } catch (error) {
      console.warn(
        '[Track Peek]: Failed to read volume warning acknowledgement.',
        error
      );
    }
  }, []);

  useEffect(() => {
    const onMenuItemClick = ([trackUri]) => {
      if (warningAcknowledgedRef.current) {
        startPreview(trackUri);
        return;
      }
      setIsWarningVisible(true);
      pendingTrackUriRef.current = trackUri;
    };

    const menuItem = new ContextMenu.Item(
      'Preview audio',
      onMenuItemClick,
      ([uri]) =>
        URI.isTrack(uri) &&
        !Platform.History.location.state?.watchFeed?.isOpen,
      SVGIcons.nowPlaying
    );
    menuItem.register();

    return () => menuItem.deregister();
  }, [startPreview]);

  const handleTransitionEnd = (event) => {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== 'opacity' ||
      container.classList.contains(inClassName)
    ) {
      return;
    }
    setIsRendered(false);
    container.classList.remove(activeClassName);
  };

  useLayoutEffect(() => {
    if (!container || status === MEDIA_STATUS.IDLE) return;
    container.classList.add(activeClassName);
    const rafId = requestAnimationFrame(() =>
      container.classList.add(inClassName)
    );
    return () => {
      cancelAnimationFrame(rafId);
      container.classList.remove(inClassName);
    };
  }, [container, status]);

  useEffect(
    () => () =>
      container?.classList.remove(activeClassName, inClassName),
    [container]
  );

  const disabled = status !== MEDIA_STATUS.PLAYING;

  const generalControls = [
    {
      icon: 'addToQueue',
      label: 'Add to queue',
      onClick: async () => {
        await originPlayer.addToQueue([{ uri: track.trackUri }]);
        exit();
      },
      disabled,
    },
    {
      icon: 'play',
      label: 'Play now',
      onClick: async () => {
        await originPlayer.playAsNextInQueue([{ uri: track.trackUri }]);
      },
      disabled,
    },
  ];

  return (
    <>
      {container &&
        isRendered &&
        createPortal(
          <div
            className="tp-audio-preview"
            onTransitionEnd={handleTransitionEnd}
          >
            <TooltipWrapper
              label={
                <>
                  {track?.name}
                  {track?.artists && (
                    <span
                      style={{
                        fontSize: 12,
                        color: 'var(--spice-subtext)',
                      }}
                    >{` · ${track.artists.join(', ')}`}</span>
                  )}
                </>
              }
              placement="top"
              disabled={disabled}
            >
              <div className="tp-audio-preview-metadata">
                <div className="tp-audio-preview-cover">
                  {track?.coverUrl && (
                    <img
                      src={track.coverUrl}
                      alt="cover"
                      width={24}
                      height={24}
                    />
                  )}
                </div>
                <span className="tp-audio-preview-title">
                  {track?.name ?? 'Loading...'}
                </span>
              </div>
            </TooltipWrapper>
            <div className="tp-audio-preview-controls">
              {generalControls.map(
                ({ icon, label, onClick, disabled = false }) => (
                  <SVGButton
                    key={label}
                    icon={SVGIcons[icon]}
                    tooltipProps={{ label }}
                    disabled={disabled}
                    onClick={onClick}
                  />
                )
              )}
              <ProgressCircle size={26} progress={progress}>
                <SVGButton
                  icon={SVGIcons.pause}
                  svgProps={{ width: 12, height: 12 }}
                  tooltipProps={{ label: 'Stop' }}
                  onClick={exit}
                />
              </ProgressCircle>
            </div>
          </div>,
          container
        )}
      <VolumeWarningDialog
        visible={isWarningVisible}
        onCancel={cancelPreviewWarning}
        onConfirm={confirmPreviewWarning}
      />
    </>
  );
};

export default AudioPreview;
