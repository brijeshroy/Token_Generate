import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { tokenGenerator } from "./helpers/tokenGenerator";
import { validateRequester } from "./validators/validateRequester";

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  try {
    console.log(`Event is ${JSON.stringify(event)}`);
    console.log("Headers:", JSON.stringify(event.headers, null, 2));

    const requesterId: any = event.headers.requesterid;

    console.log("requesterId is", requesterId);

    validateRequester(requesterId);

    const token = tokenGenerator(requesterId);

    return {
      statusCode: 200,
      body: token,
    };
  } catch (error: unknown) {
    let statusCode, reason;
    if (error instanceof Error) {
      console.log(
        `Error Details are ${JSON.stringify(
          error,
          Object.getOwnPropertyNames(error)
        )}`
      );

      statusCode = 500;
      reason = error.message;
    } else {
      console.log(
        `Error is ${JSON.stringify(
          error,
          Object.getOwnPropertyNames(error)
        )}`
      );

      const errObj = error as { statusCode: number; details: string };
      statusCode = errObj.statusCode;
      reason = JSON.stringify(errObj.details);
    }

    return {
      statusCode,
      body: reason,
    };
  }
};
