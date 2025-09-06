import { TemuClient } from "@/TemuClient";
import {
	orderFulfillmentInfoSync,
	logisticsShipmentV2Confirm,
	logisticsShipmentSubConfirm,
	logisticsShipmentShippingtypeUpdate,
	logisticsShipmentCreate,
	logisticsShipmentResultGet,
	logisticsShipmentUpdate,
	logisticsShipmentDocumentGet,
	logisticsShipmentV2Get,
	orderUnshippedPackageGet,
	logisticsShippedPackageConfirm,
	logisticsCandidateScanformListGet,
	logisticsScanformCreate,
	logisticsScanformDocumentGet,
	logisticsScanformGet,
	logisticsShipmentPickupReservationCreate,
	logisticsShipmentPickupReservationCancel,
	logisticsShipmentPickupReservationResultGet,
} from "@/types/fulfillment";
export function fulfillmentEndpoint(client: TemuClient) {
	return {
		orderFulfillmentInfoSync(params: orderFulfillmentInfoSync) {
			return client._request("bg.order.fulfillment.info.sync", params)
		},
		logisticsShipmentV2Confirm(params: logisticsShipmentV2Confirm) {
			return client._request("bg.logistics.shipment.v2.confirm", params)
		},
		logisticsShipmentSubConfirm(params: logisticsShipmentSubConfirm) {
			return client._request("bg.logistics.shipment.sub.confirm", params)
		},
		logisticsShipmentShippingtypeUpdate(params: logisticsShipmentShippingtypeUpdate) {
			return client._request("bg.logistics.shipment.shippingtype.update", params)
		},
		logisticsShipmentCreate(params: logisticsShipmentCreate) {
			return client._request("bg.logistics.shipment.create", params)
		},
		logisticsShipmentResultGet(params: logisticsShipmentResultGet) {
			return client._request("bg.logistics.shipment.result.get", params)
		},
		logisticsShipmentUpdate(params: logisticsShipmentUpdate) {
			return client._request("bg.logistics.shipment.update", params)
		},
		logisticsShipmentDocumentGet(params: logisticsShipmentDocumentGet) {
			return client._request("bg.logistics.shipment.document.get", params)
		},
		logisticsShipmentV2Get(params: logisticsShipmentV2Get) {
			return client._request("bg.logistics.shipment.v2.get", params)
		},
		orderUnshippedPackageGet(params: orderUnshippedPackageGet) {
			return client._request("bg.order.unshipped.package.get", params)
		},
		logisticsShippedPackageConfirm(params: logisticsShippedPackageConfirm) {
			return client._request("bg.logistics.shipped.package.confirm", params)
		},
		logisticsCandidateScanformListGet(params: logisticsCandidateScanformListGet) {
			return client._request("temu.logistics.candidate.scanform.list.get", params)
		},
		logisticsScanformCreate(params: logisticsScanformCreate) {
			return client._request("temu.logistics.scanform.create", params)
		},
		logisticsScanformDocumentGet(params: logisticsScanformDocumentGet) {
			return client._request("temu.logistics.scanform.document.get", params)
		},
		logisticsScanformGet(params: logisticsScanformGet) {
			return client._request("temu.logistics.scanform.get", params)
		},
		logisticsShipmentPickupReservationCreate(params: logisticsShipmentPickupReservationCreate) {
			return client._request("temu.logistics.shipment.pickup.reservation.create", params)
		},
		logisticsShipmentPickupReservationCancel(params: logisticsShipmentPickupReservationCancel) {
			return client._request("temu.logistics.shipment.pickup.reservation.cancel", params)
		},
		logisticsShipmentPickupReservationResultGet(params: logisticsShipmentPickupReservationResultGet) {
			return client._request("temu.logistics.shipment.pickup.reservation.result.get", params)
		},

	}
}