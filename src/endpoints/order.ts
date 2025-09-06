import { TemuClient } from "@/TemuClient";
import {
	orderListV2Get,
	orderDetailV2Get,
	orderShippinginfoV2Get,
	orderCombinedshipmentListGet,
	orderCustomizationGet,
	orderDecryptshippinginfoGet,
} from "@/types/order";
export function orderEndpoint(client: TemuClient) {
	return {
		orderListV2Get(params: orderListV2Get) {
			return client._request("bg.order.list.v2.get", params)
		},
		orderDetailV2Get(params: orderDetailV2Get) {
			return client._request("bg.order.detail.v2.get", params)
		},
		orderShippinginfoV2Get(params: orderShippinginfoV2Get) {
			return client._request("bg.order.shippinginfo.v2.get", params)
		},
		orderCombinedshipmentListGet(params: orderCombinedshipmentListGet) {
			return client._request("bg.order.combinedshipment.list.get", params)
		},
		orderCustomizationGet(params: orderCustomizationGet) {
			return client._request("bg.order.customization.get", params)
		},
		orderDecryptshippinginfoGet(params: orderDecryptshippinginfoGet) {
			return client._request("bg.order.decryptshippinginfo.get", params)
		},

	}
}