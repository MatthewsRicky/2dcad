import React, { ComponentType, SVGProps } from 'react'

export type navlinks = {
  name: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}[]