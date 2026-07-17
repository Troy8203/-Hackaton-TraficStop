import {
    Description,
    FieldError,
    Label,
    TextArea,
    TextField,
} from "heroui-native";
import { type ForwardedRef, forwardRef } from "react";
import {
    type Control,
    type FieldPath,
    type FieldValues,
    useController,
} from "react-hook-form";
import type { TextInput, TextInputProps } from "react-native";

export type TextAreaBaseFormProps<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = Omit<TextInputProps, "value" | "onChangeText" | "onBlur"> & {
    control: Control<TFieldValues>;
    name: TName;
    label?: string;
    description?: string;
    containerClassName?: string;
    inputClassName?: string;
    isRequired?: boolean;
    variant?: "primary" | "secondary";
};

const TextAreaBaseFormInner = <
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
    {
        control,
        name,
        label,
        description,
        containerClassName,
        inputClassName,
        isRequired,
        variant = "primary",
        ...props
    }: TextAreaBaseFormProps<TFieldValues, TName>,
    ref: ForwardedRef<TextInput>,
) => {
    const {
        field: { onBlur, onChange, ref: fieldRef, value },
        fieldState: { error, invalid },
    } = useController({
        control,
        name,
    });

    const setRefs = (e: TextInput | null) => {
        fieldRef(e);
        if (typeof ref === "function") {
            ref(e);
        } else if (ref) {
            ref.current = e;
        }
    };

    return (
        <TextField
            isRequired={isRequired}
            isInvalid={invalid}
            className={containerClassName}
        >
            {label && <Label>{label}</Label>}

            <TextArea
                ref={setRefs}
                value={value ?? ""}
                onChangeText={onChange}
                onBlur={onBlur}
                variant={variant}
                className={inputClassName}
                style={{ minHeight: 100 }}
                {...props}
            />

            {description && <Description>{description}</Description>}

            {error?.message && <FieldError>{error.message}</FieldError>}
        </TextField>
    );
};

export const TextAreaBaseForm = forwardRef(TextAreaBaseFormInner) as <
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
    props: TextAreaBaseFormProps<TFieldValues, TName> & {
        ref?: ForwardedRef<TextInput>;
    },
) => React.ReactElement;

(TextAreaBaseForm as React.FC).displayName = "TextAreaBaseForm";
