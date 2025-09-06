//Promotion endpoint
//bg.promotion.activity.query
export type promotionActivityQuery = {
    pageNumber: number;
    activityEndTime?: number;
    activityIdList?: number[];
    activityStatus?: number;
    pageSize: number;
    activityStartTime?: number;
    activityType: number;
    onlyQueryJoinedActivity?: boolean;
}

//bg.promotion.activity.candidate.goods.query
export type promotionActivityCandidateGoodsQuery = {
    activityId: number;
    pageNumber: number;
    pageSize: number;
}

//bg.promotion.activity.goods.query
export type promotionActivityGoodsQuery = {
    activityId: number;
    pageNumber: number;
    pageSize: number;
}

//bg.promotion.activity.goods.enroll
export type promotionActivityGoodsEnroll = {
    activityId: number;
    enrollGoods: {
        traceCode?: string;
        enrollSkuList: {
            activitySupplierPrice: number;
            skuId: number;
        }[];
        activityQuantity: number;
        goodsId: number;
    };
}

//bg.promotion.activity.goods.operation.query
export type promotionActivityGoodsOperationQuery = {
    draftIdList: number[];
}

//bg.promotion.activity.goods.update
export type promotionActivityGoodsUpdate = {
    traceCode?: string;
    activityId: number;
    activityQuantity?: number;
    goodsId: number;
    operateType: number;
    updateSkuList?: {
        activitySupplierPrice?: number;
        skuId?: number;
    }[];
    addSkuList?: {
        activitySupplierPrice?: number;
        skuId?: number;
    }[];
}
