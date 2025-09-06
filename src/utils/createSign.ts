import crypto from "crypto";
import { timeNow } from "./timestamp";

export const signedParams = (app_secret:string,params:Record<string, any>) => {
    const sortedParams: Record<string, string | number | undefined> = {};
    const timestamp = timeNow()
    params['timestamp'] =timestamp


    function normalizeValue(val: any): string {
      if (Array.isArray(val) || typeof val === "object") {
        return JSON.stringify(val); // ensures arrays & objects are stringified properly
      }
      return String(val);
    }


    Object.keys(params)
      .sort()
      .forEach((key) => {
        sortedParams[key] = normalizeValue(params[key as keyof typeof params]);
      });

    const reqStr = Object.entries(sortedParams)
      .map(([k, v]) => `${k}${v}`)
      .join("");

    const signStr = app_secret + reqStr + app_secret;

    const sign = crypto
      .createHash("md5")
      .update(signStr, "utf-8")
      .digest("hex")
      .toUpperCase();

    params.sign = sign;
    return params;
}
