// Strings
export const registerMustHaveUpper = "Must have at least one uppercase letter";
export const registerMustHaveNumber = "Must have at least one number";
export const registerMustHaveSpecial =
	"Must have at least one special character";
export const recoveryPasswordDontMatch = "Passwords do not match";
export const accessDenied = "You do not have permission to perform this action";

// Auth
export const authError = "Error logging in";

// Forms
export const formRequired = "This field is required";
export const formRequiredSelect = "You must select an option";
export const formRequiredFillAtLeastOne = "You must fill in at least one field";
export const formInternationalCellphone =
	"The phone number must be between 7 and 15 digits";
export const formMinChar = (min: number) =>
	`This field must be at least ${min} characters`;
export const formMaxChar = (max: number) =>
	`This field must be at most ${max} characters`;
export const formMinValue = (min: number) => `The minimum value is ${min}`;
export const formMaxValue = (max: number) => `The maximum value is ${max}`;
export const formAcceptedTerms = "You must accept the terms and conditions";
export const formPostalCode = "Invalid postal code";
export const formDateRange = (min: string, max: string) =>
	`The date must be between ${min} and ${max}`;
export const formNotEmpty = "This field cannot be empty";
export const formFormatInvalid = "The format is invalid";
export const formInvalidOption = "Invalid option";
export const formFormatInvalidEmail = "The email address format is invalid";
export const formNumberRange = (min: number, max: number) =>
	`The value must be between ${min} and ${max}`;
export const formFileSizeLimit = (limit: number) =>
	`The file size must be at most ${limit} MB`;
export const errorProcessingFile = "Error processing the file";
export const totalElements = (total: number) => `Showing ${total} elements`;
export const errorRequest = "Error making the request";
export const errorServer =
	"An error occurred while retrieving data from the server";

// Regex
export const regexEmail =
	/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
export const regexLettersAndNumbers = /^[a-zA-Z0-9\s]+$/;
export const regexLettersAndNumbersWithoutSpace = /^[a-zA-Z0-9]+$/;
export const regexWithoutSpecialChar = /^[a-zA-Z0-9\s]+$/;
export const regexCellphoneBo = /^[67]\d{7}$/;
export const regexInternationalCellphone = /^\d{7,15}$/;
export const regexComplementary = /^[0-9][A-Z]$/;
