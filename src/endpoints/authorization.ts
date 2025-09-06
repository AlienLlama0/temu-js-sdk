import { TemuClient } from "@/TemuClient";
import {
	openAccesstokenCreate,
	openAccesstokenInfoGet,
} from "@/types/authorization";
export function authorizationEndpoint(client: TemuClient) {
	return {
		openAccesstokenCreate(params: openAccesstokenCreate) {
			return client._request("bg.open.accesstoken.create", params)
		},
		openAccesstokenInfoGet(params: openAccesstokenInfoGet) {
			return client._request("bg.open.accesstoken.info.get", params)
		},

	}
}