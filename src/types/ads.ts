//temu.searchrec.ad.roas.pred
export type searchrecAdRoasPred = {
    goodsInfoList: {
        goodsId: number;
    }[];
}

//temu.searchrec.ad.reports.mall.query
export type searchrecAdReportsMallQuery = {
    startTs: number;
    endTs: number;
}

//temu.searchrec.ad.reports.goods.query
export type searchrecAdReportsGoodsQuery = {
    startTs: number;
    endTs: number;
    goodsId: number;
}

//temu.searchrec.ad.create
export type searchrecAdCreate = {
    createAdReqs: {
        roas: number;
        goodsId: number;
        budget: number;
    }[];
}

//temu.searchrec.ad.detail.query
export type searchrecAdDetailQuery = {
    goodsList: number[];
}

//temu.searchrec.ad.log.query
export type searchrecAdLogQuery = {
    goodsId: number;
    startTime: number;
    endTime: number;
}

//temu.searchrec.ad.goods.create.query
export type searchrecAdGoodsCreateQuery = {
    goodsIdList: number[];
}

//temu.searchrec.ad.modify
export type searchrecAdModify = {
    modifyAdDTO: {
        roas?: number;
        goodsId: number;
        budget?: number;
    };
    status: number;
}

