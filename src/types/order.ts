// Order Endpoint
//bg.order.amount.query
export type orderAmountQuery = {
    parentOrderSn: string;
}

//bg.order.list.v2.get
export type orderListV2Get = {
    pageNumber?: number;
    pageSize?: number;
    parentOrderStatus?: number;
    parentOrderSnList?: string[];
    createAfter?: number;
    createBefore?: number;
    expectShipLatestTimeStart?: number;
    expectShipLatestTimeEnd?: number;
    updateAtStart?: number;
    updateAtEnd?: number;
    regionId?: number;
    fulfillmentTypeList?: string[];
    parentOrderLabel?: string[];
    sortby?: string;
}

//bg.order.detail.v2.get
export type orderDetailV2Get = {
    parentOrderSn: string;
    fulfillmentTypeList?: string[];
}

//bg.order.shippinginfo.v2.get
export type orderShippinginfoV2Get = {
    parentOrderSn?: string;
}

//bg.order.combinedshipment.list.get
export type orderCombinedshipmentListGet = {
}

//bg.order.customization.get
export type orderCustomizationGet = {
    orderSnList?: string[];
}

//bg.order.decryptshippinginfo.get
export type orderDecryptshippinginfoGet = {
    parentOrderSn?: string;
}
