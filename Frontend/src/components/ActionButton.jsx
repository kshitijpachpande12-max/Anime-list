import React, { useRef } from 'react';
import { Link } from 'react-router';
import { burstParticles, useMagnetic } from '../lib/motion';

const ActionButton = ({
  children,
  className = '',
  variant = 'primary',
  magnetic = false,
  burst = false,
  as = 'button',
  to,
  onClick,
  ...rest
}) => {
  const ref = useRef(null);
  const mag = useMagnetic(4);

  const handleClick = (e) => {
    if (burst) burstParticles(ref.current, 20);
    onClick?.(e);
  };

  const props = {
    ref,
    className: `btn btn-${variant} ${magnetic ? 'is-magnetic' : ''} ${className}`.trim(),
    onClick: handleClick,
    ...(magnetic ? { onPointerMove: mag.onPointerMove, onPointerLeave: mag.onPointerLeave } : {}),
    ...rest,
  };

  if (as === 'link') return <Link to={to} {...props}>{children}</Link>;
  return <button type='button' {...props}>{children}</button>;
};

export default ActionButton;
