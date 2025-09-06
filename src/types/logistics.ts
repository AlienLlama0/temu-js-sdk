// Logistics endpoint
//bg.logistics.warehouse.list.get
export type logisticsWarehouseListGet = {
    returnEnableBuyShippingLabelOnly?: boolean;
}

//bg.logistics.companies.get
export type logisticsCompaniesGet = {
    regionId: number;
}

//bg.logistics.shippingservices.get
export type logisticsShippingservicesGet = {
    warehouseId: string;
    orderSnList?: string[];
    shipOrderInfoList?: {
        parentOrderSn?: string;
        orderSn?: string;
    }[];
    weight: string;
    weightUnit: string;
    extendWeight?: string;
    extendWeightUnit?: string;
    length: string;
    width: string;
    height: string;
    dimensionUnit: string;
    signatureOnDelivery?: boolean;
}

//temu.logistics.shiplogisticstype.get
export type logisticsShiplogisticstypeGet = {
    regionId: number;
}
