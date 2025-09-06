import { TemuClient } from "@/TemuClient";
import {
	goodsIllegalVocabularyCheck,
	goodsSkuNetContentUnitQuery,
	goodsDelete,
	skuListRetrieve,
	goodsListRetrieve,
	goodsSpecIdGet,
	goodsSizeElementGet,
	goodsCatsGet,
	goodsComplianceExtraTemplateGet,
	goodsComplianceRulesGet,
	goodsTemplateGet,
	goodsBrandTrademarkGet,
	goodsGallerySignatureGet,
	goodsCompliancePropertyCheck,
	goodsStockEdit,
	goodsListQuery,
	goodsSkuListQuery,
	goodsComplianceEdit,
	goodsComplianceListQuery,
	goodsCategoryRecommend,
	goodsPropertyGet,
	goodsAdd,
	goodsUpdate,
	goodsPartialUpdate,
	goodsImageUpload,
	goodsVideocoverimageGet,
	freightTemplateListQuery,
	goodsSaleStatusSet,
	goodsPublishStatusGet,
	goodsSkuOutSnCheck,
	goodsSkuOutSnSet,
	goodsTaxCodeGet,
	goodsOutSnSet,
	goodsOutSnCheck,
	goodsDetailQuery,
	goodsPropertyRelations,
	goodsPropertyRelationsLevelTemplate,
	goodsPropertyRelationsTemplate,
	goodsCategoryCheck,
	goodsSpecInfoGet,
} from "@/types/product";
export function productEndpoint(client: TemuClient) {
	return {
		goodsIllegalVocabularyCheck(params: goodsIllegalVocabularyCheck) {
			return client._request("temu.local.goods.illegal.vocabulary.check", params)
		},
		goodsSkuNetContentUnitQuery(params: goodsSkuNetContentUnitQuery) {
			return client._request("temu.local.goods.sku.net.content.unit.query", params)
		},
		goodsDelete(params: goodsDelete) {
			return client._request("temu.local.goods.delete", params)
		},
		skuListRetrieve(params: skuListRetrieve) {
			return client._request("temu.local.sku.list.retrieve", params)
		},
		goodsListRetrieve(params: goodsListRetrieve) {
			return client._request("temu.local.goods.list.retrieve", params)
		},
		goodsSpecIdGet(params: goodsSpecIdGet) {
			return client._request("bg.local.goods.spec.id.get", params)
		},
		goodsSizeElementGet(params: goodsSizeElementGet) {
			return client._request("bg.local.goods.size.element.get", params)
		},
		goodsCatsGet(params: goodsCatsGet) {
			return client._request("bg.local.goods.cats.get", params)
		},
		goodsComplianceExtraTemplateGet(params: goodsComplianceExtraTemplateGet) {
			return client._request("bg.local.goods.compliance.extra.template.get", params)
		},
		goodsComplianceRulesGet(params: goodsComplianceRulesGet) {
			return client._request("bg.local.goods.compliance.rules.get", params)
		},
		goodsTemplateGet(params: goodsTemplateGet) {
			return client._request("bg.local.goods.template.get", params)
		},
		goodsBrandTrademarkGet(params: goodsBrandTrademarkGet) {
			return client._request("bg.local.goods.brand.trademark.get", params)
		},
		goodsGallerySignatureGet(params: goodsGallerySignatureGet) {
			return client._request("bg.local.goods.gallery.signature.get", params)
		},
		goodsCompliancePropertyCheck(params: goodsCompliancePropertyCheck) {
			return client._request("bg.local.goods.compliance.property.check", params)
		},
		goodsStockEdit(params: goodsStockEdit) {
			return client._request("bg.local.goods.stock.edit", params)
		},
		goodsListQuery(params: goodsListQuery) {
			return client._request("bg.local.goods.list.query", params)
		},
		goodsSkuListQuery(params: goodsSkuListQuery) {
			return client._request("bg.local.goods.sku.list.query", params)
		},
		goodsComplianceEdit(params: goodsComplianceEdit) {
			return client._request("bg.local.goods.compliance.edit", params)
		},
		goodsComplianceListQuery(params: goodsComplianceListQuery) {
			return client._request("bg.local.compliance.goods.list.query", params)
		},
		goodsCategoryRecommend(params: goodsCategoryRecommend) {
			return client._request("bg.local.goods.category.recommend", params)
		},
		goodsPropertyGet(params: goodsPropertyGet) {
			return client._request("bg.local.goods.property.get", params)
		},
		goodsAdd(params: goodsAdd) {
			return client._request("bg.local.goods.add", params)
		},
		goodsUpdate(params: goodsUpdate) {
			return client._request("bg.local.goods.update", params)
		},
		goodsPartialUpdate(params: goodsPartialUpdate) {
			return client._request("bg.local.goods.partial.update", params)
		},
		goodsImageUpload(params: goodsImageUpload) {
			return client._request("bg.local.goods.image.upload", params)
		},
		goodsVideocoverimageGet(params: goodsVideocoverimageGet) {
			return client._request("bg.local.goods.videocoverimage.get", params)
		},
		freightTemplateListQuery(params: freightTemplateListQuery) {
			return client._request("bg.freight.template.list.query", params)
		},
		goodsSaleStatusSet(params: goodsSaleStatusSet) {
			return client._request("bg.local.goods.sale.status.set", params)
		},
		goodsPublishStatusGet(params: goodsPublishStatusGet) {
			return client._request("bg.local.goods.publish.status.get", params)
		},
		goodsSkuOutSnCheck(params: goodsSkuOutSnCheck) {
			return client._request("bg.local.goods.sku.out.sn.check", params)
		},
		goodsSkuOutSnSet(params: goodsSkuOutSnSet) {
			return client._request("bg.local.goods.sku.out.sn.set", params)
		},
		goodsTaxCodeGet(params: goodsTaxCodeGet) {
			return client._request("bg.local.goods.tax.code.get", params)
		},
		goodsOutSnSet(params: goodsOutSnSet) {
			return client._request("bg.local.goods.out.sn.set", params)
		},
		goodsOutSnCheck(params: goodsOutSnCheck) {
			return client._request("bg.local.goods.out.sn.check", params)
		},
		goodsDetailQuery(params: goodsDetailQuery) {
			return client._request("bg.local.goods.detail.query", params)
		},
		goodsPropertyRelations(params: goodsPropertyRelations) {
			return client._request("bg.local.goods.property.relations", params)
		},
		goodsPropertyRelationsLevelTemplate(params: goodsPropertyRelationsLevelTemplate) {
			return client._request("bg.local.goods.property.relations.level.template", params)
		},
		goodsPropertyRelationsTemplate(params: goodsPropertyRelationsTemplate) {
			return client._request("bg.local.goods.property.relations.template", params)
		},
		goodsCategoryCheck(params: goodsCategoryCheck) {
			return client._request("bg.local.goods.category.check", params)
		},
		goodsSpecInfoGet(params: goodsSpecInfoGet) {
			return client._request("temu.local.goods.spec.info.get", params)
		},

	}
}
