import { TemuClient } from "@/TemuClient";
import {
	aftersalesParentaftersalesListGet,
	aftersalesAftersalesListGet,
	aftersalesParentaftersalesDetailGet,
	aftersalesParentreturnorderGet,
	aftersalesRefundIssue,
} from "@/types/returnAndRefund";
export function returnAndRefundEndpoint(client: TemuClient){
	return {
		aftersalesParentaftersalesListGet(params: aftersalesParentaftersalesListGet) {
			return client._request("bg.aftersales.parentaftersales.list.get", params)
		},
		aftersalesAftersalesListGet(params: aftersalesAftersalesListGet) {
			return client._request("bg.aftersales.aftersales.list.get", params)
		},
		aftersalesParentaftersalesDetailGet(params: aftersalesParentaftersalesDetailGet) {
			return client._request("temu.aftersales.parentaftersales.detail.get", params)
		},
		aftersalesParentreturnorderGet(params: aftersalesParentreturnorderGet) {
			return client._request("bg.aftersales.parentreturnorder.get", params)
		},
		aftersalesRefundIssue(params: aftersalesRefundIssue) {
			return client._request("temu.aftersales.refund.issue", params)
		},

	}
}