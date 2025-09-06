//Return and Refund endpoint
//bg.aftersales.parentaftersales.list.get
export type aftersalesParentaftersalesListGet = {
    pageSize?: number;
    pageNo?: number;
    parentOrderSnList?: string[];
    parentAfterSalesSnList?: string[];
    createAtStart?: number;
    createAtEnd?: number;
    updateAtStart?: number;
    updateAtEnd?: number;
    afterSalesStatusGroup?: number;
}

//bg.aftersales.aftersales.list.get
export type aftersalesAftersalesListGet = {
    pageNo?: number;
    parentAfterSalesSnList: string[];
    pageSize?: number;
}

//temu.aftersales.parentaftersales.detail.get
export type aftersalesParentaftersalesDetailGet = {
    parentOrderSn: string;
    parentAfterSalesSn: string;
}

//bg.aftersales.parentreturnorder.get
export type aftersalesParentreturnorderGet = {
    parentAfterSalesSn: string;
    afterSalesSn?: string;
}

//temu.aftersales.refund.issue
export type aftersalesRefundIssue = {
    parentAfterSalesSn: string;
    parentOrderSn: string;
    openApiRefundType: number;
}
