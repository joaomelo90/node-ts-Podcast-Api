import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { repositoryPodcast } from "../repositories/podcast-repository";
import { StatusCode } from "../utils/status-code";



export const serviceListeEpisodes = async () =>{

      let responseFormat: PodcastTransferModel = {
        StatusCode: 0,
        body: [],
      };

    const data = await repositoryPodcast();

    if (data.length !== 0) {
        responseFormat.StatusCode = StatusCode.Sucesso;
    } else {
        responseFormat.StatusCode = StatusCode.NoContent;
    }

    responseFormat.body = data;

    return responseFormat;
};