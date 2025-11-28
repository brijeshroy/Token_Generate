import Joi from "joi";

export const validateRequester = (id: any) => {
  const { error, value } = Joi.string().required().validate(id);

  if (error) {
    console.log(`Error in Header is ${error}`);
    throw {
      statusCode: 400,
      details: error.details[0],
    };
  } else {
    console.log(`Value is ${value}`);
  }
};
