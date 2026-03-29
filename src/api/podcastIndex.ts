import * as Crypto from '@amazon-devices/expo-crypto';
import { PODCAST_INDEX_API_KEY, PODCAST_INDEX_API_SECRET } from '../config';
import type { Episode, Feed } from '../types';

const apiKey = PODCAST_INDEX_API_KEY;
const apiSecret = PODCAST_INDEX_API_SECRET;

const fetchIndex = async (path: string, options: RequestInit = {}) => {
    const time = Math.floor(Date.now() / 1000);
    const dataToHash = apiKey + apiSecret + time;

    const authHash = await Crypto.digestStringAsync(
        Crypto.CryptoDigestAlgorithm.SHA1,
        dataToHash,
    );

    const optionsWithAuth = {
        ...options,
        method: options.method || 'get',
        headers: {
            'User-Agent': 'vegaPodcast/1.0',
            'X-Auth-Date': '' + time,
            'X-Auth-Key': apiKey,
            Authorization: authHash,
            ...options.headers,
        },
    };

    const url = `https://api.podcastindex.org/api/1.0${path}`;
    return fetch(url, optionsWithAuth);
};

export async function fetchTrending(): Promise<{ feeds: Feed[] }> {
    const res = await fetchIndex('/podcasts/trending?lang=en');
    return res.json();
}

export async function fetchFeedById(id: string): Promise<{ feed: Feed }> {
    const res = await fetchIndex(`/podcasts/byfeedid?id=${id}`);
    return res.json();
}

export async function fetchEpisodesByFeedId(feedId: string): Promise<{ items: Episode[] }> {
    const res = await fetchIndex(`/episodes/byfeedid?id=${feedId}`);
    return res.json();
}

export async function searchPodcasts(term: string): Promise<{ feeds: Feed[] }> {
    const res = await fetchIndex(`/search/byterm?q=${encodeURIComponent(term)}`);
    return res.json();
}
