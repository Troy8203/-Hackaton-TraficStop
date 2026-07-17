import { router } from "expo-router";
import { Button, cn, Typography } from "heroui-native";
import { View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import Icon from "@/core/components/icon";
import { Icons } from "@/shared/constants/icons/icons";

interface Props {
	children: React.ReactNode;
	topContent?: React.ReactNode;
	endContent?: React.ReactNode;
	showBackButton?: boolean;
	startHeader?: React.ReactNode;
	endHeader?: React.ReactNode;
	title: string;
	classNames?: ClassNames;
	className?: string;
	isStatic?: boolean;
	hideHeader?: boolean;
}

interface ClassNames {
	content?: string;
	header?: string;
	title?: string;
}

export default function AppScreen({
	children,
	topContent,
	endContent,
	startHeader,
	endHeader,
	showBackButton = false,
	title,
	classNames,
	className,
	isStatic = false,
	hideHeader,
}: Props) {
	const ContentWrapper = isStatic ? View : ScrollView;
	const wrapperProps = isStatic
		? { className: "flex-1 bg-background" }
		: {
			className: "flex-1 bg-background",
			showsVerticalScrollIndicator: true,
			contentContainerStyle: { flexGrow: 1, paddingBottom: 24 },
		};

	return (
		<View className={cn(className, "flex-1 bg-background flex gap-2")}>
			{topContent ? (
				topContent
			) : hideHeader ? null : (
				<View
					className={cn(
						classNames?.header,
						"flex-row items-center justify-between relative gap-2 my-2",
					)}
				>
					{startHeader
						? startHeader
						: showBackButton && (
							<Button
								variant="ghost"
								className="h-auto ml-2"
								isIconOnly
								onPress={router.back}
							>
								<Icon icon={Icons.ARROW_LEFT} />
							</Button>
						)}
					<Typography.Heading
						type="h2"
						className={cn(
							classNames?.title,
							"flex-1",
							!showBackButton && "pl-2",
						)}
					>
						{title}
					</Typography.Heading>
					{endHeader}
				</View>
			)}
			<ContentWrapper {...wrapperProps}>
				<View className={cn(classNames?.content, "flex-1 mx-4")}>
					{children}
				</View>
			</ContentWrapper>
			{endContent}
		</View>
	);
}
