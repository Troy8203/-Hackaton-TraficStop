import type React from "react";
import { type StyleProp, StyleSheet, type TextStyle } from "react-native";
import { cn } from "tailwind-variants";
import { withUniwind } from "uniwind";

const iconsContext = require.context("../../shared/icons", true, /\.tsx$/);

type IconWrapperProps = {
	component: React.ElementType;
	extractedColor?: string;
	customColor?: string;
	width?: number;
	height?: number;
	className?: string;
	style?: StyleProp<TextStyle>;
};

const IconWrapper = ({
	component: SvgComponent,
	extractedColor,
	customColor,
	style,
	...props
}: IconWrapperProps) => {
	const flattenedStyle = StyleSheet.flatten(style || {});
	const styleColor = flattenedStyle.color;

	return (
		<SvgComponent
			color={customColor || styleColor || extractedColor}
			style={style}
			{...props}
		/>
	);
};

const StyledWrapper = withUniwind(IconWrapper, {
	extractedColor: {
		fromClassName: "className",
		styleProperty: "color",
	},
});

type Props = {
	icon: string;
	size?: number;
	color?: string;
	className?: string;
	style?: StyleProp<TextStyle>;
};

export default function Icon({
	icon,
	size = 25,
	color,
	className,
	style,
}: Props) {
	if (!icon?.includes(":")) {
		console.warn(`Invalid icon: ${icon}`);
		return null;
	}

	const [collection, name] = icon.split(":");

	let SvgIcon: React.ElementType;

	try {
		SvgIcon = iconsContext(`./${collection}/${name}.tsx`).default;
	} catch {
		console.warn(`Icon was not found: ${icon}`);
		return null;
	}

	return (
		<StyledWrapper
			component={SvgIcon}
			width={size}
			height={size}
			customColor={color}
			style={style}
			className={cn("text-foreground", className)}
		/>
	);
}
