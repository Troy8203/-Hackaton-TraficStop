import {
    Checkbox,
    ControlField,
    Description,
    FieldError,
    Label,
} from "heroui-native";
import { type ForwardedRef, forwardRef } from "react";
import {
    type Control,
    type FieldPath,
    type FieldValues,
    useController,
} from "react-hook-form";
import { View } from "react-native";

export type CheckboxBaseFormProps<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
    control: Control<TFieldValues>;
    name: TName;
    label: string;
    description?: string;
    variant?: "primary" | "secondary";
    isDisabled?: boolean;
    containerClassName?: string;
};

const CheckboxBaseFormInner = <
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
    {
        control,
        name,
        label,
        description,
        variant = "primary",
        isDisabled,
        containerClassName,
    }: CheckboxBaseFormProps<TFieldValues, TName>,
    ref: ForwardedRef<View>,
) => {
    const {
        field: { onChange, value },
        fieldState: { invalid, error },
    } = useController({
        control,
        name,
    });

    return (
        <View className={containerClassName} ref={ref}>
            <ControlField
                isSelected={!!value}
                onSelectedChange={onChange}
                isDisabled={isDisabled}
            >
                <ControlField.Indicator>
                    <Checkbox
                        isInvalid={invalid}
                        variant={variant}
                        isDisabled={isDisabled}
                        className="mt-0.5"
                    />
                </ControlField.Indicator>

                <View className="flex-1 ml-3">
                    <Label isInvalid={invalid}>{label}</Label>

                    {description && (
                        <Description className="mt-0.5">{description}</Description>
                    )}
                </View>
            </ControlField>

            {error?.message && (
                <FieldError className="mt-2">{error.message}</FieldError>
            )}
        </View>
    );
};

export const CheckboxBaseForm = forwardRef(CheckboxBaseFormInner) as <
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
    props: CheckboxBaseFormProps<TFieldValues, TName> & {
        ref?: ForwardedRef<View>;
    },
) => React.ReactElement;

(CheckboxBaseForm as React.FC).displayName = "CheckboxBaseForm";
