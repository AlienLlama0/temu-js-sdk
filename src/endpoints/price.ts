import { TemuClient } from "@/TemuClient";
import {
	goodsRecommendedpriceQuery,
	goodsAppealorderRecordQuery,
	goodsAppealorderCreate,
	goodsAppealorderQuery,
	goodsPriceorderReject,
	goodsSkuListPriceQuery,
	goodsPriceorderChangeSkuPrice,
	goodsPriceorderQuery,
	goodsPriceorderAccept,
	goodsPriceorderNegotiate,
	orderAmountQuery,
} from "@/types/price";

export function priceEndpoint(client: TemuClient) {
	return {
		goodsRecommendedpriceQuery(params: goodsRecommendedpriceQuery) {
			return client._request("temu.local.goods.recommendedprice.query", params)
		},
		goodsAppealorderRecordQuery(params: goodsAppealorderRecordQuery) {
			return client._request("temu.local.goods.appealorder.record.query", params)
		},
		goodsAppealorderCreate(params: goodsAppealorderCreate) {
			return client._request("temu.local.goods.appealorder.create", params)
		},
		goodsAppealorderQuery(params: goodsAppealorderQuery) {
			return client._request("temu.local.goods.appealorder.query", params)
		},
		goodsPriceorderReject(params: goodsPriceorderReject) {
			return client._request("temu.local.goods.priceorder.reject", params)
		},
		goodsSkuListPriceQuery(params: goodsSkuListPriceQuery) {
			return client._request("bg.local.goods.sku.list.price.query", params)
		},
		goodsPriceorderChangeSkuPrice(params: goodsPriceorderChangeSkuPrice) {
			return client._request("bg.local.goods.priceorder.change.sku.price", params)
		},
		goodsPriceorderQuery(params: goodsPriceorderQuery) {
			return client._request("bg.local.goods.priceorder.query", params)
		},
		goodsPriceorderAccept(params: goodsPriceorderAccept) {
			return client._request("bg.local.goods.priceorder.accept", params)
		},
		goodsPriceorderNegotiate(params: goodsPriceorderNegotiate) {
			return client._request("bg.local.goods.priceorder.negotiate", params)
		},
		orderAmountQuery(params: orderAmountQuery) {
			return client._request("bg.order.amount.query", params)
		},

	}
}