import {
  ButtonPrimary,
  ButtonTertiary,
} from '@/lib/host-components.js';
import Modal from '@/components/shared/modal.js';
import VolumeWarningMessage from './volume-warning-message.js';
import './volume-warning-dialog.css';

const VolumeWarningDialog = ({ visible, onCancel, onConfirm }) => (
  <Modal
    title="Volume warning"
    visible={visible}
    onClose={onCancel}
    closedby="closerequest"
  >
    <div className="tp-preview-warning">
      <VolumeWarningMessage />
    </div>
    <div className="tp-preview-warning-actions">
      <ButtonTertiary size="small" onClick={onCancel}>
        Cancel
      </ButtonTertiary>
      <ButtonPrimary
        size="small"
        colorSet="invertedLight"
        onClick={onConfirm}
      >
        Continue
      </ButtonPrimary>
    </div>
  </Modal>
);

export default VolumeWarningDialog;
