import { TemuClient } from "@/TemuClient";
import {
	searchrecAdRoasPred,
	searchrecAdReportsMallQuery,
	searchrecAdReportsGoodsQuery,
	searchrecAdCreate,
	searchrecAdDetailQuery,
	searchrecAdLogQuery,
	searchrecAdGoodsCreateQuery,
	searchrecAdModify,
} from "@/types/ads";
export function adsEndpoint(client: TemuClient) {
	return {
		searchrecAdRoasPred(params: searchrecAdRoasPred) {
			return client._request("temu.searchrec.ad.roas.pred", params)
		},
		searchrecAdReportsMallQuery(params: searchrecAdReportsMallQuery) {
			return client._request("temu.searchrec.ad.reports.mall.query", params)
		},
		searchrecAdReportsGoodsQuery(params: searchrecAdReportsGoodsQuery) {
			return client._request("temu.searchrec.ad.reports.goods.query", params)
		},
		searchrecAdCreate(params: searchrecAdCreate) {
			return client._request("temu.searchrec.ad.create", params)
		},
		searchrecAdDetailQuery(params: searchrecAdDetailQuery) {
			return client._request("temu.searchrec.ad.detail.query", params)
		},
		searchrecAdLogQuery(params: searchrecAdLogQuery) {
			return client._request("temu.searchrec.ad.log.query", params)
		},
		searchrecAdGoodsCreateQuery(params: searchrecAdGoodsCreateQuery) {
			return client._request("temu.searchrec.ad.goods.create.query", params)
		},
		searchrecAdModify(params: searchrecAdModify) {
			return client._request("temu.searchrec.ad.modify", params)
		},

	}
}