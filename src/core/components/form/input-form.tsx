import {
    Description,
    FieldError,
    Input,
    Label,
    TextField,
} from "heroui-native";
import { type ForwardedRef, forwardRef, type ReactNode } from "react";
import {
    type Control,
    type FieldPath,
    type FieldValues,
    useController,
} from "react-hook-form";
import { type TextInput, type TextInputProps, View } from "react-native";

export type InputBaseFormProps<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = Omit<TextInputProps, "value" | "onChangeText" | "onBlur"> & {
    control: Control<TFieldValues>;
    name: TName;
    label?: string;
    description?: string;
    startContent?: ReactNode;
    endContent?: ReactNode;
    containerClassName?: string;
    inputClassName?: string;
    isRequired?: boolean;
    variant?: "primary" | "secondary";
};

const InputBaseFormInner = <
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
    {
        control,
        name,
        label,
        description,
        startContent,
        endContent,
        containerClassName,
        inputClassName,
        isRequired,
        variant = "primary",
        ...props
    }: InputBaseFormProps<TFieldValues, TName>,
    ref: ForwardedRef<TextInput>,
) => {
    const {
        field: { onBlur, onChange, ref: fieldRef, value },
        fieldState: { error, invalid },
    } = useController({
        control,
        name,
    });

    const hasGroup = Boolean(startContent || endContent);

    const setRefs = (e: TextInput | null) => {
        fieldRef(e);
        if (typeof ref === "function") {
            ref(e);
        } else if (ref) {
            ref.current = e;
        }
    };


    const paddingClass = [startContent ? "pl-10" : "", endContent ? "pr-10" : ""]
        .join(" ")
        .trim();

    return (
        <TextField
            isRequired={isRequired}
            isInvalid={invalid}
            className={containerClassName}
        >
            {label && <Label>{label}</Label>}

            {hasGroup ? (
                <View className="w-full flex-row items-center">
                    {startContent && (
                        <View className="absolute left-3.5 z-10 pointer-events-none">
                            {startContent}
                        </View>
                    )}

                    <Input
                        ref={setRefs}
                        value={value ?? ""}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        variant={variant}
                        className={`flex-1 ${paddingClass} ${inputClassName || ""}`}
                        {...props}
                    />

                    {endContent && (
                        <View className="absolute right-4 z-10">{endContent}</View>
                    )}
                </View>
            ) : (
                <Input
                    ref={setRefs}
                    value={value ?? ""}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    variant={variant}
                    className={inputClassName}
                    {...props}
                />
            )}

            {description && <Description>{description}</Description>}

            {error?.message && <FieldError>{error.message}</FieldError>}
        </TextField>
    );
};

export const InputBaseForm = forwardRef(InputBaseFormInner) as <
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
    props: InputBaseFormProps<TFieldValues, TName> & {
        ref?: ForwardedRef<TextInput>;
    },
) => React.ReactElement;

(InputBaseForm as React.FC).displayName = "InputBaseForm";
