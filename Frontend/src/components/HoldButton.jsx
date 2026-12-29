import React from 'react';
import { Check, Trash2 } from 'lucide-react';
import { useHoldConfirm } from '../lib/useHoldConfirm';

const HoldButton = ({
  onHold,
  onRequestConfirm,
  label = 'Remove',
  holdingLabel = 'Hold to remove',
  disabled = false,
  className = '',
}) => {
  const { holding, holdProps } = useHoldConfirm({ onHold, onRequestConfirm, disabled });
  return (
    <button
      type='button'
      className={`btn btn-danger hold-btn ${holding ? 'is-holding' : ''} ${className}`.trim()}
      disabled={disabled}
      title={`Press and hold to remove, or click to confirm`}
      {...holdProps}
    >
      <span className='hold-progress' aria-hidden='true' />
      <span className='hold-icon' aria-hidden='true'>
        <Trash2 className='size-4 hold-icon-default' />
        <Check className='size-4 hold-icon-done' />
      </span>
      <span>{holding ? holdingLabel : label}</span>
    </button>
  );
};

export default HoldButton;
