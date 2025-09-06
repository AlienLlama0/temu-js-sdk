import { IntRange } from ".";

export type goodsIllegalVocabularyCheck = {
    goodsName: string;
    goodsDesc: string;
    bulletPoints: string[];
}

export type goodsSkuNetContentUnitQuery = {
    language: string;
}

export type goodsDelete = {
    goodsId: number;
}

type ListRetrieve = {
    pageSize?: IntRange<1, 100>;
    pageToken?: string;
    orderField?: string;
    orderType?: 0 | 1;
    goodsIdList?: string[];
    outGoodsSnList?: string[];
    skuIdList?: string[];
    outSkuSnList?: string[];
    catIdList?: string[];
    goodsName?: string;
    goodsCreateTimeFrom?: number;
    goodsCreateTimeTo?: number;
    skuStatusChangeTimeFrom?: number;
    skuStatusChangeTimeTo?: number;
    goodsSearchTags?: 1 | 4;
}

export type skuListRetrieve = ListRetrieve & {
    skuSearchType: "ACTIVE" | "INACTIVE" | "INCOMPLETE" | "DRAFT" | "DELETED";
}

export type goodsListRetrieve = ListRetrieve & {
    goodsSearchType: "All" | "ACTIVE" | "INACTIVE" | "INCOMPLETE" | "DRAFT" | "DELETED";
}


export type goodsSpecIdGet = {
    catId: number;
    parentSpecId: number;
    childSpecName: string;
}

export type goodsSizeElementGet = {
    catId: number;
    language?: string;
}


export type goodsCatsGet = {
    parentCatId: number;
    language?: string;
}


type propertyList = {
    pid?: number;
    refPid?: number;
    vid?: number;
    value?: string;
}

type complianceTemplate = {
    language?: string;
    goodsId?: number;
    normalPropertyList?: propertyList;
    governPropertyList?: propertyList;
}

export type goodsComplianceExtraTemplateGet = complianceTemplate & {
    catId: number;
}

export type goodsComplianceRulesGet = complianceTemplate & {
    catId?: number;
}


export type goodsTemplateGet = {
    catId: number;
    language?: string;
    goodsId?: number;
    goodsBrandProperties?: {
        value?: string;
        refPid?: number;
    }[]
}

export type goodsBrandTrademarkGet = {
    size?: number;
    brandId?: number;
    page?: number;
}

export type goodsGallerySignatureGet = {
    uploadFileType: 1 | 2 | 3 | 4;
}

export type goodsCompliancePropertyCheck = {
    normalPropertyList?: {
        vid?: number;
        pid?: number;
        refPid?: number;
    }[];
}

export type goodsStockEdit = {
    goodsId: number;
    skuStockTargetList?: {
        stockTarget: number;
        skuId: number;
    }[];
    requestUniqueKey?: string;
    skuStockChangeList?: {
        stockDiff: number;
        skuId: number;
    }
}

type listQuery = {
    pageNo: number;
    pageSize: IntRange<1, 100>;
    orderField?: "createTime" | "goodsId" | "goodsName" | "outGoodsSn" | "quantity" | "price";
    orderType?: 0 | 1;
    searchText?: string;
    statusFilterType?: number;
    crtFrom?: number;
    crtTo?: number;
    catIdList?: number[];
    goodsSearchTags?: 1 | 4;
}

export type goodsListQuery = listQuery & {
    goodsIdList?: number[];
    goodsSearchType: 1 | 4 | 5 | 6;
    goodsStatusFilterType: number;
    goodsSubStatusFilterType?: number;
    goodsStatusChangeTimeFrom?: number;
    goodsStatusChangeTimeTo?: number;
}

export type goodsSkuListQuery = listQuery & {
    skuIdList?: number[];
    skuSearchType: 2 | 3;
    skuStatusFilterType: number;
    skuSubStatusFilterType?: number;
    skuStatusChangeTimeFrom?: number;
    skuStatusChangeTimeTo?: number;
}

export type goodsComplianceEdit = {
    goodsId: number;
    language?: string;

}

export type goodsComplianceListQuery = {
    language?: string;
    goodsId: number;
    certificateInfo?: {
        certificateDetailList?: {
            certType: number;
            skip?: boolean;
            authCode?: string;
            authCodes?: {
                authCode?: string;
            }[];
            certFiles?: {
                fileName: string;
                fileUrl: string;
            }[];
            inspectReportFiles?: {
                fileName: string;
                fileUrl: string;
            }[];
        }[];
    };
    actualPhoto?: {
        skip?: boolean;
        actualPhotoInfoList?: {
            sameSku: boolean;
            position: number;
            skuPhotoInfoList: {
                specIdList?: number[];
                imageList: {
                    imageUrl: string;
                }[];
            }[];
        }[];
    };
    repInfo?: {
        repDetailList?: {
            complianceRepType?: number;
            repIdList?: number[];
        }[];
    };
    extraTemplate?: {
        extraTemplateDetailList?: {
            templateId?: number;
            properties?: {
                $key?: string;
                $value?: number[];
            };
            inputText?: {
                $key?: string;
                $value?: {
                    name?: string;
                    multiLineInputs?: {
                        name?: string;
                        vid?: number;
                    }[];
                };
            };
            compliancePropertyList?: {
                specIdList?: number[];
                inputTextList?: {
                    properties?: {
                        $key?: string;
                        $value?: number[];
                    };
                    inputText?: {
                        $key?: string;
                        $value?: {
                            name?: string;
                            multiLineInputs?: {
                                name?: string;
                                vid?: number;
                            }[];
                        };
                    };
                }[];
            }[];
        }[];
    };
}

export type goodsCategoryRecommend = {
    goodsName: string;
    description?: string;
    imageUrl?: string;
    expandCatType?: number;
}

export type goodsPropertyGet = {
    catId: number;
    goodsPropList: {
        values?: string[];
        propName?: string;
    }[];
    goodsName: string;
}

export type goodsAdd = {
    goodsBasic: {
        goodsName: string;
        catId: number;
        goodsGallery?: {
            detailVideo?: {
                vid?: string;
                videoUrl?: string;
            };
            detailImage?: string[];
            carouselVideo?: {
                vid?: string;
                videoUrl?: string;
            };
        };
        importDesignation: "Made in USA" | "Imported";
        outGoodsSn?: string;
    };
    goodsServicePromise: {
        shipmentLimitDay: number;
        fulfillmentType: 1;
        costTemplateId: string;
    };
    goodsProperty: {
        goodsProperties: {
            vid?: number;
            value?: string;
            valueUnit?: string;
            valueUnitId?: number;
            templatePid?: number;
            parentSpecId?: number;
            specId?: number;
            note?: string;
            imgUrl?: string;
            groupId?: number;
            refPid?: number;
            numberInputValue?: string;
        }[];
    };
    goodsOriginInfo?: {
        originRegion1?: string;
        originRegion2?: string;
        agreeDefaultOriginRegion?: boolean;
        proofImageUrls?: string[];
    };
    bulletPoints?: string[];
    goodsDesc?: string;
    certificationInfo?: {
        certificateInfo?: {
            certificateDetailList?: {
                certType: number;
                skip?: boolean;
                authCode?: string;
                authCodes?: {
                    authCode?: string;
                }[];
                certFiles?: {
                    fileName: string;
                    fileUrl: string;
                }[];
                inspectReportFiles?: {
                    fileName: string;
                    fileUrl: string;
                }[];
            }[];
        };
        extraTemplate?: {
            extraTemplateDetailList?: {
                templateId?: number;
                properties?: {
                    $key?: string;
                    $value?: number[];
                };
                inputText?: {
                    $key?: string;
                    $value?: {
                        name?: string;
                        multiLineInputs?: {
                            name?: string;
                            vid?: number;
                        }[];
                    };
                };
                compliancePropertyList?: {
                    specIdList?: number[];
                    inputTextList?: {
                        properties?: {
                            $key?: string;
                            $value?: number[];
                        };
                        inputText?: {
                            $key?: string;
                            $value?: {
                                name?: string;
                                multiLineInputs?: {
                                    name?: string;
                                    vid?: number;
                                }[];
                            };
                        };
                    }[];
                }[];
            }[];
        };
        actualPhoto?: {
            skip?: boolean;
            actualPhotoInfoList?: {
                sameSku: boolean;
                position: number;
                skuPhotoInfoList: {
                    specIdList?: number[];
                    imageList: {
                        imageUrl: string;
                    }[];
                }[];
            }[];
        };
        repInfo?: {
            repDetailList?: {
                complianceRepType?: number;
                repIdList?: number[];
            }[];
        };
    };
    guideFileInfo?: {
        lang2GuideFileUrl?: {
            $key?: string;
            $value?: string;
        };
    };
    goodsSizeChartList?: {
        goodsSizeChartList?: {
            classId?: number;
            meta?: {
                groups?: {
                    id?: number;
                    name?: string;
                }[];
                elements?: {
                    id?: number;
                    name?: string;
                }[];
            };
            records?: {
                values?: {
                    id?: number;
                    value?: string;
                }[];
            }[];
            bodyMeta?: {
                groups?: {
                    id?: number;
                    name?: string;
                }[];
                elements?: {
                    id?: number;
                    name?: string;
                }[];
            };
            bodyRecords?: {
                values?: {
                    id?: number;
                    value?: string;
                }[];
            }[];
        }[];
    };
    goodsSizeImage?: string[];
    skuList: {
        price: {
            basePrice: {
                amount?: string;
                currency?: string;
            };
            listPrice?: {
                amount?: string;
                currency?: string;
            };
            listPriceType?: 1 | 0;
        };
        quantity: number;
        specIdList: number[];
        outSkuSn?: string;
        weight: string;
        weightUnit: string;
        length: string;
        width: string;
        height: string;
        volumeUnit: string;
        images: string[];
        externalProductType?: number;
        externalProductId?: string;
        referenceLink?: string;
        multiplePackage?: {
            skuClassification?: 1 | 2 | 3;
            numberOfPieces?: number;
            pieceUnitCode?: 1 | 2 | 3;
            originNetContentNumber?: string;
            netContentUnitCode?: number;
            individuallyPacked?: number;
        };
    }[];
    goodsTrademark?: {
        brandId?: number;
        trademarkId?: number;
    };
    taxCodeInfo?: {
        itemTaxCode?: string;
    };
    goodsVehiclePropertyRelation?: {
        relationId?: number;
        relationType?: number;
        leafPropertyValueDependencyIdList?: number[];
    };
    secondHand?: {
        secondHandGoods?: boolean;
        level?: number;
    };
}

export type goodsUpdate = {
    language?: string;
    goodsId: number;
    goodsBasic?: {
        goodsName?: string;
        goodsGallery?: {
            detailVideo?: {
                vid?: string;
                videoUrl?: string;
            };
            detailImage?: string[];
            carouselVideo?: {
                vid?: string;
                videoUrl?: string;
            };
        };
        importDesignation?: string;
    };
    goodsServicePromise?: {
        shipmentLimitDay: number;
        fulfillmentType: number;
        costTemplateId: string;
    };
    goodsProperty?: {
        goodsProperties: {
            vid?: number;
            value?: string;
            valueUnit?: string;
            valueUnitId?: number;
            templatePid?: number;
            parentSpecId?: number;
            specId?: number;
            note?: string;
            imgUrl?: string;
            groupId?: number;
            refPid?: number;
            numberInputValue?: string;
        }[];
    };
    goodsOriginInfo?: {
        originRegion1?: string;
        originRegion2?: string;
        agreeDefaultOriginRegion?: boolean;
        proofImageUrls?: string[];
    };
    bulletPoints?: string[];
    goodsDesc?: string;
    guideFileInfo?: {
        lang2GuideFileUrl?: {
            $key?: string;
            $value?: string;
        };
    };
    goodsSizeChartList?: {
        goodsSizeChartList?: {
            classId?: number;
            meta?: {
                groups?: {
                    id?: number;
                    name?: string;
                }[];
                elements?: {
                    id?: number;
                    name?: string;
                }[];
            };
            records?: {
                values?: {
                    id?: number;
                    value?: string;
                }[];
            }[];
            bodyMeta?: {
                groups?: {
                    id?: number;
                    name?: string;
                }[];
                elements?: {
                    id?: number;
                    name?: string;
                }[];
            };
            bodyRecords?: {
                values?: {
                    id?: number;
                    value?: string;
                }[];
            }[];
        }[];
    };
    goodsSizeImage?: string[];
    skuList: {
        skuId?: number;
        listPrice?: {
            amount?: string;
            currency?: string;
        };
        listPriceType?: number;
        weight: string;
        weightUnit: string;
        length: string;
        width: string;
        height: string;
        volumeUnit: string;
        images: string[];
        externalProductType?: number;
        externalProductId?: string;
        referenceLink?: string;
        multiplePackage?: {
            skuClassification?: number;
            numberOfPieces?: number;
            pieceUnitCode?: number;
            originNetContentNumber?: string;
            netContentUnitCode?: number;
            individuallyPacked?: number;
        };
    }[];
    goodsTrademark?: {
        brandId?: number;
        trademarkId?: number;
    };
    goodsVehiclePropertyRelation?: {
        relationId?: number;
        relationType?: number;
        leafPropertyValueDependencyIdList?: number[];
    };
    secondHand?: {
        secondHandGoods?: boolean;
        level?: number;
    };
    modifyId?: string;
}

export type goodsPartialUpdate = {
    language?: string;
    goodsId: number;
    goodsBasic?: {
        goodsName?: string;
        goodsGallery?: {
            detailVideo?: {
                vid?: string;
                videoUrl?: string;
            };
            detailImage?: string[];
            carouselVideo?: {
                vid?: string;
                videoUrl?: string;
            };
        };
        importDesignation?: string;
    };
    goodsServicePromise?: {
        shipmentLimitDay?: number;
        fulfillmentType?: number;
        costTemplateId?: string;
    };
    goodsProperty?: {
        goodsProperties?: {
            vid?: number;
            value?: string;
            valueUnit?: string;
            valueUnitId?: number;
            templatePid?: number;
            parentSpecId?: number;
            specId?: number;
            note?: string;
            imgUrl?: string;
            groupId?: number;
            refPid?: number;
            numberInputValue?: string;
        }[];
    };
    goodsOriginInfo?: {
        originRegion1?: string;
        originRegion2?: string;
        agreeDefaultOriginRegion?: boolean;
        proofImageUrls?: string[];
    };
    bulletPoints?: string[];
    goodsDesc?: string;
    guideFileInfo?: {
        lang2GuideFileUrl?: {
            $key?: string;
            $value?: string;
        };
    };
    goodsSizeChartList?: {
        goodsSizeChartList?: {
            classId?: number;
            meta?: {
                groups?: {
                    id?: number;
                    name?: string;
                }[];
                elements?: {
                    id?: number;
                    name?: string;
                }[];
            };
            records?: {
                values?: {
                    id?: number;
                    value?: string;
                }[];
            }[];
            bodyMeta?: {
                groups?: {
                    id?: number;
                    name?: string;
                }[];
                elements?: {
                    id?: number;
                    name?: string;
                }[];
            };
            bodyRecords?: {
                values?: {
                    id?: number;
                    value?: string;
                }[];
            }[];
        }[];
    };
    goodsSizeImage?: string[];
    skuList?: {
        skuId?: number;
        listPrice?: {
            amount?: string;
            currency?: string;
        };
        listPriceType?: number;
        weight: string;
        weightUnit: string;
        length: string;
        width: string;
        height: string;
        volumeUnit: string;
        images: string[];
        externalProductType?: number;
        externalProductId?: string;
        referenceLink?: string;
        multiplePackage?: {
            skuClassification?: number;
            numberOfPieces?: number;
            pieceUnitCode?: number;
            originNetContentNumber?: string;
            netContentUnitCode?: number;
            individuallyPacked?: number;
        };
    }[];
    goodsTrademark?: {
        brandId?: number;
        trademarkId?: number;
    };
    goodsVehiclePropertyRelation?: {
        relationId?: number;
        relationType?: number;
        leafPropertyValueDependencyIdList?: number[];
    };
    secondHand?: {
        secondHandGoods?: boolean;
        level?: number;
    };
    modifyId?: string;
}

export type goodsImageUpload = {
    scalingType?: number;
    fileUrl?: string;
    compressionType?: number;
    formatConversionType?: number;
}

export type goodsVideocoverimageGet = {
    vidList?: string[]
}

//bg.freight.template.list.query
export type freightTemplateListQuery = {
}

//bg.local.goods.sale.status.set
export type goodsSaleStatusSet = {
    goodsId: number;
    skuIdList?: number[];
    onsale: number;
    operationType?: number;
}

//bg.local.goods.publish.status.get
export type goodsPublishStatusGet = {
    goodsIdList: number[];
}

//bg.local.goods.sku.out.sn.check
export type goodsSkuOutSnCheck = {
    outSkuSnList?: string[];
    language?: string;
}

//bg.local.goods.sku.out.sn.set
export type goodsSkuOutSnSet = {
    modifyList?: {
        goodsId?: number;
        outSkuSn?: string;
        skuId?: number;
    }[];
    language?: string;
}

//bg.local.goods.tax.code.get
export type goodsTaxCodeGet = {
    catId?: number;
    language?: string;
}

//bg.local.goods.out.sn.set
export type goodsOutSnSet = {
    modifyList?: {
        outGoodsSn?: string;
        goodsId?: number;
    }[];
    language?: string;
}

//bg.local.goods.out.sn.check
export type goodsOutSnCheck = {
    outGoodsSnList?: string[];
    language?: string;
}

//bg.local.goods.detail.query
export type goodsDetailQuery = {
    language?: string;
    goodsId: number;
    versionQueryType?: number;
}

//bg.local.goods.property.relations
export type goodsPropertyRelations = {
    relationType: number;
    goodsId: number;
    relationId: number;
    queryLastVersion: boolean;
}

//bg.local.goods.property.relations.level.template
export type goodsPropertyRelationsLevelTemplate = {
    catId: number;
    relationType: number;
}

//bg.local.goods.property.relations.template
export type goodsPropertyRelationsTemplate = {
    catId: number;
    relationId: number;
    relationType: number;
    propertyRelationQueryDTOList?: {
        propertyDependencyId?: number;
        parentPropertyValueDependencyId?: number;
    }[];
}

//bg.local.goods.category.check
export type goodsCategoryCheck = {
    catId?: number;
    hdThumbUrl?: string;
    carouselImageList?: string[];
    language?: string;
    goodsName?: string;
}

//temu.local.goods.spec.info.get
export type goodsSpecInfoGet = {
    language?: string;
    specIdList: number[];
}