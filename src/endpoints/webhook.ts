import { TemuClient } from "@/TemuClient";
import {
	tmcMessageUpdate,
} from "@/types/webhook";
export function webhookEndpoint(client: TemuClient) {
	return {
		tmcMessageUpdate(params: tmcMessageUpdate) {
			return client._request("bg.tmc.message.update", params)
		},

	}
}