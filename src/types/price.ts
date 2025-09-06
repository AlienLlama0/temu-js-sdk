//temu.local.goods.recommendedprice.query
export type goodsRecommendedpriceQuery = {
    language?: string;
    recommendedPriceType: number;
    goodsIdList: number[];
}

//temu.local.goods.appealorder.record.query
export type goodsAppealorderRecordQuery = {
    language?: string;
    pageNo?: number;
    pageSize?: number;
    skuId: number;
}

//temu.local.goods.appealorder.create
export type goodsAppealorderCreate = {
    language?: string;
    goodsId: number;
    externalLinkList?: string[];
    merchantAppealReasonCodeList: string[];
    skuInfoList: {
        skuId: number;
        supplyPrice: {
            amount?: string;
            currency?: string;
        };
        recommendedSupplyPrice: {
            amount?: string;
            currency?: string;
        };
        targetSupplyPrice: {
            amount?: string;
            currency?: string;
        };
    }[];
}

//temu.local.goods.appealorder.query
export type goodsAppealorderQuery = {
    language?: string;
    pageNo?: number;
    pageSize?: number;
    tabCode: number;
    goodsIdList?: number[];
    skuIdList?: number[];
}

//temu.local.goods.priceorder.reject
export type goodsPriceorderReject = {
    language?: string;
    priceOrderBaseList: {
        goodsId: number;
        priceOrderSn: string;
        priceCommitVersion: number;
    }[];
    rejectDelist?: boolean;
}

//bg.local.goods.sku.list.price.query
export type goodsSkuListPriceQuery = {
    querySupplierPriceBaseList: {
        goodsId: number;
        skuIdList: number[];
    }[];
    language?: string;
}

//bg.local.goods.priceorder.change.sku.price
export type goodsPriceorderChangeSkuPrice = {
    goodsId: number;
    changeSkuPriceDTOList: {
        reason?: string;
        skuChangePriceBaseDTOList: {
            skuId: number;
            newSupplierPrice: {
                amount?: string;
                currency?: string;
            };
        }[];
    }[];
    rejectSkuPricing?: boolean;
}

//bg.local.goods.priceorder.query
export type goodsPriceorderQuery = {
    page?: number;
    size?: number;
    priceOrderType?: number;
    priceOrderSubType?: number;
    goodsName?: string;
    goodsId?: string;
    priceOrderSnList?: string[];
    orderBy?: string;
    orderByType?: number;
    goodsCreateTimeFrom?: number;
    goodsCreateTimeTo?: number;
    priceOrderCreateTimeFrom?: number;
    priceOrderCreateTimeTo?: number;
    goodsIdList?: string[];
    status?: number;
}

//bg.local.goods.priceorder.accept
export type goodsPriceorderAccept = {
    priceOrderInfoList: {
        priceOrderId: number;
        goodsId: number;
        priceCommitVersion: number;
    }[];
}

//bg.local.goods.priceorder.negotiate
export type goodsPriceorderNegotiate = {
    priceOrderId: number;
    negotiatedPriceSkuList: {
        reason?: string;
        newSupplierPrice: {
            amount?: string;
            currency?: string;
        };
        skuId: number;
    }[];
    goodsId: number;
    priceCommitVersion: number;
    externalLinkList?: string[];
    priceCommitId: number;
}

//bg.order.amount.query
export type orderAmountQuery = {
    parentOrderSn: string;
}

