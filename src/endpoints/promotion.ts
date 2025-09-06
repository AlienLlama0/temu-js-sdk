import { TemuClient } from "@/TemuClient";
import {
	promotionActivityQuery,
	promotionActivityCandidateGoodsQuery,
	promotionActivityGoodsQuery,
	promotionActivityGoodsEnroll,
	promotionActivityGoodsOperationQuery,
	promotionActivityGoodsUpdate,
} from "@/types/promotion";
export function promotionEndpoint(client: TemuClient) {
	return {
		promotionActivityQuery(params: promotionActivityQuery) {
			return client._request("bg.promotion.activity.query", params)
		},
		promotionActivityCandidateGoodsQuery(params: promotionActivityCandidateGoodsQuery) {
			return client._request("bg.promotion.activity.candidate.goods.query", params)
		},
		promotionActivityGoodsQuery(params: promotionActivityGoodsQuery) {
			return client._request("bg.promotion.activity.goods.query", params)
		},
		promotionActivityGoodsEnroll(params: promotionActivityGoodsEnroll) {
			return client._request("bg.promotion.activity.goods.enroll", params)
		},
		promotionActivityGoodsOperationQuery(params: promotionActivityGoodsOperationQuery) {
			return client._request("bg.promotion.activity.goods.operation.query", params)
		},
		promotionActivityGoodsUpdate(params: promotionActivityGoodsUpdate) {
			return client._request("bg.promotion.activity.goods.update", params)
		},

	}
}