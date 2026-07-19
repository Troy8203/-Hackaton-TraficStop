import React from "react";
import { SvgXml, type SvgProps } from "react-native-svg";

const LucideArrowLeftIcon = (props: Omit<SvgProps, "xml">) => {
  const xml = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m12 19l-7-7l7-7m7 7H5"/></svg>`;

  return <SvgXml xml={xml} {...props} />;
};

export default LucideArrowLeftIcon;
