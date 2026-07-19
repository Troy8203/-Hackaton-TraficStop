import React from "react";
import { SvgXml, type SvgProps } from "react-native-svg";

const LucideMenuIcon = (props: Omit<SvgProps, "xml">) => {
  const xml = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5h16M4 12h16M4 19h16"/></svg>`;

  return <SvgXml xml={xml} {...props} />;
};

export default LucideMenuIcon;
