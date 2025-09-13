import { FormInstance } from "antd";

type ApiResponseType = {
  response?: {
    data?: {
      errors?: Record<string, string>;
    };
  };
};

export const handleFormErrors = (
  form: FormInstance<Record<string, string>>,
  errors: ApiResponseType | null
) => {
  const errorsFromAPI = errors?.response?.data?.errors;
  if (errorsFromAPI) {
    // const errors = error?.response?.data?.errors;
    Object.keys(errorsFromAPI).forEach((fieldName) => {
      form.setFields([
        {
          name: fieldName,
          errors: [errorsFromAPI[fieldName]],
        },
      ]);
    });
  }
};
