import React from "react";
import { SvgXml, type SvgProps } from "react-native-svg";

const LucideCircleCheckIcon = (props: Omit<SvgProps, "xml">) => {
  const xml = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m9 12l2 2l4-4"/></g></svg>`;

  return <SvgXml xml={xml} {...props} />;
};

export default LucideCircleCheckIcon;
