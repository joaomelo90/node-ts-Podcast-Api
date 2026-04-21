import fs from "fs"; //le o arquivo
import path from "path"; //aponta para onde vai 
import { PodcastModel } from "../models/podcast-model";




const pathData = path.join(__dirname, "../repositories/podcast.json");

export const repositoryPodcast = async (namePodcast?: string): Promise<PodcastModel[]> => {

    const language = "utf-8";
    
    const rawData = fs.readFileSync(pathData, language)
    let jsonFile = JSON.parse(rawData)

    if(namePodcast){
        jsonFile = jsonFile.filter((podcast: PodcastModel)=> podcast.podcastName === namePodcast)
    }


    return jsonFile;
}
