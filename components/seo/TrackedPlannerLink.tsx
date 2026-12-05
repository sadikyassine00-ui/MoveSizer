'use client';

import React from 'react';
import Link from 'next/link';
import { trackPlannerCtaClicked } from '@/lib/analytics/events';

interface TrackedPlannerLinkProps {
  href: string;
  placement: string;
  truckId?: string;
  className?: string;
  children: React.ReactNode;
}

export default function TrackedPlannerLink({
  href,
  placement,
  truckId,
  className,
  children,
}: TrackedPlannerLinkProps) {
  return (
    <Link
      href={href}
      onClick={() => trackPlannerCtaClicked(placement, truckId)}
      className={className}
    >
      {children}
    </Link>
  );
}
