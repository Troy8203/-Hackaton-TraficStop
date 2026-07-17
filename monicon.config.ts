import type { MoniconConfig } from "@monicon/core";
import { clean, reactNative } from "@monicon/core/plugins";

import iconsData from "./src/shared/constants/icons/icons.json";

const iconList = Object.values(iconsData);

export default {
	icons: iconList,
	plugins: [
		clean({ patterns: ["src/shared/icons"] }),
		reactNative({ outputPath: "src/shared/icons" }),
	],
} satisfies MoniconConfig;
