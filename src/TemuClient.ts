import { type TemuConfig } from "@/types/index"
import { signedParams } from "./utils/createSign"
import {
    adsEndpoint, 
    authorizationEndpoint, 
    fulfillmentEndpoint, 
    logisticsEndpoint, 
    orderEndpoint, 
    priceEndpoint, 
    productEndpoint, 
    promotionEndpoint, 
    returnAndRefundEndpoint, 
    webhookEndpoint
} from "./endpoints"


export class TemuClient {
    private appKey: string
    private accessToken: string
    private appSecret: string
    private baseurl: string;
    private headers: Record<string, string>;
    
    ads: ReturnType<typeof adsEndpoint>;
    authorization: ReturnType<typeof authorizationEndpoint>;
    fulfillment: ReturnType<typeof fulfillmentEndpoint>;
    logistics: ReturnType<typeof logisticsEndpoint>;
    order: ReturnType<typeof orderEndpoint>;
    price: ReturnType<typeof priceEndpoint>;
    product: ReturnType<typeof productEndpoint>;
    promotion: ReturnType<typeof promotionEndpoint>;
    returnRefund: ReturnType<typeof returnAndRefundEndpoint>;
    webhook: ReturnType<typeof webhookEndpoint>;
    


    constructor({appKey, appSecret, accessToken, baseurl='https://openapi-b-us.temu.com/openapi/router', headers={}} : TemuConfig ) {
        this.appKey = appKey
        this.appSecret = appSecret
        this.accessToken = accessToken
        this.baseurl = baseurl;
        this.headers = headers;

        if(!appKey || !appSecret || !accessToken){
            throw Error("Credentials missing")
        }
        this.ads = adsEndpoint(this)
        this.authorization = authorizationEndpoint(this)
        this.fulfillment = fulfillmentEndpoint(this)
        this.logistics = logisticsEndpoint(this)
        this.order = orderEndpoint(this)
        this.price = priceEndpoint(this)
        this.product = productEndpoint(this)
        this.promotion = promotionEndpoint(this)
        this.returnRefund = returnAndRefundEndpoint(this)
        this.webhook = webhookEndpoint(this)
    }

    async _request(type: string, params: Record<string, any>) {
        const signedQuery = signedParams(this.appSecret, {
            type,
            ...params,
            app_key: this.appKey,
            access_token: this.accessToken,
        });

        const headers: Record<string, string> = {
            "content-type": "application/json",
            ...this.headers,
        };

        const response = await fetch(this.baseurl, {
            method: "POST",
            headers,
            body: JSON.stringify(signedQuery),
        });

        return response.json();
    }
}