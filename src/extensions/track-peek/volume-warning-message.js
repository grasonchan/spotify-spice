const VolumeWarningMessage = () => (
  <>
    <p>
      If an audio preview is playing on this device while you use
      Spotify on another device to switch playback devices, the preview
      volume can <strong>briefly jump to maximum</strong> before
      returning to its previous level.{' '}
      <strong>
        This may be unexpectedly loud, especially when using headphones.
      </strong>
    </p>
    <p>
      <strong>
        Stop the preview before switching devices from another device.
      </strong>
    </p>
  </>
);

export default VolumeWarningMessage;
