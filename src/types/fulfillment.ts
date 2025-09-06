// Fullfillment endpoint
//bg.order.fulfillment.info.sync
export type orderFulfillmentInfoSync = {
    orderSn?: string;
    warehouseOperationStatus?: number;
    operationTime?: number;
    fulfillmentType: number;
    trackingNumber?: string;
    warehouseBrandName?: string;
    warehouseName?: string;
    warehouseRegion1?: string;
    warehouseRegion2?: string;
    warehouseRegion3?: string;
    warehouseRegion4?: string;
    warehouseAddressLine1?: string;
    warehouseAddressLine2?: string;
    warehousePostCode?: string;
}

//bg.logistics.shipment.v2.confirm
export type logisticsShipmentV2Confirm = {
    sendType: number;
    sendRequestList: {
        carrierId: number;
        trackingNumber: string;
        selfShippingWarehouseId: string;
        orderSendInfoList: {
            parentOrderSn: string;
            orderSn: string;
            goodsId?: number;
            skuId?: number;
            quantity: number;
        }[];
        confirmAcceptance?: string[];
        subSendRequests?: {
            carrierId: number;
            trackingNumber: string;
            selfShippingWarehouseId: string;
        }[];
    }[];
}

//bg.logistics.shipment.sub.confirm
export type logisticsShipmentSubConfirm = {
    mainPackageSn: string;
    sendSubRequestList?: {
        carrierId: number;
        trackingNumber: string;
        selfShippingWarehouseId: string;
    }[];
}

//bg.logistics.shipment.shippingtype.update
export type logisticsShipmentShippingtypeUpdate = {
    editPackageRequestList?: {
        packageSn: string;
        trackingNumber: string;
        shipCompanyId: number;
        selfShippingWarehouseId: string;
    }[];
}

//bg.logistics.shipment.create
export type logisticsShipmentCreate = {
    sendType: number;
    sendRequestList?: {
        shipCompanyId: number;
        orderSendInfoList?: {
            parentOrderSn: string;
            orderSn: string;
            goodsId?: number;
            skuId?: number;
            quantity: number;
        }[];
        warehouseId: string;
        weight: string;
        weightUnit: string;
        extendWeight?: string;
        extendWeightUnit?: string;
        length: string;
        width: string;
        height: string;
        dimensionUnit: string;
        channelId?: number;
        shipLogisticsType?: string;
        pickupEndTime?: number;
        pickupStartTime?: number;
        splitSubPackage?: boolean;
        signServiceId?: number;
        sendSubRequestList?: {
            warehouseId: string;
            weight: string;
            weightUnit: string;
            extendWeight?: string;
            extendWeightUnit?: string;
            length: string;
            width: string;
            height: string;
            dimensionUnit: string;
            channelId?: number;
            shipLogisticsType?: string;
            shipCompanyId: number;
            confirmAcceptance?: string[];
            signServiceId?: number;
            uspsMailingDateOffset?: number;
        }[];
        confirmAcceptance?: string[];
        autoConfirmAfterPickup?: boolean;
        uspsMailingDateOffset?: number;
    }[];
    shipLater?: boolean;
    shipLaterLimitTime?: string;
}

//bg.logistics.shipment.result.get
export type logisticsShipmentResultGet = {
    packageSnList?: string[];
}

//bg.logistics.shipment.update
export type logisticsShipmentUpdate = {
    retrySendPackageRequestList?: {
        shipCompanyId: number;
        packageSn?: string;
        orderSendInfoList?: {
            parentOrderSn: string;
            orderSn: string;
            goodsId?: number;
            skuId?: number;
            quantity: number;
        }[];
        warehouseId: string;
        weight: string;
        weightUnit: string;
        extendWeight?: string;
        extendWeightUnit?: string;
        length: string;
        width: string;
        height: string;
        dimensionUnit: string;
        channelId?: number;
        shipLogisticsType?: string;
        confirmAcceptance?: string[];
        signServiceId?: number;
        pickupEndTime?: number;
        pickupStartTime?: number;
        splitSubPackage?: boolean;
        autoConfirmAfterPickup?: boolean;
        uspsMailingDateOffset?: number;
        retrySendSubRequestList?: {
            shipCompanyId: number;
            packageSn?: string;
            warehouseId: string;
            weight: string;
            weightUnit: string;
            extendWeight?: string;
            extendWeightUnit?: string;
            length: string;
            width: string;
            height: string;
            dimensionUnit: string;
            channelId?: number;
            shipLogisticsType?: string;
            confirmAcceptance?: string[];
            signServiceId?: number;
            uspsMailingDateOffset?: number;
        }[];
    }[];
}

//bg.logistics.shipment.document.get
export type logisticsShipmentDocumentGet = {
    documentType?: string;
    packageSnList?: string[];
}

//bg.logistics.shipment.v2.get
export type logisticsShipmentV2Get = {
    parentOrderSn: string;
    orderSn: string;
}

//bg.order.unshipped.package.get
export type orderUnshippedPackageGet = {
    pageNumber: number;
    pageSize: number;
    parentOrderSnList?: string[];
    orderSnList?: string[];
}

//bg.logistics.shipped.package.confirm
export type logisticsShippedPackageConfirm = {
    packageSendInfoList: {
        packageDetail: {
            quantity: number;
            orderSn: string;
            parentOrderSn: string;
        }[];
        packageSn: string;
        trackingNumber: string;
    }[];
}

//temu.logistics.candidate.scanform.list.get
export type logisticsCandidateScanformListGet = {
    shipCompanyId: number;
    warehouseId: string;
    pageNumber: number;
    pageSize: number;
}

//temu.logistics.scanform.create
export type logisticsScanformCreate = {
    packageSnList: string[];
    shipCompanyId: number;
    warehouseId: string;
}

//temu.logistics.scanform.document.get
export type logisticsScanformDocumentGet = {
    scanFormSn: string;
}

//temu.logistics.scanform.get
export type logisticsScanformGet = {
    pageNumber: number;
    pageSize: number;
    scanFormSnList?: string[];
    shipCompanyIdList?: number[];
    warehouseIdList?: string[];
    scanFormCreateStatus?: number;
    scanFormCreateTimeStart?: number;
    scanFormCreateTimeEnd?: number;
    trackingNumberList?: string[];
}

//temu.logistics.shipment.pickup.reservation.create
export type logisticsShipmentPickupReservationCreate = {
    pickupStartTime: number;
    pickupEndTime: number;
    packageSnList: string[];
}

//temu.logistics.shipment.pickup.reservation.cancel
export type logisticsShipmentPickupReservationCancel = {
    reservationSn: string;
}

//temu.logistics.shipment.pickup.reservation.result.get
export type logisticsShipmentPickupReservationResultGet = {
    packageSnList: string[];
}
