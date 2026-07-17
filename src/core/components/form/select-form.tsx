import { Description, FieldError, Label, Select } from "heroui-native";
import { type ForwardedRef, forwardRef, useMemo } from "react";
import {
    type Control,
    type FieldPath,
    type FieldValues,
    useController,
} from "react-hook-form";
import { View } from "react-native";

export type SelectOption = {
    value: string;
    label: string;
};

export type SelectBaseFormProps<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
    control: Control<TFieldValues>;
    name: TName;
    options: SelectOption[];
    label?: string;
    placeholder?: string;
    description?: string;
    presentation?: "popover" | "bottom-sheet" | "dialog";
    variant?: "default" | "unstyled";
    isDisabled?: boolean;
    containerClassName?: string;
};

const SelectBaseFormInner = <
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
    {
        control,
        name,
        options,
        label,
        description,
        placeholder = "Selecciona una opción",
        presentation = "popover",
        variant = "default",
        isDisabled,
        containerClassName,
    }: SelectBaseFormProps<TFieldValues, TName>,
    ref: ForwardedRef<View>,
) => {
    const {
        field: { onChange, value },
        fieldState: { invalid, error },
    } = useController({
        control,
        name,
    });

    const selectedOption = useMemo(() => {
        if (!value) return undefined;
        return options.find((opt) => opt.value === value);
    }, [value, options]);

    const handleValueChange = (option?: SelectOption | SelectOption[] | null) => {
        if (!option) {
            onChange(undefined);
            return;
        }

        if (Array.isArray(option)) {
            onChange(option.map((opt) => opt.value));
        } else {
            onChange(option.value);
        }
    };

    return (
        <View ref={ref} className={`w-full ${containerClassName || ""}`}>
            {label && (
                <Label isInvalid={invalid} className="mb-1.5">
                    {label}
                </Label>
            )}

            <Select
                value={selectedOption}
                onValueChange={handleValueChange}
                isDisabled={isDisabled}
                presentation={presentation}
            >
                <Select.Trigger
                    variant={variant}
                    className={invalid && variant === "default" ? "border-danger" : ""}
                >
                    <Select.Value placeholder={placeholder} />
                    <Select.TriggerIndicator />
                </Select.Trigger>

                <Select.Portal>
                    <Select.Overlay />

                    <Select.Content presentation={presentation}>
                        {presentation === "dialog" && <Select.Close />}

                        {label && presentation !== "popover" && (
                            <Select.ListLabel className="mb-2">{label}</Select.ListLabel>
                        )}

                        {options.map((opt) => (
                            <Select.Item key={opt.value} value={opt.value} label={opt.label}>
                                <Select.ItemLabel />
                                <Select.ItemIndicator />
                            </Select.Item>
                        ))}
                    </Select.Content>
                </Select.Portal>
            </Select>

            {description && <Description className="mt-1">{description}</Description>}

            {error?.message && (
                <FieldError className="mt-1">{error.message}</FieldError>
            )}
        </View>
    );
};

export const SelectBaseForm = forwardRef(SelectBaseFormInner) as <
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
    props: SelectBaseFormProps<TFieldValues, TName> & {
        ref?: ForwardedRef<View>;
    },
) => React.ReactElement;

(SelectBaseForm as React.FC).displayName = "SelectBaseForm";
