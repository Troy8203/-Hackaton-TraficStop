import React from "react";
import { SvgXml, type SvgProps } from "react-native-svg";

const LucideCheckIcon = (props: Omit<SvgProps, "xml">) => {
  const xml = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 6L9 17l-5-5"/></svg>`;

  return <SvgXml xml={xml} {...props} />;
};

export default LucideCheckIcon;
