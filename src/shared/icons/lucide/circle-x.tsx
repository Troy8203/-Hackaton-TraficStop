import React from "react";
import { SvgXml, type SvgProps } from "react-native-svg";

const LucideCircleXIcon = (props: Omit<SvgProps, "xml">) => {
  const xml = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m15 9l-6 6m0-6l6 6"/></g></svg>`;

  return <SvgXml xml={xml} {...props} />;
};

export default LucideCircleXIcon;
