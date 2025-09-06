import { TemuClient } from "@/TemuClient";
import {
	logisticsWarehouseListGet,
	logisticsCompaniesGet,
	logisticsShippingservicesGet,
	logisticsShiplogisticstypeGet,
} from "@/types/logistics";
export function logisticsEndpoint(client: TemuClient) {
	return {
		logisticsWarehouseListGet(params: logisticsWarehouseListGet) {
			return client._request("bg.logistics.warehouse.list.get", params)
		},
		logisticsCompaniesGet(params: logisticsCompaniesGet) {
			return client._request("bg.logistics.companies.get", params)
		},
		logisticsShippingservicesGet(params: logisticsShippingservicesGet) {
			return client._request("bg.logistics.shippingservices.get", params)
		},
		logisticsShiplogisticstypeGet(params: logisticsShiplogisticstypeGet) {
			return client._request("temu.logistics.shiplogisticstype.get", params)
		},

	}
}