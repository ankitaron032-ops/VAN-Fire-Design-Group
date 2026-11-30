import React from 'react';
import {
  Droplets,
  Gauge,
  Cog,
  ArrowUpDown,
  GitBranch,
  Box,
  FileSpreadsheet,
  ClipboardCheck,
  SearchCheck,
} from 'lucide-react';
import { ServiceItem } from '../data/siteData';

interface ServiceIconProps {
  iconKey: ServiceItem['iconKey'];
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({
  iconKey,
  className = 'w-5 h-5',
}) => {
  switch (iconKey) {
    case 'sprinkler':
      return <Droplets className={className} aria-hidden="true" />;
    case 'hydraulic':
      return <Gauge className={className} aria-hidden="true" />;
    case 'pump':
      return <Cog className={className} aria-hidden="true" />;
    case 'standpipe':
      return <ArrowUpDown className={className} aria-hidden="true" />;
    case 'underground':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'bim':
      return <Box className={className} aria-hidden="true" />;
    case 'shop':
      return <FileSpreadsheet className={className} aria-hidden="true" />;
    case 'asbuilt':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'review':
      return <SearchCheck className={className} aria-hidden="true" />;
  }
};
