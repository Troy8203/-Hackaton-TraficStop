import RNSvg, {
	Circle as RNCircle,
	Ellipse as RNEllipse,
	G as RNG,
	Line as RNLine,
	Path as RNPath,
	Rect as RNRect,
} from "react-native-svg";
import { withUniwind } from "uniwind";

/**
 * SVG components with className support via withUniwind.
 *
 * Import from here instead of "react-native-svg":
 *   import { Svg, Path, Circle, G } from "@/core/components/svg";
 *
 * Usage:
 *   <Svg className="w-20 h-20" viewBox="0 0 100 100">
 *     <Path fillClassName="accent-foreground dark:accent-background" d="..." />
 *     <Circle strokeClassName="accent-danger" cx="50" cy="50" r="40" />
 *   </Svg>
 *
 * Use the accent-* prefix for colors:
 *   fillClassName="accent-background dark:accent-foreground"
 *   strokeClassName="accent-red-500"
 */

const svgShapeMapping = {
	fill: {
		fromClassName: "fillClassName",
		styleProperty: "accentColor" as const,
	},
	stroke: {
		fromClassName: "strokeClassName",
		styleProperty: "accentColor" as const,
	},
};

export const Svg = withUniwind(RNSvg);
export const Path = withUniwind(RNPath, svgShapeMapping);
export const Circle = withUniwind(RNCircle, svgShapeMapping);
export const Rect = withUniwind(RNRect, svgShapeMapping);
export const Ellipse = withUniwind(RNEllipse, svgShapeMapping);
export const Line = withUniwind(RNLine, svgShapeMapping);
export const G = withUniwind(RNG);
