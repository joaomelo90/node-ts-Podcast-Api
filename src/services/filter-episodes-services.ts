import { repositoryPodcast } from "../repositories/podcast-repository";
import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { StatusCode } from "../utils/status-code";

export const serviceFilterEpisodes = async (
  podcastName: string | undefined,
): Promise<PodcastTransferModel> => {
  //define interface de retorno
  let responseFormat: PodcastTransferModel = {
    StatusCode: 0,
    body: [],
  };

  //buscando dados
  const queryString = podcastName?.split("?p=")[1] || "";
  const data = await repositoryPodcast(queryString);

    //verifica se tem conteudo
    if(data.length !== 0){
      responseFormat.StatusCode = StatusCode.Sucesso
    
    }else{
      responseFormat.StatusCode = StatusCode.NoContent
    }

      responseFormat.body = data

  return responseFormat;
};
